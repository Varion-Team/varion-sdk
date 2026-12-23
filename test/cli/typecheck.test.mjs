import assert from 'node:assert/strict';
import fs from 'node:fs';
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
