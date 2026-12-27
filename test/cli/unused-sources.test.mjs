import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test, { after } from 'node:test';
import { createBuilder } from '../../src/cli/build.mjs';
import { main } from '../../src/cli/cli.mjs';
import { loadProject } from '../../src/cli/config.mjs';
import { createMemoryOutput } from '../../src/cli/output.mjs';
import { cleanupTempDirs, FAKE_TOOLS, tempDir, writeFiles } from './helpers.mjs';

after(cleanupTempDirs);

// A source that does something when it is imported.
const RUNS = "varion.on('playerReady', () => {});\n";

// The fake esbuild that also says what an import of a file would run: its calls. And a compiler
// that has no complaints.
const TOOLS = {
  ...FAKE_TOOLS,
  'node_modules/esbuild/index.js': `${FAKE_TOOLS['node_modules/esbuild/index.js']}
exports.build = async ({ entryPoints, outdir }) => ({
  outputFiles: entryPoints.map(({ in: file, out }) => ({
    path: path.join(outdir, out + '.js'),
    text: (fs.readFileSync(file, 'utf8').match(/^[\\w.]+\\(.*$/gm) ?? []).join(''),
  })),
});
`,
  'node_modules/typescript/package.json':
    '{ "name": "typescript", "version": "5.9.3", "bin": { "tsc": "tsc.js" } }',
  'node_modules/typescript/tsc.js': '',
};

function project(files, build = '') {
  const root = path.join(tempDir(), 'city');
  writeFiles(root, {
    'varion.toml': `
[project]
name = "city"

[engine]
version = "1.0.97"

[build]
typecheck = false
${build}
`,
    'src/server/index.ts': 'export {};\n',
    'src/client/index.ts': 'export {};\n',
    'src/ui/index.html': '<html></html>\n',
    ...TOOLS,
    ...files,
  });
  return loadProject(root);
}

function builderFor(loaded) {
  const output = createMemoryOutput();
  const builder = createBuilder(loaded, output, {
    outDir: loaded.paths.server,
    mapsDir: loaded.paths.maps,
  });
  let read = 0;
  return {
    builder,
    // the warnings of this build alone
    async warnings() {
      assert.equal((await builder.build()).ok, true);
      const events = output.events().slice(read);
      read += events.length;
      return events.filter((event) => event.type === 'warn').map((event) => event.text);
    },
  };
}

const notImported = (file, name, entry) =>
  `${file} is not imported anywhere: add import '${name}' to ${entry}`;

test('a source file that nothing imports is named with the line that connects it', async () => {
  const loaded = project(
    {
      'src/server/index.ts': `
import './jobs';
import type { Wallet } from './wallet';
export * from './shops/list.js';
import { police } from '@server/police';
// import './commented';
/* import './commented'; */
export const lazy = (name: string) => import(\`./lazy/\${name}.ts\`);
export const pick = (name: string) => require('./pick-' + name);
export const thread = path.join(import.meta.dirname, 'hash.js');
`,
      'src/server/jobs/index.ts': "import '../storage';\n",
      'src/server/storage.ts': RUNS,
      'src/server/wallet.ts': RUNS,
      'src/server/shops/list.ts': RUNS,
      'src/server/police.ts': RUNS,
      'src/server/lazy/one.ts': RUNS,
      'src/server/pick-one.ts': RUNS,
      'src/server/hash.ts': RUNS,
      'src/server/commented.ts': RUNS,
      'src/server/parking.ts': RUNS,
      'src/server/crimes/index.ts': "import './robbery';\n",
      'src/server/crimes/robbery.ts': RUNS,
      // to import these would change nothing
      'src/server/types.ts': 'export interface Money { cash: number }\n',
      'src/server/money.ts': 'export function give(player: Player, sum: number) {}\n',
      // not a part of the mode, or not to be imported
      'src/server/globals.d.ts': 'declare const money: number;\n',
      'src/server/parking.test.ts': RUNS,
      'src/server/tests/run.ts': RUNS,
      'src/server/worker.js': RUNS,
      'src/client/index.ts': "import './parking';\n",
      'src/client/parking.ts': RUNS,
      'src/client/ui-events.ts': RUNS,
      'src/ui/main.ts': "import { events } from '../client/ui-events';\n",
    },
    'copy = ["src/server/worker.js"]',
  );
  const { builder, warnings } = builderFor(loaded);
  assert.deepEqual(await warnings(), [
    notImported('src/server/commented.ts', './commented', 'src/server/index.ts'),
    notImported('src/server/crimes/index.ts', './crimes', 'src/server/index.ts'),
    notImported('src/server/parking.ts', './parking', 'src/server/index.ts'),
  ]);
  await builder.dispose();
});

test('the line to add names the file as esbuild finds it', async () => {
  const imports = {
    'bus.cjs': './bus.cjs',
    'hud.jsx': './hud',
    'jobs/index.js': './jobs',
    'shops/index.mjs': './shops/index.mjs',
    'taxi.cts': './taxi.cjs',
    'towns/index.mts': './towns/index.mjs',
    'банк и касса.ts': './банк и касса',
  };
  const files = Object.keys(imports).map((name) => [`src/server/${name}`, RUNS]);
  const { builder, warnings } = builderFor(project(Object.fromEntries(files)));
  assert.deepEqual(
    (await warnings()).sort(),
    Object.entries(imports)
      .map(([name, line]) => notImported(`src/server/${name}`, line, 'src/server/index.ts'))
      .sort(),
  );
  await builder.dispose();
});

