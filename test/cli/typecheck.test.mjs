import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import test, { after } from 'node:test';
import { typecheck } from '../../src/cli/typecheck.mjs';
import { cleanupTempDirs, tempDir, writeFiles } from './helpers.mjs';

after(cleanupTempDirs);

// Stands in for tsc: its first runs of a side do not end.
function projectWithStuckTsc(stuckRuns) {
  const root = tempDir();
  writeFiles(root, {
    'node_modules/typescript/package.json':
      '{ "name": "typescript", "version": "6.0.0", "bin": { "tsc": "tsc.js" } }',
    'node_modules/typescript/tsc.js': `
const fs = require('node:fs');
fs.appendFileSync('runs.txt', 'x');
const runs = fs.readFileSync('runs.txt', 'utf8').length;
console.log('src/client/index.ts(1,2): error TS2304: run ' + runs + '.');
if (runs <= ${stuckRuns}) setInterval(() => {}, 1000);
else process.exitCode = 1;
`,
  });
  return root;
}
const SIDES = [{ name: 'client', tsconfig: 'tsconfig.json' }];
const runs = (root) => fs.readFileSync(path.join(root, 'runs.txt'), 'utf8').length;

test('a tsc that never exits is run once more', async () => {
  const root = projectWithStuckTsc(1);
  const { results } = await typecheck({ root }, SIDES, { timeoutMs: 1500 });
  assert.equal(runs(root), 2);
  assert.deepEqual(
    results[0].errors.map(({ code, text }) => ({ code, text })),
    [{ code: 'TS2304', text: 'run 2.' }],
  );
});

test('a tsc that never exits twice ends the check with an error', async () => {
  const root = projectWithStuckTsc(9);
  const { ok, results } = await typecheck({ root }, SIDES, { timeoutMs: 1000 });
  assert.equal(runs(root), 2);
  assert.equal(ok, false);
  assert.match(results[0].errors.at(-1).text, /tsc did not finish in 1 s, twice in a row/);
});

test('an edit of a tsconfig, or of one it extends, is seen by the next check', async () => {
  const root = tempDir();
  const real = createRequire(import.meta.url).resolve('typescript/bin/tsc');
  const base = (options) =>
    JSON.stringify({ compilerOptions: { noEmit: true, types: [], ...options } });
  writeFiles(root, {
    'node_modules/typescript/package.json':
      '{ "name": "typescript", "version": "5.9.3", "bin": { "tsc": "tsc.cjs" } }',
    'node_modules/typescript/tsc.cjs': `require(${JSON.stringify(real)});`,
    'tsconfig.base.json': base({}),
    'src/tsconfig.json': '{ "extends": "../tsconfig.base", "include": ["./*.ts"] }',
    'src/one.ts': 'const hud = 1;\n',
    'src/two.ts': 'const hud = 2;\n',
  });
  const cacheDir = path.join(root, 'cache');
  const sides = [{ name: 'server', tsconfig: path.join(root, 'src', 'tsconfig.json') }];
  const check = async () => {
    const { results } = await typecheck({ root }, sides, { cacheDir });
    return results[0].errors.map(({ code }) => code);
  };
  assert.deepEqual(await check(), ['TS2451', 'TS2451']);
  const saved = fs.readdirSync(cacheDir);
  assert.equal(saved.length, 1);
  assert.deepEqual(await check(), ['TS2451', 'TS2451']);
  assert.deepEqual(fs.readdirSync(cacheDir), saved);

  fs.writeFileSync(path.join(root, 'tsconfig.base.json'), base({ moduleDetection: 'force' }));
  assert.deepEqual(await check(), []);
  assert.equal(fs.readdirSync(cacheDir).length, 1);
});
