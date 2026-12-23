import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { afterEach, it, mock } from 'node:test';
import { main } from '../../src/host/cli.mjs';
import { removeDir, tempDir } from './fixtures/fixtures.mjs';

const work = tempDir('varion-host-access-');
const root = path.join(work, 'varion-host');
afterEach(() => mock.restoreAll());
process.on('exit', () => removeDir(work));

async function run(...args) {
  let said = '';
  const err = { write: (text) => (said += text) };
  const code = await main([...args, '--root', root], { out: { write: () => {} }, err });
  return { code, said };
}

const denied = (code, syscall, target) =>
  Object.assign(new Error(`${code}: permission denied, ${syscall} '${target}'`), {
    code,
    syscall,
    path: target,
  });

// a cabinet nobody listens at: the folder has to be looked at before it
const cabinet = ['--cabinet', 'http://127.0.0.1:9'];

function explained({ code, said }) {
  assert.equal(code, 1);
  assert.match(said, /no access to the host folder/);
  assert.ok(said.includes(root), said);
  assert.match(said, /--root or VARION_HOST_ROOT/);
  assert.doesNotMatch(said, /^\s+at /m, 'no stack');
}

for (const code of ['EACCES', 'EPERM']) {
  it(`${code} on a host folder that cannot be made says what to do, without a stack`, async () => {
    mock.method(fs, 'mkdirSync', (dir) => {
      throw denied(code, 'mkdir', dir);
    });
    explained(await run('run', ...cabinet));
    explained(await run('pair', ...cabinet));
    explained(await run('trust', Buffer.alloc(32, 1).toString('base64')));
  });
}

it('a folder of another user stops `pair` before the machine is connected', async () => {
  fs.mkdirSync(root, { recursive: true });
  mock.method(fs, 'accessSync', (dir) => {
    throw denied('EACCES', 'access', dir);
  });
  // with --host-id nothing is written into the folder until the token has come
  explained(await run('pair', ...cabinet, '--host-id', 'host-1'));
});

it('another error keeps its stack', async () => {
  mock.method(fs, 'mkdirSync', () => {
    throw denied('EACCES', 'mkdir', path.join(work, 'elsewhere'));
  });
  const { code, said } = await run('run', ...cabinet);
  assert.equal(code, 1);
  assert.doesNotMatch(said, /no access to the host folder/);
  assert.match(said, /^\s+at /m);
});

it(
  'a real folder without the right to write in it',
  { skip: (process.platform === 'win32' || process.getuid() === 0) && 'needs an ordinary user' },
  async () => {
    const parent = path.dirname(root);
    fs.rmSync(root, { recursive: true, force: true });
    fs.chmodSync(parent, 0o555);
    try {
      explained(await run('run', ...cabinet));
      explained(await run('pair', ...cabinet));
    } finally {
      fs.chmodSync(parent, 0o755);
    }
  },
);
