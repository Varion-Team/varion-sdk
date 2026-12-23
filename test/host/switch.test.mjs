import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { after, afterEach, before, describe, it, mock } from 'node:test';
import { hostFolder, modeFiles, until } from './fixtures/running-host.mjs';

let folder;
let releaseA;
const live = (file) => fs.readFileSync(folder.live(file), 'utf8');
const pid = () => folder.instance().proc?.pid;

// Moves that `blocked(from, to)` is true for fail, as they do on Windows while a program has the
// folder open; with a code the host does not wait on, to keep the tests short.
function blockMoves(blocked) {
  const rename = fs.renameSync;
  mock.method(fs, 'renameSync', (from, to) => {
    if (blocked(path.resolve(String(from)), path.resolve(String(to))))
      throw Object.assign(new Error(`EHELD: rename '${from}'`), { code: 'EHELD' });
    return rename(from, to);
  });
}

function runsReleaseA() {
  const instance = folder.instance();
  assert.equal(instance.state, 'running');
  assert.equal(instance.currentId, releaseA.releaseId);
  assert.equal(live('mode/version.txt'), 'v1');
  assert.equal(live('chat/version.txt'), 'chat-1');
  const [, started] = /start chat@(\S+ mode@\S+)$/.exec(lastStart()) || [];
  assert.equal(started, 'chat-1 mode@v1');
}

const lastStart = () =>
  fs
    .readFileSync(path.join(folder.instance().paths.dir, 'fake-runs.log'), 'utf8')
    .trim()
    .split('\n')
    .filter((line) => / start /.test(line))
    .at(-1);

before(async () => {
  folder = await hostFolder({ ports: 42_020 });
  folder.start();
  releaseA = folder.release();
  assert.equal((await folder.deploy(releaseA)).phase, 'active');
});
afterEach(() => mock.restoreAll());
after(() => folder.close());

describe('a release that cannot be put in place', { timeout: 120_000 }, () => {
  const renamed = () =>
    folder.release({ resources: modeFiles('v2'), toml: folder.toml({ name: 'Renamed' }) });

  it('the live folder cannot be moved: the previous release runs again', async () => {
    const resources = folder.live('');
    blockMoves((from) => from === path.resolve(resources));
    const status = await folder.deploy(renamed());
    assert.equal(status.phase, 'rolled-back');
    assert.match(status.error, /EHELD.*went back to/);
    runsReleaseA();
    assert.doesNotMatch(fs.readFileSync(folder.instance().paths.serverToml, 'utf8'), /Renamed/);
  });

  it('the new files cannot take its place: what was there comes back', async () => {
    const resources = path.resolve(folder.live(''));
    blockMoves((from, to) => to === resources && !path.basename(from).startsWith('old-'));
    const status = await folder.deploy(renamed());
    assert.equal(status.phase, 'rolled-back');
    runsReleaseA();
  });

  it('server.toml cannot be written: the previous files and settings come back', async () => {
    const { serverToml } = folder.instance().paths;
    let once = true;
    blockMoves((from, to) => to === path.resolve(serverToml) && once && !(once = false));
    const status = await folder.deploy(renamed());
    assert.equal(status.phase, 'rolled-back');
    runsReleaseA();
    assert.doesNotMatch(fs.readFileSync(serverToml, 'utf8'), /Renamed/);
  });

  it('a change that would go in on the fly ends the same way', async () => {
    const resources = path.resolve(folder.live(''));
    blockMoves((from) => from === resources || from === path.join(resources, 'mode'));
    const status = await folder.deploy(folder.release({ resources: modeFiles('v2') }));
    assert.equal(status.phase, 'rolled-back');
    assert.match(status.error, /EHELD/);
    runsReleaseA();
  });

  it('the active release deployed again: a failed deploy, and the server runs', async () => {
    const resources = path.resolve(folder.live(''));
    blockMoves((from) => from === resources);
    const status = await folder.deploy(releaseA);
    assert.equal(status.phase, 'failed');
    assert.match(status.error, /EHELD/);
    runsReleaseA();
  });

  it('the way back is blocked: the host puts the previous release in as soon as it can', async () => {
    const resources = path.resolve(folder.live(''));
    let held = true;
    blockMoves(
      (from) =>
        held && from === resources && fs.existsSync(path.join(resources, 'mode', 'CRASH_ON_START')),
    );
    const broken = folder.release({
      resources: modeFiles('v3', { 'mode/CRASH_ON_START': '' }),
      toml: folder.toml({ name: 'Broken' }),
    });
    const status = await folder.deploy(broken);
    assert.equal(status.phase, 'failed');
    assert.match(status.error, /crash marker.*did not start either.*EHELD/);
    assert.equal(folder.instance().currentId, releaseA.releaseId);
    held = false;
    await until(() => folder.instance().state === 'running', 'release A to run');
    runsReleaseA();
    assert.doesNotMatch(fs.readFileSync(folder.instance().paths.serverToml, 'utf8'), /Broken/);
  });

  it('a resource that failed on the fly cannot be taken out: a full restart of the previous release', async () => {
    const resources = path.resolve(folder.live(''));
    const mode = path.join(resources, 'mode');
    blockMoves((from) => from === mode && fs.existsSync(path.join(mode, 'FAIL_RESTART')));
    const broken = folder.release({ resources: modeFiles('v4', { 'mode/FAIL_RESTART': '' }) });
    const status = await folder.deploy(broken);
    assert.equal(status.phase, 'rolled-back');
    assert.match(status.error, /did not restart/);
    runsReleaseA();
  });

  it('a folder still held when the host starts: the server starts once it is free', async () => {
    await folder.stop();
    const resources = path.resolve(folder.live(''));
    let held = true;
    blockMoves((from) => held && from === resources);
    folder.start();
    await until(() => folder.instance()?.state === 'backoff', 'the first attempt to fail');
    held = false;
    await until(() => folder.instance().state === 'running', 'release A to run');
    runsReleaseA();
  });
});