test('a file that esbuild put into a bundle is connected, whatever the code looks like', async () => {
  const loaded = project({
    'node_modules/esbuild/index.js': `${TOOLS['node_modules/esbuild/index.js']}
const { context } = exports;
exports.context = async (options) => {
  const { rebuild, dispose } = await context(options);
  const inputs = { 'src/server/index.ts': {}, 'src/server/bundled.ts': {} };
  return { rebuild: async () => ({ ...(await rebuild()), metafile: { inputs } }), dispose };
};
`,
    'src/server/bundled.ts': RUNS,
    'src/server/parking.ts': RUNS,
  });
  const { builder, warnings } = builderFor(loaded);
  assert.deepEqual(await warnings(), [
    notImported('src/server/parking.ts', './parking', 'src/server/index.ts'),
  ]);
  await builder.dispose();
});

test('the same files are not named again until the list changes', async () => {
  const loaded = project({ 'src/server/parking.ts': RUNS });
  const { builder, warnings } = builderFor(loaded);
  const parking = notImported('src/server/parking.ts', './parking', 'src/server/index.ts');
  assert.deepEqual(await warnings(), [parking]);
  assert.deepEqual(await warnings(), []);
  writeFiles(loaded.root, { 'src/client/hud.ts': RUNS });
  assert.deepEqual(await warnings(), [
    parking,
    notImported('src/client/hud.ts', './hud', 'src/client/index.ts'),
  ]);
  writeFiles(loaded.root, {
    'src/server/index.ts': "import './parking';\n",
    'src/client/index.ts': "import './hud';\n",
  });
  assert.deepEqual(await warnings(), []);
  await builder.dispose();
});

test('a part without a folder of its own is left alone', async () => {
  const files = { 'src/server.ts': RUNS, 'src/client.ts': RUNS, 'src/parking.ts': RUNS };
  for (const client of ['src/client.ts', '']) {
    const loaded = project(files, `server = "src/server.ts"\nclient = "${client}"`);
    const { builder, warnings } = builderFor(loaded);
    assert.deepEqual(await warnings(), []);
    await builder.dispose();
  }
});

test('varion check names the files as well, at most five of them, and still passes', async () => {
  const names = ['one', 'two', 'three', 'four', 'five', 'six', 'seven'];
  const { root } = project({
    'src/server/tsconfig.json': '{}',
    ...Object.fromEntries(names.map((name) => [`src/server/${name}.ts`, RUNS])),
  });
  const run = async (...options) => {
    const said = { stdout: '', stderr: '' };
    const stream = (name) => ({ write: (text) => (said[name] += text) });
    const code = await main(['check', '-C', root, ...options], {
      stdout: stream('stdout'),
      stderr: stream('stderr'),
    });
    assert.equal(code, 0, said.stderr);
    return said;
  };
  const { stderr } = await run();
  assert.equal(stderr.match(/warning: .* is not imported anywhere/g).length, 5);
  assert.match(stderr, /\.\.\. and 2 more/);
  const { stdout } = await run('--json');
  assert.equal(stdout.match(/is not imported anywhere/g).length, names.length);
});

test('varion check names the packs that the resource goes without, and stops on a broken one', async () => {
  const { root } = project({
    'src/server/tsconfig.json': '{}',
    'assets-source/good.rpf': '7FPR',
    'assets-source/mod.rar': 'Rar!',
  });
  const run = async () => {
    const said = { stdout: '', stderr: '' };
    const stream = (name) => ({ write: (text) => (said[name] += text) });
    const io = { stdout: stream('stdout'), stderr: stream('stderr') };
    said.code = await main(['check', '-C', root], io);
    return said;
  };
  const skipped = await run();
  assert.equal(skipped.code, 0, skipped.stderr);
  assert.match(skipped.stderr, /\[check\] warning: skipped in assets-source: mod\.rar\. /);
  writeFiles(root, { 'assets-source/page.rpf': '<!DOCTYPE html>' });
  const broken = await run();
  assert.equal(broken.code, 1);
  assert.match(broken.stderr, /assets-source\/page\.rpf: this is not an RPF7 archive/);
});

test('a second page of src/ui is named, unless it gets into the resource', async () => {
  const twoPages = FAKE_TOOLS['node_modules/vite/index.mjs'].replace(
    /\}\s*$/,
    "  fs.writeFileSync(path.join(config.build.outDir, 'Shop.html'), '');\n}\n",
  );
  const loaded = project(
    {
      'node_modules/vite/index.mjs': twoPages,
      'src/ui/main.ts': "import row from './row.html?raw';\n",
      'src/ui/row.html': '<tr></tr>\n',
      'src/ui/parts/table.html': '<table></table>\n',
      'src/ui/Shop.html': '<html></html>\n',
      'src/ui/public/help.html': '<html></html>\n',
      'src/ui/rules.html': '<html></html>\n',
      'src/ui/menu.html': '<html></html>\n',
    },
    'copy = ["src/ui/rules.html"]',
  );
  const { builder, warnings } = builderFor(loaded);
  assert.deepEqual(await warnings(), [
    'src/ui/menu.html does not get into the resource: only index.html is built from src/ui. Move the page to src/ui/public/menu.html, which is copied to ui/menu.html as it is, or make it a part of index.html',
  ]);
  assert.equal(fs.existsSync(path.join(builder.resourceDir, 'ui', 'menu.html')), false);
  await builder.dispose();
});
