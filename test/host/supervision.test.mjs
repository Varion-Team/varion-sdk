// What a host must not lose sight of: its servers, its downloads, the files of its state.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import path from 'node:path';
import { after, afterEach, before, describe, it, mock } from 'node:test';
import { isAlive } from '../../src/shared/process.mjs';
import { hostFolder, modeFiles, until } from './fixtures/running-host.mjs';

// Makes every write of the file fail, as when a program holds it or the disk is full.
function blockWrites(file) {
  const rename = fs.renameSync;
  mock.method(fs, 'renameSync', (from, to) => {
    if (path.resolve(String(to)) === path.resolve(file))
      throw Object.assign(new Error('ENOSPC: no space left on device'), { code: 'ENOSPC' });
    return rename(from, to);
  });
}

afterEach(() => mock.restoreAll());

describe('a running host', { timeout: 120_000 }, () => {
  let folder;
  let release;
  before(async () => {
    folder = await hostFolder({ ports: 42_060 });
    folder.start();
    release = folder.release();
    assert.equal((await folder.deploy(release)).phase, 'active');
  });
  after(() => folder.close());

  it('goes on when its journal cannot be written, and writes it later', async () => {
    const { deploys } = folder.host.layout;
    blockWrites(deploys);
    const next = folder.release({ resources: modeFiles('v2') });
    const status = await folder.deploy(next);
    assert.equal(status.phase, 'active', status.error);
    const again = await folder.deploy(folder.release({ resources: modeFiles('v3') }));
    assert.equal(again.phase, 'active', again.error);
    const said = folder.records.filter((record) => record.event === 'state-not-written');
    assert.equal(said.length, 1, 'said once');
    mock.restoreAll();
    const phases = () =>
      Object.values(JSON.parse(fs.readFileSync(deploys, 'utf8')).deploys).map(({ phase }) => phase);
    await until(() => phases().length === 3, 'the journal on disk');
    assert.deepEqual(phases(), ['active', 'active', 'active']);
  });

  it('takes the next request after one that went wrong in an unexpected way', async () => {
    const instance = folder.instance();
    mock.method(instance, 'readRelease', () => {
      throw new Error('disk trouble');
    });
    mock.method(instance, 'ports', () => {
      throw new Error('server.toml is held');
    });
    const failed = await folder.deploy(folder.release({ resources: modeFiles('v4') }));
    assert.equal(failed.phase, 'failed');
    mock.restoreAll();
    const status = await folder.deploy(folder.release({ resources: modeFiles('v5') }));
    assert.equal(status.phase, 'active', status.error);
  });

  it('keeps its server when the pid file is held', async () => {
    const { pidFile } = folder.instance().paths;
    const remove = fs.rmSync;
    mock.method(fs, 'rmSync', (target, options) => {
      if (path.resolve(String(target)) === path.resolve(pidFile))
        throw Object.assign(new Error('EBUSY'), { code: 'EBUSY' });
      return remove(target, options);
    });
    blockWrites(pidFile);
    const { pid } = folder.instance().proc;
    process.kill(pid);
    const running = () => folder.instance().state === 'running' && folder.instance().proc?.pid;
    await until(() => running() && running() !== pid, 'the server to be started again');
  });

  it('a second host in its folder is refused and touches nothing of the first', async () => {
    const { layout } = folder.host;
    const second = await hostFolder({ ports: 42_080 });
    try {
      // the first host as another process sees it: the lock and the status of a live pid
      const theirs = second.create().layout;
      fs.mkdirSync(theirs.downloads, { recursive: true });
      const status = JSON.parse(fs.readFileSync(layout.status, 'utf8'));
      const heartbeatAt = new Date().toISOString();
      fs.writeFileSync(theirs.lock, JSON.stringify({ pid: process.ppid }));
      fs.writeFileSync(
        theirs.status,
        JSON.stringify({ ...status, pid: process.ppid, heartbeatAt }),
      );
      fs.writeFileSync(theirs.stopRequest, '');
      const download = path.join(theirs.downloads, 'bundle.zip.sealed');
      fs.writeFileSync(download, 'half of a bundle');
      await assert.rejects(second.create().run(), (error) => error.code === 'locked');
      assert.ok(fs.existsSync(download));
      assert.ok(fs.existsSync(theirs.stopRequest));
      assert.ok(fs.existsSync(theirs.lock));
      // the lock of a host that is gone holds nobody, and its leftovers go
      fs.writeFileSync(theirs.lock, JSON.stringify({ pid: 0 }));
      second.start();
      await until(() => !fs.existsSync(download), 'the leftovers to go');
      assert.equal(fs.existsSync(theirs.stopRequest), false);
    } finally {
      await second.close();
    }
  });

  it('stops its servers when its loop ends with an error', async () => {
    const { pid } = folder.instance().proc;
    mock.method(folder.host.journal, 'sendUnsent', () => Promise.reject(new Error('the end')));
    await assert.rejects(folder.running, /the end/);
    assert.equal(isAlive(pid), false);
  });

  it('gives a server left by a host that is gone its time to save', async (t) => {
    const { dir, pidFile, serverToml } = folder.instance().paths;
    const saved = path.join(dir, 'saved');
    const server = `
      process.on('SIGTERM', () => setTimeout(() => {
        fs.writeFileSync(${JSON.stringify(saved)}, '');
        process.exit();
      }, 300));
      setInterval(() => {}, 1000);
      console.log('ready');`;
    const left = spawn(process.execPath, ['-e', server, serverToml], {
      stdio: ['ignore', 'pipe', 'ignore'],
      windowsHide: true,
    });
    t.after(() => left.kill('SIGKILL'));
    await once(left.stdout, 'data');
    fs.writeFileSync(pidFile, JSON.stringify({ pid: left.pid }));
    await folder.instance().killLeftover();
    assert.equal(isAlive(left.pid), false);
    assert.equal(fs.existsSync(pidFile), false);
    // Windows cannot ask this one to stop
    assert.equal(fs.existsSync(saved), process.platform !== 'win32');
  });
});

