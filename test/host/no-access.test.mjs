import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { afterEach, it, mock } from 'node:test';
import { main } from '../../src/host/cli.mjs';
import { otherOwner } from '../../src/host/owner.mjs';
import { removeDir, tempDir } from './fixtures/fixtures.mjs';

const work = tempDir('varion-host-access-');
const root = path.join(work, 'varion-host');
afterEach(() => mock.restoreAll());
process.on('exit', () => removeDir(work));

async function run(...args) {
  return runAs({}, ...args);
}

async function runAs(options, ...args) {
  let said = '';
  const err = { write: (text) => (said += text) };
  const code = await main([...args, '--root', root], { out: { write: () => {} }, err, ...options });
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

it('a secret is not written into the folder of another user', async () => {
  fs.rmSync(root, { recursive: true, force: true });
  fs.mkdirSync(root, { recursive: true });
  const key = Buffer.alloc(32, 1).toString('base64');
  const owner = () => 'varion';
  for (const args of [
    ['trust', key],
    ['untrust', key],
    ['pair', ...cabinet],
  ]) {
    const { code, said } = await runAs({ owner }, ...args);
    assert.equal(code, 1);
    assert.match(said, /belongs to the user varion/);
    const typed = [...args, '--root', root].slice(0, -1).join(' ');
    assert.ok(said.includes(`sudo -u varion varion host ${typed}`), said);
    assert.doesNotMatch(said, /^\s+at /m, 'no stack');
  }
  assert.deepEqual(fs.readdirSync(root), []);
  assert.equal((await runAs({ owner }, 'trust', '--list')).code, 0, 'reading is allowed');
});

it('the owner of a folder without access is named', async () => {
  fs.mkdirSync(root, { recursive: true });
  mock.method(fs, 'readFileSync', (file) => {
    throw denied('EACCES', 'open', file);
  });
  const { code, said } = await runAs({ owner: () => '#1001' }, 'trust', '--list');
  assert.equal(code, 1);
  assert.match(said, /no access to the host folder .*belongs to the user #1001/);
  assert.ok(said.includes("sudo -u '#1001' varion host trust --list"), said);
});

it('the command for another user is written out as the shell reads it, without a token', async () => {
  fs.mkdirSync(root, { recursive: true });
  mock.method(fs, 'accessSync', (dir) => {
    throw denied('EACCES', 'access', dir);
  });
  const owner = () => 'varion';
  const named = await runAs({ owner }, 'pair', '--host-id', "Ivan's PC");
  assert.ok(
    named.said.includes(String.raw`varion host pair --host-id 'Ivan'\''s PC' --root`),
    named.said,
  );
  const { said } = await runAs({ owner }, 'run', '--token', 'secret');
  assert.ok(said.includes('sudo -u varion varion host run …'), said);
  assert.doesNotMatch(said, /secret/);
});

it('the command for another user names the folder of VARION_HOST_ROOT, which sudo drops', async () => {
  fs.mkdirSync(root, { recursive: true });
  const before = process.env.VARION_HOST_ROOT;
  process.env.VARION_HOST_ROOT = root;
  let said = '';
  const err = { write: (text) => (said += text) };
  try {
    await main(['untrust', 'laptop'], { err, owner: () => 'varion' });
  } finally {
    if (before === undefined) delete process.env.VARION_HOST_ROOT;
    else process.env.VARION_HOST_ROOT = before;
  }
  assert.match(said, /sudo -u varion varion host untrust laptop --root /);
  assert.ok(said.includes(root), said);
});

it('the owner of a folder is known by name, and by number when the system has no name for it', () => {
  const { uid } = fs.statSync(work);
  const users = path.join(work, 'passwd');
  fs.writeFileSync(users, `root:x:7:0\nvarion:x:${uid}:7:host:/:/bin/false\n`);
  assert.equal(otherOwner(work, { uid: uid + 1, users }), 'varion');
  assert.equal(otherOwner(work, { uid: uid + 1, users: path.join(work, 'none') }), `#${uid}`);
  assert.equal(otherOwner(work, { uid, users }), '');
  assert.equal(otherOwner(path.join(work, 'none'), { uid: uid + 1, users }), '');
  if (process.platform === 'win32') assert.equal(otherOwner(work), '');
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
