// The .env in the folder of a server: its variables, for that server alone.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';
import { readEnvFile } from '../../src/host/env.mjs';
import { serverEnvironment } from '../../src/host/process.mjs';
import { windowsTool } from '../../src/shared/process.mjs';
import { removeDir, tempDir } from './fixtures/fixtures.mjs';
import { hostFolder, modeFiles, until } from './fixtures/running-host.mjs';

const windows = process.platform === 'win32';

describe('the environment of a server', () => {
  it('is that of the host, with the variables of the server over it', () => {
    const host = { DB_NAME: 'host', LANG: 'ru', VARION_HOST_TOKEN: 'secret' };
    const env = serverEnvironment(host, { DB_NAME: 'own', varion_host_token: 'forged' });
    assert.deepEqual(env, {
      DB_NAME: 'own',
      LANG: 'ru',
      VARION_LOG_STYLE: 'plain',
      NO_COLOR: '1',
    });
    assert.equal(serverEnvironment(host, { VARION_LOG_STYLE: 'color' }).VARION_LOG_STYLE, 'plain');
  });

  it('has one variable where Windows sees one', { skip: !windows }, () => {
    const env = serverEnvironment({ Db_Name: 'host' }, { DB_NAME: 'own' });
    assert.deepEqual([env.Db_Name, env.DB_NAME], [undefined, 'own']);
  });
});

describe('the file itself', () => {
  const work = tempDir('varion-host-env-');
  after(() => removeDir(work));
  const file = path.join(work, '.env');

  it('may be absent', () => {
    assert.equal(readEnvFile(file, work), null);
  });

  it('is read as Notepad saves it, and closed to the other users of the computer', () => {
    fs.writeFileSync(file, '\ufeffDB_NAME=demo # mine\r\nDB_PASSWORD="два слова"\r\n');
    const { values, restricted } = readEnvFile(file, work);
    assert.deepEqual(values, { DB_NAME: 'demo', DB_PASSWORD: 'два слова' });
    assert.equal(restricted, true);
    if (!windows) {
      assert.equal(fs.statSync(file).mode & 0o777, 0o600);
      return;
    }
    const { stdout } = spawnSync(windowsTool('icacls.exe'), [file], { encoding: 'latin1' });
    assert.equal(stdout.match(/\(F\)/g).length, 3, 'the account, SYSTEM and Administrators');
    assert.doesNotMatch(stdout, /\(I\)/, 'nothing comes from the folder');
  });

  it('is refused in another encoding, with nothing of it in the message', () => {
    fs.writeFileSync(file, Buffer.from('DB_PASSWORD=hunter22\r\n', 'utf16le'));
    assert.throws(
      () => readEnvFile(file, work),
      (error) => /\.env is not in UTF-8/.test(error.message) && !/hunter22/.test(error.message),
    );
  });

  // a program of Windows belongs to neither the account, SYSTEM nor the administrators
  it('is refused when another user of the computer owns it', { skip: !windows }, () => {
    assert.throws(
      () => readEnvFile(windowsTool('whoami.exe'), work),
      /was not made by an administrator/,
    );
  });
});

