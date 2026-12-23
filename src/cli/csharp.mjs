import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';
import {
  copyIfChanged,
  ensureDir,
  isInside,
  readText,
  sha256,
  sleep,
  toPosix,
  walkFiles,
  writeFileAtomic,
} from '../shared/fs.mjs';
import { t } from '../i18n/index.mjs';
import { loadEsbuild } from './tools.mjs';

const run = promisify(execFile);
const tools = fileURLToPath(new URL('../../templates/csharp/build/', import.meta.url));

export function isCSharp(entry) {
  return /\.cs$/i.test(entry);
}

// The compiler prints each error twice, inside a long MSBuild log. Return them in
// the shape of esbuild errors, which the build and the check already report.
function compileErrors(log, files) {
  const found = new Map();
  const line = /^\s*(.+?\.cs)\((\d+),(\d+)\): error (\w+): (.+?)(?: \[[^\]]+\])?\s*$/gm;
  for (const [, named, row, column, code, text] of log.matchAll(line)) {
    const file = sourceNamed(named, files);
    found.set([file, row, column, code].join('|'), {
      text: code + ': ' + text,
      location: { file, line: Number(row), column: Number(column) - 1 },
    });
  }
  return [...found.values()];
}

// On Windows MSBuild reads the UTF-8 output of the compiler in the old console
// encoding: each byte of a non-Latin letter becomes a character of its own.
function sourceNamed(name, files) {
  if (fs.existsSync(name)) return name;
  const shape = (text, size) => text.replace(/[^\x20-\x7e]+/g, (letters) => `<${size(letters)}>`);
  const garbled = shape(name, (letters) => letters.length);
  return files.find((file) => shape(file, Buffer.byteLength) === garbled) ?? name;
}

async function dotnet(args, cwd, files = []) {
  const options = {
    cwd,
    env: {
      ...process.env,
      DOTNET_NOLOGO: '1',
      DOTNET_CLI_TELEMETRY_OPTOUT: '1',
      DOTNET_CLI_UI_LANGUAGE: 'en',
    },
    maxBuffer: 8 * 1024 * 1024,
    windowsHide: true,
    timeout: 240_000,
  };
  try {
    await run('dotnet', args, options);
  } catch (error) {
    const details = [error.stdout, error.stderr].filter(Boolean).join('\n').trim();
    // The runtime alone also brings a dotnet command, but no SDK behind it.
    if (error.code === 'ENOENT' || details.includes('No .NET SDKs were found')) {
      throw new Error(t('Building C# scripts requires the .NET 10 SDK.'), { cause: error });
    }
    const errors = compileErrors(details, files);
    if (errors.length) {
      const message = errors.map(({ text, location: at }) => `${at.file}(${at.line}): ${text}`);
      throw Object.assign(new Error(message.join('\n'), { cause: error }), { errors });
    }
    // An older SDK fails to read the tool manifest with a stack trace.
    const found = await run('dotnet', ['--version'], options).catch(() => null);
    const version = found?.stdout.trim();
    if (parseInt(version, 10) < 10) {
      throw new Error(
        t('Building C# scripts requires the .NET 10 SDK. This folder uses {version}.', { version }),
        { cause: error },
      );
    }
    throw new Error(details || error.message, { cause: error });
  }
}

function update(file, bytes) {
  if (!fs.existsSync(file) || !bytes.equals(fs.readFileSync(file))) writeFileAtomic(file, bytes);
}

function sourceFiles(entry) {
  const dir = fs.realpathSync(path.dirname(entry));
  return walkFiles(dir, {
    strict: true,
    skip: (name, folder) =>
      folder
        ? /^(bin|obj|\.varion|\.git|node_modules)$/i.test(path.basename(name))
        : !isCSharp(name),
  }).map((name) => path.join(dir, name));
}