describe('an expired preview', { timeout: 60_000 }, () => {
  let folder;
  const env = 'preview-x';
  const push = (version) => folder.release({ env, resources: modeFiles(version) });
  before(async () => {
    folder = await hostFolder({ ports: 42_100 });
    folder.start();
  });
  after(() => folder.close());

  it('pushed to while it is being removed runs as a new one the host knows', async () => {
    assert.equal((await folder.deploy(push('v1'))).phase, 'active');
    const expired = folder.instance(env);
    const old = expired.proc.pid;
    const stop = expired.stopServer.bind(expired);
    let sent;
    // the deploy arrives while the server is still saving
    expired.stopServer = async (...args) => {
      sent = folder.send(push('v2'));
      await until(() => folder.host.journal.current, 'the host to take the deploy');
      return stop(...args);
    };
    folder.host.options.previewTtlMs = 1;
    await folder.host.expirePreviews();
    folder.host.options.previewTtlMs = 3_600_000;
    const status = await folder.cabinet.waitFinal(sent);
    assert.equal(status.phase, 'active', status.error);
    const now = folder.instance(env);
    assert.ok(now, 'the host knows the instance');
    assert.notEqual(now, expired);
    assert.equal(now.state, 'running');
    assert.equal(isAlive(old), false);
    assert.equal(fs.readFileSync(folder.live('mode/version.txt', env), 'utf8'), 'v2');
  });

  it('stays when a deploy ahead in the queue made it fresh again', async () => {
    assert.equal((await folder.deploy(push('v3'))).phase, 'active');
    const instance = folder.instance(env);
    folder.host.options.previewTtlMs = 60_000;
    instance.meta.lastDeployAt = new Date(Date.now() - 120_000).toISOString();
    let deployed;
    instance.exclusive(() => new Promise((resolve) => (deployed = resolve)));
    const removing = folder.host.expirePreviews();
    instance.meta.lastDeployAt = new Date().toISOString();
    await until(() => deployed, 'the queue');
    deployed();
    await removing;
    assert.equal(folder.instance(env), instance);
    assert.equal(instance.state, 'running');
  });
});
