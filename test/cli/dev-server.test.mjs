import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import test, { after } from 'node:test';
import { warnAboutHttpPort } from '../../src/cli/commands/dev.mjs';
import { createMemoryOutput } from '../../src/cli/output.mjs';
import { writePidFile } from '../../src/cli/proc.mjs';
import { syncExtraResources, writeServerFolder } from '../../src/cli/server-config.mjs';
import { startServer } from '../../src/cli/server.mjs';
import { cleanupTempDirs, tempDir, writeFiles } from './helpers.mjs';

after(cleanupTempDirs);

test('a port of the files that a launcher will not find is told, with the line to write', () => {
  const said = (port, httpPort) => {
    const output = createMemoryOutput({ json: false, prefix: 'dev' });
    warnAboutHttpPort({ port, httpPort }, '[env.test]', output);
    return output.lines;
  };
  assert.deepEqual(said(7788, 7789), []);
  assert.deepEqual(said(7790, 7789), [
    '[dev] warning: httpPort is not port + 1: a launcher that joins by address looks for the files of the server on port 7791. Write httpPort = 7791 in [env.test]',
  ]);
});

test('an extra resource written with require runs in a project of ES modules', () => {
  const root = tempDir();
  writeFiles(root, {
    'package.json': '{ "type": "module" }',
    '.varion/server/resources/bank/main.js': "module.exports = require('node:path').sep;",
  });
  const serverDir = path.join(root, '.varion', 'server');
  writeServerFolder(serverDir, { settings: { port: 7788, httpPort: 7789 }, gamemode: 'city' });
  const main = path.join(serverDir, 'resources', 'bank', 'main.js');
  assert.equal(createRequire(import.meta.url)(main), path.sep);
});

test('an extra resource may be a folder with nothing but a dlc.rpf', () => {
  const root = tempDir();
  writeFiles(root, {
    'resources/bank/resource.toml': 'type = "js"',
    'resources/urus/dlc.rpf': 'RPF7',
    'resources/empty/readme.txt': '',
    '.varion/server/resources/bridge/dlc.rpf': 'RPF7',
  });
  const serverDir = path.join(root, '.varion', 'server');
  const extra = ['bank', 'urus', 'empty', 'bridge', 'none'];
  const project = { config: { resources: { extra, dir: path.join(root, 'resources') } } };
  assert.deepEqual(syncExtraResources(project, serverDir), ['empty', 'none']);
  for (const file of ['bank/resource.toml', 'urus/dlc.rpf', 'bridge/dlc.rpf'])
    assert.ok(fs.existsSync(path.join(serverDir, 'resources', file)), file);
});

// Node stands in for a server that ends at once: it does not know --config.
async function endedAtOnce(nodeOptions, serverDir = tempDir()) {
  const output = createMemoryOutput({ json: false, prefix: 'dev' });
  const before = process.env.NODE_OPTIONS;
  process.env.NODE_OPTIONS = nodeOptions;
  let server;
  try {
    server = startServer({
      exe: process.execPath,
      serverDir,
      output,
      root: serverDir,
      brief: true,
      resourceName: 'city',
    });
  } finally {
    if (before === undefined) delete process.env.NODE_OPTIONS;
    else process.env.NODE_OPTIONS = before;
  }
  await assert.rejects(server.ready, /the server exited before it was ready \(code 9\); log: /);
  await server.exited;
  return output.lines;
}

test('the last lines of a server that ended at once are shown', async () => {
  const [title, line, ...more] = await endedAtOnce('');
  assert.equal(title, '[dev] the last lines of the server log:');
  assert.match(line, /bad option: --config$/);
  assert.deepEqual(more, []);
});

test('they are not shown again when the server has named an error itself', async () => {
  const lines = await endedAtOnce('--no-such-error');
  assert.equal(lines.length, 1);
  assert.match(lines[0], /--no-such-error is not allowed in NODE_OPTIONS$/);
});

test('a server that ends takes its own record away, not that of another one', async () => {
  const pidFile = path.join(tempDir(), 'server.pid');
  await endedAtOnce('', path.dirname(pidFile));
  assert.equal(fs.existsSync(pidFile), false);
  // another varion dev started at the same moment, and its server got the port
  writePidFile(pidFile, { pid: process.pid });
  await endedAtOnce('', path.dirname(pidFile));
  assert.equal(JSON.parse(fs.readFileSync(pidFile, 'utf8')).pid, process.pid);
});
