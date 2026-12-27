// A server lets no player in while its game mode does not run: a release that ends so did not start.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';
import { hostFolder, modeFiles, until } from './fixtures/running-host.mjs';

const FAILED = 'the game mode mode failed: Error: no database';
const BROKEN = { 'mode/FAILS': 'Error: no database' };

let folder;
let good;
const pid = () => folder.instance().proc?.pid;
const named = (name) => ({ toml: folder.toml({ name }) });
// the mode of a good release needs its database
const files = (version, extra) => modeFiles(version, { 'mode/NEEDS': 'database', ...extra });
const deploy = (version, extra, fields = {}) =>
  folder.deploy(folder.release({ resources: files(version, extra), ...fields }));
const database = () => path.join(folder.root, 'instances', 'demo-test', 'database');

function goodOneRuns() {
  const instance = folder.instance();
  assert.equal(instance.currentId, good.releaseId);
  assert.equal(instance.summary().state, 'running');
  assert.equal(instance.summary().lastError, null);
  assert.equal(fs.readFileSync(folder.live('mode/version.txt'), 'utf8'), 'v1');
}

before(async () => {
  folder = await hostFolder({ ports: 42_140 });
  folder.start();
});
after(() => folder.close());

describe('a release whose game mode does not run', { timeout: 180_000 }, () => {
  it('is a failed deploy while none has worked, and the last one starts once its mode can', async () => {
    const older = folder.release({ resources: files('v0') });
    good = folder.release({ resources: files('v1') });
    for (const release of [older, good]) {
      const status = await folder.deploy(release);
      assert.equal(status.phase, 'failed');
      assert.ok(status.error.endsWith(`${FAILED} (the host keeps trying)`), status.error);
      assert.notEqual(folder.instance().state, 'running');
    }
    fs.writeFileSync(database(), '');
    await until(() => folder.instance().state === 'running', 'the mode to find its database');
    goodOneRuns();
    // it has worked from here on: a rollback comes back to it
    const next = folder.release({ resources: files('v2') });
    assert.equal((await folder.deploy(next)).phase, 'active');
    assert.equal((await folder.deploy(next, { action: 'rollback' })).phase, 'rolled-back');
    goodOneRuns();
  });

  it('gives way to the previous release after a full restart', async () => {
    const status = await deploy('v2', BROKEN, named('Second'));
    assert.equal(status.phase, 'rolled-back');
    assert.ok(status.error.includes(`${FAILED}; went back to ${good.releaseId}`), status.error);
    goodOneRuns();
  });

  it('gives way to it when the mode is replaced on the fly', async () => {
    const before = pid();
    const status = await deploy('v2', BROKEN);
    assert.equal(status.phase, 'rolled-back');
    assert.match(status.error, /\(server part failed\): Error: no database; went back to/);
    goodOneRuns();
    assert.equal(pid(), before);
  });

  it('gives way to it when the mode falls over a moment after its start', async () => {
    // long enough for a busy computer to deliver the line of the failure
    folder.host.options.settleMs = 3000;
    for (const fields of [named('Third'), {}]) {
      const status = await deploy('v2', { 'mode/FAILS_LATER': 'Error: no database' }, fields);
      assert.equal(status.phase, 'rolled-back');
      assert.ok(status.error.includes(FAILED), status.error);
      goodOneRuns();
    }
    const status = await deploy('v2', { 'mode/EXITS_LATER': '' });
    assert.equal(status.phase, 'rolled-back');
    assert.match(status.error, /the server exited with code 3/);
    goodOneRuns();
    folder.host.options.settleMs = 100;
  });

  it('gives way to it when another resource took the mode down', async () => {
    const before = pid();
    const status = await deploy('v1', { 'chat/TAKES_DOWN': 'mode' });
    assert.equal(status.phase, 'rolled-back');
    assert.match(status.error, /the game mode mode failed: Error: chat is gone/);
    goodOneRuns();
    assert.notEqual(pid(), before, 'only a start of the server brings the mode back');
  });

  it('is seen on an engine that only lists what did not start', async () => {
    const status = await deploy('v2', { ...BROKEN, 'mode/OLD_ENGINE': '' }, named('Fourth'));
    assert.equal(status.phase, 'rolled-back');
    assert.ok(status.error.includes(FAILED), status.error);
    goodOneRuns();
  });

  it('is not seen in a text that a mode writes into the log', () => {
    const at = '[2026-12-26 07:51:55.827]';
    for (const line of [
      `${at} [info] [js] ${at} [error] [server] The server's game mode 'mode' is not running: x`,
      `${at} [error] [js] [host] 1 of 1 resource(s) did NOT start: mode. x`,
    ])
      folder.instance().proc.onLine(line);
    assert.equal(folder.instance().modeError(), '');
  });

  it('is not one in which only another resource failed', async () => {
    const status = await deploy('v1', { 'chat/FAILS': 'Error: no words' }, named('Fifth'));
    assert.equal(status.phase, 'active', status.error);
    assert.equal(folder.instance().summary().lastError, null);
    assert.equal((await folder.deploy(good)).phase, 'active');
  });
});

describe('a release that worked before', { timeout: 120_000 }, () => {
  const upWithoutMode = () => {
    const now = folder.instance()?.summary();
    return now?.state === 'running' && now.lastError === FAILED;
  };

  it('keeps its server when the mode fails at a start of the host or after a crash', async () => {
    fs.rmSync(database());
    await folder.stop();
    folder.start();
    await until(upWithoutMode, 'the server without its mode');
    assert.ok(folder.records.some((record) => record.event === 'mode-down'));
    const before = pid();
    process.kill(before);
    await until(() => upWithoutMode() && pid() !== before, 'the server after a crash');
  });

  it('keeps it when a new release fails for the same reason, and the deploy says so', async () => {
    const status = await deploy('v2');
    assert.equal(status.phase, 'rolled-back');
    assert.ok(status.error.includes(`did not start: ${FAILED}; went back`), status.error);
    assert.ok(status.error.endsWith(`its server lets no player in either: ${FAILED}`));
    assert.ok(upWithoutMode());
    assert.equal(folder.instance().currentId, good.releaseId);
  });

  it('starts anew with the next deploy, though nothing in it changed', async () => {
    fs.writeFileSync(database(), '');
    const before = pid();
    const status = await deploy('v1');
    assert.equal(status.phase, 'active', status.error);
    assert.notEqual(pid(), before);
    assert.equal(folder.instance().summary().lastError, null);
  });
});

describe('how a release went in', { timeout: 60_000 }, () => {
  it('is told to the cabinet', async () => {
    assert.equal((await deploy('v1')).mode, 'none');
    assert.equal((await deploy('v3')).mode, 'hot');
    assert.equal((await deploy('v3', {}, named('Sixth'))).mode, 'full');
    assert.equal((await deploy('v4', BROKEN)).mode, undefined);
  });
});