// Explicit inputs keep deleted sources out of incremental builds. Use the real
// paths so dotnet reports errors at the developer's original file and line.
function sources(root, work, part, entry, entries) {
  const dir = fs.realpathSync(path.dirname(entry));
  if (!fs.lstatSync(entry).isFile() || !isInside(fs.realpathSync(root), dir)) {
    throw new Error(t('not a C# file inside the project: {file}', { file: entry }));
  }
  for (const [other, file] of Object.entries(entries)) {
    if (other === part || !file || !isCSharp(file) || !fs.existsSync(file)) continue;
    const sibling = fs.realpathSync(path.dirname(file));
    if (isInside(dir, sibling) || isInside(sibling, dir)) {
      throw new Error(
        t('Use separate C# source directories for {part} and {other}.', { part, other }),
      );
    }
  }
  return sourceFiles(entry)
    .map((source) => {
      // Escape MSBuild metacharacters as well as XML attributes. In particular
      // a semicolon in a file name must not add another compile item.
      const relative = toPosix(path.relative(work, source));
      const include = relative.replace(
        /[%$@'";?*()&<>]/g,
        (c) => '%' + c.charCodeAt(0).toString(16),
      );
      // Replacing a source from a backup can move its timestamp backwards.
      // Make changed bytes invalidate MSBuild's incremental project as well.
      const digest = sha256(fs.readFileSync(source));
      return '<Compile Include="' + include + '" /> <!-- ' + digest + ' -->';
    })
    .join('\n    ');
}

// varion dev and varion check can build the same part at the same time. The owner
// keeps the lock fresh, so one left by a killed build expires by itself.
async function exclusive(work, action) {
  const lock = path.join(work, '.lock');
  const deadline = Date.now() + 240_000;
  for (;;) {
    try {
      fs.writeFileSync(lock, String(process.pid), { flag: 'wx' });
      break;
    } catch (error) {
      if (!['EEXIST', 'EPERM', 'EBUSY'].includes(error.code)) throw error;
      if (Date.now() > deadline) {
        throw new Error(t('Another build of this C# part is running.'), { cause: error });
      }
    }
    if (lockHeld(lock)) await sleep(100);
    else fs.rmSync(lock, { force: true });
  }
  const refresh = setInterval(() => {
    const now = new Date();
    fs.utimes(lock, now, now, () => {});
  }, 10_000);
  try {
    return await action();
  } finally {
    clearInterval(refresh);
    fs.rmSync(lock, { force: true });
  }
}

function lockHeld(lock) {
  try {
    if (Date.now() - fs.statSync(lock).mtimeMs > 60_000) return false;
    const owner = Number(readText(lock));
    if (owner) process.kill(owner, 0);
    return true;
  } catch (error) {
    return error.code === 'EPERM';
  }
}

// What a page can load. Notes, sources and project files next to it stay private.
const pageAsset =
  /\.(?:css|js|mjs|json|html|svg|png|jpe?g|gif|webp|avif|bmp|ico|cur|woff2?|ttf|otf|mp3|ogg|wav|m4a|aac|flac|webm|mp4|wasm|glb|gltf|xml|csv)$/i;

function pageFiles(entry) {
  return walkFiles(path.dirname(entry), {
    strict: true,
    skip: (name, folder) =>
      folder
        ? /^(bin|obj|dist|\.varion|\.git|node_modules)$/i.test(path.basename(name))
        : !pageAsset.test(name) ||
          /^index\.(html|js)$/i.test(name) ||
          /(^|\/)(package(-lock)?|tsconfig[^/]*)\.json$/i.test(name),
  });
}

function packPage(entry, target) {
  const wanted = new Set(['index.html', 'index.js', ...pageFiles(entry)]);
  for (const name of wanted) {
    if (!/^index\.(html|js)$/.test(name))
      copyIfChanged(path.join(path.dirname(entry), name), path.join(target, name));
  }
  for (const name of walkFiles(target)) {
    if (!wanted.has(name)) fs.rmSync(path.join(target, name), { force: true });
  }
}

function uiPage(entry) {
  const file = path.join(path.dirname(entry), 'index.html');
  if (!fs.lstatSync(file).isFile()) throw new Error(t('not a file: {file}', { file }));
  const html = fs.readFileSync(file, 'utf8');
  const page = html.replace(/<!--[\s\S]*?-->/g, '');
  const scripts = page.matchAll(/<script\b([^>]*)>\s*<\/script\s*>/gi);
  const loaded = [...scripts].some(([, attrs]) => {
    const src = attrs.match(/\ssrc\s*=\s*(["'])(.*?)\1/i);
    return src?.[2] === './index.js';
  });
  if (!loaded) {
    throw new Error(t('{file} must load <script src="./index.js"></script>.', { file }));
  }
  // A page can build its own markup in an inline script. Check only the real tags.
  const packed = new Set(['index.js', 'index.html', ...pageFiles(entry)]);
  const markup = page.replace(/(<script\b[^>]*>)[\s\S]*?<\/script/gi, '$1');
  for (const [, , link] of markup.matchAll(
    /<(?:script|link|img|source|audio|video)\b[^>]*?\s(?:src|href)\s*=\s*(["'])(.*?)\1/gi,
  )) {
    if (!link || /^(?:[a-z][a-z\d+.-]*:|\/|#)/i.test(link)) continue;
    const name = link.replace(/[?#].*$/, '').replace(/%20/g, ' ');
    if (!packed.has(path.posix.normalize(name))) {
      throw new Error(
        t('{file} loads {link}, which is missing or has a type that pages do not use.', {
          file,
          link,
        }),
      );
    }
  }
  return html;
}

const loader =
  /^(Transpose\.assemblyVersion\("VarionScript","[\d.]+"\);Transpose\.Require&&Transpose\.Require\.cacheBust&&Transpose\.Require\.cacheBust\(")[a-z0-9]+"\);/;

// Transpose writes a timestamp into its loader even for identical builds.
// Only change the generated prologue. A different script still gets a new key.
function stableEntry(code) {
  return code.replace(
    loader,
    (prologue, before) => before + sha256(code.slice(prologue.length)).slice(0, 16) + '");',
  );
}

// Values keep .NET wrappers that mean nothing to the other side of an event.
// Send a boxed enum or char as its number and a collection as an object or array.
const wireValues = `(() => {
  const box = Transpose.box;
  Transpose.box = function () {
    const boxed = box.apply(this, arguments);
    if (boxed?.$boxed)
      Object.defineProperty(boxed, 'toJSON', {
        configurable: true,
        value() { return typeof this.v?.toJSON === 'function' ? this.v.toJSON() : this.v; }
      });
    return boxed;
  };
  const query = System.Linq?.Enumerable?.prototype;
  if (query) query.toJSON = function () { return this.ToArray(); };
  const base = System.Object.prototype;
  const toJSON = base.toJSON;
  base.toJSON = function () {
    if (!Transpose.is(this, System.Collections.IEnumerable)) return toJSON.call(this);
    const pairs = Transpose.is(this, System.Collections.IDictionary);
    const result = pairs ? {} : [];
    const items = Transpose.getEnumerator(this);
    while (items.moveNext()) {
      const item = items.Current;
      if (pairs) result[String(item.key)] = item.value;
      else result.push(item);
    }
    return result;
  };
})();
`;

// A static Program that only calls JS APIs has no dependency on the .NET
// library. Keep its compiled methods verbatim. Only accept the exact entry
// shape emitted by the pinned compiler. Anything else uses the full runtime.
function plainClient(entry) {
  const start =
    'Transpose.assembly("VarionScript",function($asm,globals){"use strict";Transpose.define("Program",';
  const end = ')});';
  const fields =
    '},statics:{fields:{RuntimeApi:null,PackedHandlers:null},ctors:{init:function(){Program.PackedHandlers=new WeakMap}},methods:{';
  const tail = '}},ctors:{ctor:function(){this.$initialize()}}}';
  const body = entry.replace(loader, '').trimEnd();
  if (!body.startsWith(start) || !body.endsWith(end)) return null;
  const type = body.slice(start.length, -end.length);
  const split = type.indexOf(fields);
  if (split < 0 || !type.endsWith(tail)) return null;
  const main = type.slice(0, split);
  if (
    !main.startsWith('{main:function(){Program.RuntimeApi=') ||
    !main.includes(
      'typeof Transpose=="undefined"||!Transpose.is(result,System.Threading.Tasks.Task)',
    ) ||
    !main.endsWith('Program.Start(Program.RuntimeApi,Program.RuntimeApi.natives)')
  )
    return null;
  const methods = type.slice(split + fields.length, -tail.length);
  // Non-ASCII escapes (e.g. localized strings) cannot spell ASCII runtime
  // names. Keep the emitted source intact and inspect only the dependency scan.
  // Event values arrive in a tagged object[], which needs only the small stand-in below.
  const dependencies = methods
    .replace(/\\u(?!00)[\da-f]{4}/gi, '_')
    .replace(/\bSystem\.Array\.init\((?=\[)|,System\.Object\)/g, '(');
  // Runtime helpers, metadata, reflection, escaped ASCII names and other classes
  // require Transpose. False positives are fine: they just keep the library.
  if (
    /[\\$]|Transpose|System|globals|globalThis|\bthis\b|\bProgram\b(?!\.(?:New|Apply|WithArgs|PackedHandlers|RuntimeApi)\b)/.test(
      dependencies,
    )
  )
    return null;
  if (!methods.includes('Start:function(')) return null;
  const code = `(function() {
  "use strict";
  const Transpose = undefined;
  const System = { Object: {}, Array: { init: (values, $elementType) => {
    values.$type = { $elementType };
    return values;
  } } };
  const descriptor = ${type};
  const Program = Object.assign(descriptor.statics.fields, descriptor.statics.methods);
  descriptor.statics.ctors.init();
  descriptor.main();
})();
`;
  try {
    // Reject extra descriptor sections without executing any developer code.
    new Script('({' + methods + '})');
  } catch {
    return null;
  }
  return code;
}

// Transpose keeps top-level classes and namespaces as global names. One that
// replaces a JavaScript built-in breaks the generated code itself.
const reserved = new Set(
  (
    'Array BigInt Boolean Date Error Function JSON Math Number Object Promise Proxy Reflect RegExp ' +
    'String Symbol System Transpose TransposeR TypeError WeakMap globalThis __proto__ constructor ' +
    '$$classes $$v'
  ).split(' '),
);

function topLevelNames(entry) {
  const roots = new Set(['Program']);
  for (const [, root] of entry.matchAll(/\bTranspose\.define\("([^".]+)/g)) {
    // The minifier emits escaped Unicode for identifiers outside ASCII.
    const name = root.replace(/\\u([\da-f]{4})/gi, (_, hex) =>
      String.fromCharCode(parseInt(hex, 16)),
    );
    if (!/^[$_\p{ID_Start}][$\p{ID_Continue}]*$/u.test(name) || reserved.has(name)) {
      throw new Error(
        t(
          'The C# class or namespace {name} needs another name: JavaScript already uses it. Rename it or move it into a namespace.',
          { name },
        ),
      );
    }
    roots.add(name);
  }
  return roots;
}

// QuickJS shares its global object across resources. Bind Transpose's runtime
// and all top-level classes or namespaces locally on every start.
function clientScript(runtime, entry) {
  const plain = plainClient(entry);
  if (plain) return plain;
  const bindings = [...topLevelNames(entry)]
    .map((name) => '    let ' + name + '; $$classes.' + name + ' = $$v => { ' + name + ' = $$v; };')
    .join('\n');
  return `(function(host) {
  let Transpose, TransposeR, System;
  const $$classes = Object.create(null);
  const local = new Proxy(Object.create(host), {
    defineProperty(target, key, desc) {
      const ok = Reflect.defineProperty(target, key, desc);
      if (ok && $$classes[key]) $$classes[key](target[key]);
      return ok;
    }
  });
  Object.defineProperties(local, {
    Transpose: { configurable: true, get: () => Transpose, set: v => { Transpose = v; } },
    TransposeR: { configurable: true, get: () => TransposeR, set: v => { TransposeR = v; } },
    System: { configurable: true, get: () => System, set: v => { System = v; } }
  });
  // Keep the class registry off the shared Object constructor. Otherwise a
  // stopped resource remains reachable through Object.$$inheritors.
  const inheritors = [];
  const localObject = new Proxy(host.Object, {
    get(target, key, receiver) {
      if (key === "$$inheritors") return inheritors;
      return Reflect.get(target, key, receiver);
    }
  });
  (function(globalThis, Object) {
${runtime}
    {
${bindings}
${entry}
    }
  }).call(local, local, localObject);
})(globalThis);
`;
}

// The database template imports mysql2 in server code. Package the driver with
// the script, leaving process.env reads for the server and the runtime intact.
async function bundleDatabase(root, entry, script) {
  if (!/\brequire\(["']mysql2\/promise["']\)/.test(script)) return script;
  const { module: esbuild } = await loadEsbuild(root);
  const result = await esbuild.build({
    absWorkingDir: root,
    stdin: { contents: script, resolveDir: path.dirname(entry), sourcefile: 'entry.js' },
    platform: 'node',
    target: 'node22',
    format: 'cjs',
    bundle: true,
    write: false,
    charset: 'utf8',
    logLevel: 'silent',
    legalComments: 'none',
  });
  return result.outputFiles[0].text;
}

// Compile on the developer machine. The game receives an ordinary script in
// its existing JS runtime. Neither a DLL nor the compiler is sent to players.
export async function buildCSharp({ root, part, entry, entries = {}, resourceDir }) {
  const work = path.join(root, '.varion', 'csharp', part);
  ensureDir(work);
  if (!isInside(fs.realpathSync(root), fs.realpathSync(work)))
    throw new Error(t('{path}: the C# build folder leads outside the project', { path: work }));
  return exclusive(work, () => compile({ root, work, part, entry, entries, resourceDir }));
}

async function compile({ root, work, part, entry, entries, resourceDir }) {
  let inputs = sources(root, work, part, entry, entries);
  // Keep the addressable SDK on the build machine. The generated externs
  // compile directly to calls against the same objects as TypeScript.
  const bindings = part === 'client' ? ['client', 'natives'] : part === 'server' ? ['server'] : [];
  for (const binding of bindings) {
    const name = binding + '.cs';
    update(path.join(work, name), fs.readFileSync(path.join(tools, '..', 'api', name)));
    inputs += '\n    <Compile Include="' + name + '" />';
  }
  const html = part === 'ui' ? uiPage(entry) : null;
  const project = 'VarionScript.csproj';
  for (const name of ['dotnet-tools.json', 'NuGet.Config', 'tps.json', 'Script.cs']) {
    update(path.join(work, name), fs.readFileSync(path.join(tools, name)));
  }
  // Settings of a parent folder are not meant for this generated project.
  for (const name of [
    'Directory.Build.props',
    'Directory.Build.targets',
    'Directory.Packages.props',
  ])
    update(path.join(work, name), Buffer.from('<Project />\n'));
  const projectText = fs.readFileSync(path.join(tools, project), 'utf8');
  const projectFile = projectText
    .replace('VARION_SIDE', part.toUpperCase())
    .replace('<!-- VARION_SOURCES -->', () => inputs);
  update(path.join(work, project), Buffer.from(projectFile));
  await dotnet(['tool', 'restore', '--configfile', 'NuGet.Config'], work);
  await dotnet(['build', project, '-c', 'Release', '--nologo'], work, sourceFiles(entry));
  const out = path.join(work, 'bin', 'Release', 'netstandard2.0', 'tps');
  const chunks = ['tps', 'tps.shim', 'entry'].map((name) => {
    const code = fs.readFileSync(path.join(out, name + '.min.js'), 'utf8');
    if (!code.trim())
      throw new Error(t('the C# compiler produced an empty {file}', { file: name + '.min.js' }));
    return code;
  });
  let script = stableEntry(chunks.pop());
  if (part === 'server') script = await bundleDatabase(root, entry, script);
  const runtime = [...chunks, wireValues].join('\n;\n');
  if (part !== 'client') topLevelNames(script);
  const bundle = part === 'client' ? clientScript(runtime, script) : runtime + script;
  if (!resourceDir) return; // varion check keeps the last working bundle intact.
  const target = path.join(resourceDir, part);
  ensureDir(target);
  writeFileAtomic(path.join(target, 'index.js'), bundle);
  if (html !== null) {
    writeFileAtomic(path.join(target, 'index.html'), html);
    packPage(entry, target);
  }
}
