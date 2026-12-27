import fs from 'node:fs/promises';
import path from 'node:path';
import { t } from '../i18n/index.mjs';
import { isInside, readText, toPosix, walkFiles } from '../shared/fs.mjs';
import { isCSharp } from './csharp.mjs';
import { loadEsbuild } from './tools.mjs';

const CODE = /\.[cm]?[jt]sx?$/;
const IMPORTER = /\.([cm]?[jt]sx?|vue|svelte)$/;
const SKIPPED = /(^|\/)(node_modules|dist|\.[^/]+)(\/|$)/;
const NOT_OF_THE_MODE = /\.d\.[cm]?ts$|\.(test|spec|config)\.|(^|\/)(tests?|__\w+__)\//;
const SHOWN = 5;

const COMMENT_OR_STRING =
  /\/\/.*|\/\*[^]*?\*\/|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`/g;
const RELATIVE_PATH = /(["'`])(\.{1,2}(?:\/[^"'`$\n]*)?)(\1(?:\s*\+)?|\$\{)/g;
const ALIAS = /\b(?:from|import|require)\s*\(?\s*(["'`])([^."'`$\n][^"'`$\n]*)\1/g;
const BARE_IMPORT = /^\s*import\s*["']/m;
const SCRIPT = /(?<=["'`/])([^"'`/$\n]+)\.[cm]?[jt]sx?(?=["'`])/g;

const relativeTo = (root, file) => toPosix(path.relative(root, file));

const filesOf = (folder) =>
  walkFiles(folder, { skip: (name) => SKIPPED.test(name) }).map((name) => path.join(folder, name));

const isCopied = ({ root, config }, file) =>
  config.build.copy.some((item) => isInside(path.resolve(root, item), file));

// A file as an import names it: without the extension of a script.
const nameOf = (file) =>
  (process.platform === 'win32' ? file.toLowerCase() : file).replace(CODE, '');

// The same for the line to write. An extension is left out only where esbuild looks for it by
// itself, and .mts is imported as the .mjs it becomes.
const importOf = (name) =>
  `./${name.replace(/(\/index)?\.[jt]sx?$/, '').replace(/\.([cm])ts$/, '.$1js')}`;

// Leaves the items whose file no code of the project names. Any path in the code counts, not
// only an import, and of an alias or of 'worker.js' only the last name: to miss a file is better
// than to blame a good one.
async function unnamed(root, entries, items) {
  if (!items.length) return [];
  const exact = new Set();
  const beginnings = [];
  const lastNames = new Set();
  const read = async (file) => {
    const code = (await fs.readFile(file, 'utf8')).replace(COMMENT_OR_STRING, (found) =>
      found.startsWith('/') ? ' ' : found,
    );
    for (const [, quote, name, end] of code.matchAll(RELATIVE_PATH)) {
      const target = nameOf(path.resolve(path.dirname(file), name.replace(/\?.*$/, '')));
      // './jobs/' + name and `./jobs/${name}` may take any file that begins so
      if (name.endsWith('/')) beginnings.push(target + path.sep);
      else if (end !== quote) beginnings.push(target);
      else exact.add(target);
    }
    for (const [, , name] of code.matchAll(ALIAS)) lastNames.add(nameOf(name.split('/').pop()));
    for (const [, name] of code.matchAll(SCRIPT)) lastNames.add(nameOf(name));
  };
  const folders = Object.entries(entries).map(([part, entry]) =>
    part === 'ui' && !isCSharp(entry) ? entry : path.dirname(entry),
  );
  const sources = [path.join(root, 'src'), ...folders]
    .filter((folder) => folder !== root)
    .flatMap(filesOf)
    .filter((file) => IMPORTER.test(file));
  await Promise.all([...new Set(sources)].map(read));

  return items.filter(({ file }) => {
    const own = nameOf(file);
    const names = path.basename(own) === 'index' ? [own, path.dirname(own)] : [own];
    return !(
      names.some((name) => exact.has(name) || lastNames.has(path.basename(name))) ||
      beginnings.some((beginning) => own.startsWith(beginning))
    );
  });
}

// Leaves the items whose file does something when it is imported. A file with types, functions
// or data alone waits for somebody to use it: to import it would change nothing.
async function withEffect(esbuild, root, items) {
  if (!items.length) return [];
  // each file is bundled as `import './file'`, with every other module left outside
  const alone = {
    name: 'alone',
    setup(build) {
      build.onResolve({ filter: /.*/ }, ({ kind, namespace, path: id }) => {
        if (kind === 'entry-point') return { path: id, namespace: 'import' };
        return namespace === 'import'
          ? { path: id }
          : { path: id, external: true, sideEffects: false };
      });
      build.onLoad({ filter: /.*/, namespace: 'import' }, ({ path: id }) => ({
        contents: `import ${JSON.stringify(id)}`,
      }));
    },
  };
  const { outputFiles } = await esbuild
    .build({
      entryPoints: items.map(({ file }, index) => ({ in: file, out: String(index) })),
      outdir: root,
      bundle: true,
      write: false,
      format: 'esm',
      minifyWhitespace: true,
      legalComments: 'none',
      logLevel: 'silent',
      plugins: [alone],
    })
    // a file with an error is for the type check to report
    .catch(() => ({ outputFiles: [] }));
  const made = new Map(outputFiles.map((out) => [path.basename(out.path, '.js'), out.text.trim()]));
  return items.filter(({ file }, index) => {
    const effect = made.get(String(index));
    return effect || (effect === '' && BARE_IMPORT.test(readText(file)));
  });
}

// Says which files of the server and of the client nothing imports: they are type-checked, but
// never run. `bundled` are the files that a build has just put together. A part whose folder is
// not its own, such as src itself, is left alone.
export async function unconnectedFiles(project, entries, bundled = []) {
  const { root } = project;
  const built = new Set(bundled);
  const settings = ['varion.toml', 'package.json'].map((name) => readText(path.join(root, name)));
  const found = Object.entries(entries)
    .filter(([part, entry]) => part !== 'ui' && !isCSharp(entry))
    .map(([, entry]) => ({ entry, folder: path.dirname(entry) }))
    .filter(
      ({ entry, folder }) =>
        !isInside(folder, path.join(root, 'src')) &&
        !Object.values(entries).some((other) => other !== entry && isInside(folder, other)),
    )
    .flatMap(({ entry, folder }) =>
      filesOf(folder)
        .filter(
          (file) =>
            file !== entry &&
            !built.has(file) &&
            CODE.test(file) &&
            !NOT_OF_THE_MODE.test(relativeTo(folder, file)) &&
            !isCopied(project, file) &&
            !settings.some((text) => text.includes(relativeTo(root, file))),
        )
        .map((file) => ({ file, folder, entry })),
    );
  if (!found.length) return [];
  // without esbuild there is no build either, and types cannot be told from code
  const esbuild = (await loadEsbuild(root).catch(() => null))?.module;
  if (!esbuild) return [];
  // the search reads the whole project: after a build there is most often nothing left for it
  const left = built.size
    ? await unnamed(root, entries, await withEffect(esbuild, root, found))
    : await withEffect(esbuild, root, await unnamed(root, entries, found));
  return left.map(({ file, folder, entry }) =>
    t("{file} is not imported anywhere: add import '{name}' to {entry}", {
      file: relativeTo(root, file),
      name: importOf(relativeTo(folder, file)),
      entry: relativeTo(root, entry),
    }),
  );
}

// Says which pages next to index.html the build of a Vite page leaves out. `made` has the files
// of the built page.
export async function droppedPages(project, entries, made) {
  const { root } = project;
  const { ui } = entries;
  const pages = (await fs.readdir(ui))
    .filter((name) => /\.html?$/i.test(name) && !made.has(nameOf(name)))
    .map((name) => ({ file: path.join(ui, name), name }))
    .filter(({ file }) => !isCopied(project, file));
  const folder = relativeTo(root, ui);
  return (await unnamed(root, entries, pages)).map(({ name }) =>
    t(
      '{file} does not get into the resource: only index.html is built from {folder}. Move the page to {target}, which is copied to {page} as it is, or make it a part of index.html',
      {
        file: `${folder}/${name}`,
        folder,
        target: `${folder}/public/${name}`,
        page: `ui/${name}`,
      },
    ),
  );
}

export function warnAll(output, warnings) {
  const shown = output.json ? warnings : warnings.slice(0, SHOWN);
  for (const text of shown) output.warn(text);
  const more = warnings.length - shown.length;
  if (more) output.line(`  ${t('... and {count} more', { count: more })}`, 'stderr');
}