describe('a C# resource', { timeout: 60_000 }, () => {
  // the engine refuses to restart one on its console
  const files = (version, assembly) =>
    modeFiles(version, {
      'cs/resource.toml': 'type = "csharp"\nmain = "Mode.dll"\n\n[config]\ntype = "js"\n',
      'cs/Mode.dll': assembly,
      'cs/REFUSE_RESTART': '',
    });

  it('that changed goes in with a full restart, into the new release', async () => {
    const toml = folder.toml({ resources: ['cs', 'chat', 'mode'] });
    const first = await folder.deploy(folder.release({ resources: files('v5', 'one'), toml }));
    assert.equal(first.phase, 'active', first.error);
    const before = pid();
    const next = folder.release({ resources: files('v5', 'two'), toml });
    const status = await folder.deploy(next);
    assert.equal(status.phase, 'active', status.error);
    assert.equal(folder.instance().currentId, next.releaseId);
    assert.equal(live('cs/Mode.dll'), 'two');
    assert.notEqual(pid(), before);
    // one that did not change does not cost the others their restart on the fly
    const kept = pid();
    const other = await folder.deploy(folder.release({ resources: files('v6', 'two'), toml }));
    assert.equal(other.phase, 'active', other.error);
    assert.equal(pid(), kept);
    assert.equal(live('mode/version.txt'), 'v6');
  });
});

describe('the live files of a server', { timeout: 60_000 }, () => {
  it('are its own: a mode that writes into one leaves the stored release as it came', async () => {
    const pack = Buffer.alloc(4096, 7);
    const bundle = folder.release({
      resources: modeFiles('v7', { 'mode/data.json': '{"runs":0}', 'cars/dlc.rpf': pack }),
    });
    assert.equal((await folder.deploy(bundle)).phase, 'active');
    const stored = (file) =>
      path.join(folder.instance().releaseDir(bundle.releaseId), 'resources', ...file.split('/'));
    fs.writeFileSync(folder.live('mode/data.json'), '{"runs":1}');
    assert.equal(fs.readFileSync(stored('mode/data.json'), 'utf8'), '{"runs":0}');
    // a pack is big and nobody writes into it: one copy on the disk
    assert.equal(
      fs.statSync(folder.live('cars/dlc.rpf')).ino,
      fs.statSync(stored('cars/dlc.rpf')).ino,
    );
    await folder.stop();
    folder.start();
    const ended = ['running', 'failed', 'backoff'];
    await until(() => ended.includes(folder.instance()?.state), 'the host to start the server');
    assert.equal(folder.instance().state, 'running', folder.instance().lastError);
  });
});