describe('the servers of one host', { timeout: 180_000 }, () => {
  let folder;
  let first;
  const HOST = 'VARION_TEST_ONLY_HOST';
  const dir = (name) => path.join(folder.root, 'instances', name);
  const write = (name, text) => {
    fs.mkdirSync(dir(name), { recursive: true });
    fs.writeFileSync(path.join(dir(name), '.env'), text);
  };
  const seen = (name) => JSON.parse(fs.readFileSync(path.join(dir(name), 'fake-env.json'), 'utf8'));
  const release = (version, env = 'test', extra = {}) =>
    folder.release({
      env,
      resources: modeFiles(version, extra),
      toml: folder.toml(env === 'prod' ? { port: 42_162, httpPort: 42_163 } : {}),
    });
  before(async () => {
    process.env.DB_NAME = 'host';
    process.env[HOST] = 'host';
    folder = await hostFolder({ ports: 42_160 });
    folder.start();
  });
  after(async () => {
    delete process.env.DB_NAME;
    delete process.env[HOST];
    await folder.close();
  });

  it('have each their own values, and those of the host where they set none', async () => {
    // the owner makes the folder before the first deploy
    write('demo-test', 'DB_NAME=test_base\nDB_PASSWORD=test-password\n');
    first = release('v1');
    assert.equal((await folder.deploy(first)).phase, 'active');
    assert.equal((await folder.deploy(release('v1', 'prod'))).phase, 'active');
    const test = seen('demo-test');
    assert.deepEqual(
      [test.DB_NAME, test.DB_PASSWORD, test[HOST]],
      ['test_base', 'test-password', 'host'],
    );
    const prod = seen('demo-prod');
    assert.deepEqual([prod.DB_NAME, prod.DB_PASSWORD, prod[HOST]], ['host', undefined, 'host']);
  });

  it('get a changed file with the next deploy, though the release could go in on the fly', async () => {
    write('demo-test', 'DB_NAME=other_base\nDB_PASSWORD=test-password\n');
    const next = release('v1');
    const status = await folder.deploy(next);
    assert.deepEqual([status.phase, status.mode], ['active', 'full']);
    assert.equal(seen('demo-test').DB_NAME, 'other_base');
    const rollback = await folder.deploy(next, { action: 'rollback' });
    assert.deepEqual([rollback.phase, rollback.mode], ['rolled-back', 'none']);
    assert.equal(folder.instance().currentId, first.releaseId);
    assert.equal(seen('demo-test').DB_NAME, 'other_base');
  });

  it('are not stopped for a file that cannot be used', async () => {
    const { pid } = folder.instance().proc;
    fs.writeFileSync(path.join(dir('demo-test'), '.env'), Buffer.from('A=1\n', 'utf16le'));
    const status = await folder.deploy(release('v2'));
    assert.equal(status.phase, 'failed');
    assert.match(status.error, /\.env is not in UTF-8/);
    assert.equal(folder.instance().proc.pid, pid);
    write('demo-test', 'DB_NAME=other_base\nDB_PASSWORD=test-password\nKEY="one\\ntwo-three"\n');
  });

  it('keep the values out of what the host writes and sends', async () => {
    const words =
      'Error: test-password is wrong for other_base, {"KEY":"one\\ntwo-three"}, two-three';
    const status = await folder.deploy(release('v3', 'test', { 'mode/FAILS': words }));
    assert.equal(status.phase, 'rolled-back');
    assert.match(
      status.error,
      /failed: Error: \*\*\* is wrong for \*\*\*, \{"KEY":"\*\*\*"\}, \*\*\*;/,
    );
    await until(() => folder.cabinet.polls.length > 3, 'a few polls');
    const kept = ['deploys', 'status', 'outbox'].map((name) => {
      const file = folder.host.layout[name];
      return fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
    });
    const told = JSON.stringify([
      folder.records,
      kept,
      folder.cabinet.polls,
      [...folder.cabinet.statuses],
    ]);
    assert.doesNotMatch(told, /test-password|other_base|two-three/);
  });

  it('leave the file to its owner when the server is removed', async () => {
    await folder.instance().remove('test');
    assert.deepEqual(
      fs.readdirSync(dir('demo-test')).filter((name) => /^(\.env|current|releases)$/.test(name)),
      ['.env'],
    );
  });

  it('start as a preview with a copy of preview.env, which goes with the preview', async () => {
    fs.writeFileSync(folder.host.layout.previewEnv, 'DB_NAME=preview_base\n');
    const env = 'preview-x';
    assert.equal((await folder.deploy(release('v1', env))).phase, 'active');
    assert.equal(seen('demo-preview-x').DB_NAME, 'preview_base');
    await folder.instance(env).remove('test');
    assert.equal(fs.existsSync(dir('demo-preview-x')), false);
  });
});
