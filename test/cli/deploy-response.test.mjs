import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import test, { after } from 'node:test';
import { upload } from '../../src/cli/deploy-transfer.mjs';
import { createMemoryOutput } from '../../src/cli/output.mjs';
import {
  deployRelease,
  deployTarget,
  knownHost,
  rememberHost,
  requestDeploy,
  uploadAsset,
  uploadRelease,
  waitDeploy,
} from '../../src/deploy/client.mjs';
import { newBoxKeys, openFile, sealedSize } from '../../src/shared/box.mjs';
import { cleanupTempDirs, tempDir } from './helpers.mjs';

after(cleanupTempDirs);
const token = `varion_dev_${'a'.repeat(64)}`;
const bytes = Buffer.from('bundle fixture');
const sha256 = crypto.createHash('sha256').update(bytes).digest('hex');
const release = { releaseId: '20261029-120000-0123abcd', project: 'demo', env: 'test', sha256 };
const machine = newBoxKeys();

// A cabinet that answers what `answer` says and keeps what it was sent.
async function cabinet(t, answer) {
  const seen = [];
  const server = http.createServer((req, res) => {
    const chunks = [];
    req.on('error', () => {});
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => {
      const entry = {
        method: req.method,
        url: req.url,
        headers: req.headers,
        body: Buffer.concat(chunks),
      };
      seen.push(entry);
      const reply = answer(entry);
      res.statusCode = reply?.http || 200;
      res.end(JSON.stringify(reply?.http ? reply.body : reply));
    });
    res.setHeader('Content-Type', 'application/json');
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(
    () =>
      new Promise((resolve) => {
        server.close(resolve);
        server.closeAllConnections();
      }),
  );
  return {
    seen,
    options: {
      cabinetUrl: `http://127.0.0.1:${server.address().port}`,
      serverId: 'srv-1',
      token,
      allowInsecureHttp: true,
    },
  };
}

function bundle() {
  const bundlePath = path.join(tempDir(), 'bundle.zip');
  fs.writeFileSync(bundlePath, bytes);
  return bundlePath;
}

// Sends the bundle as varion deploy does; `put` and `ended` answer its upload and its status.
async function deployFromCli(t, { put, ended, env = release.env }) {
  const { privateKey } = crypto.generateKeyPairSync('ed25519');
  const previous = {
    VARION_CONFIG_DIR: process.env.VARION_CONFIG_DIR,
    VARION_DEPLOY_KEY: process.env.VARION_DEPLOY_KEY,
  };
  t.after(() => {
    for (const [name, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  });
  process.env.VARION_CONFIG_DIR = tempDir();
  process.env.VARION_DEPLOY_KEY = privateKey.export({ type: 'pkcs8', format: 'pem' });
  const { options } = await cabinet(t, ({ url, method }) => {
    if (url.endsWith('/deploy-target'))
      return { online: true, hostId: 'host-1', boxKey: machine.publicKey };
    if (url.endsWith('/deploys')) return { deployId: 'deploy-1', status: 'queued' };
    return method === 'PUT' ? put() : ended();
  });
  return (output) =>
    upload({
      project: { config: { project: { name: release.project } } },
      env,
      bundle: { ...release, env, zip: bundle() },
      target: options,
      output,
    });
}

test('CLI only marks a bundle uploaded once the host accepts it', async (t) => {
  let accept = false;
  const send = await deployFromCli(t, {
    put: () =>
      accept
        ? { releaseId: release.releaseId, relayed: 1 }
        : { http: 409, body: { code: 'refused', error: 'Host refused the bundle' } },
    ended: () => ({ status: 'active' }),
  });
  const failed = createMemoryOutput();
  await assert.rejects(send(failed), (error) => error.code === 'refused');
  assert.equal(
    failed.events().some((event) => event.uploaded),
    false,
  );

  accept = true;
  const sent = createMemoryOutput();
  assert.equal(await send(sent), 0);
  const events = sent.events().filter((event) => event.uploaded);
  assert.deepEqual(
    events.map((event) => event.type),
    ['upload'],
  );
  assert.equal(events[0].releaseId, release.releaseId);
});

test('a request the host has refused ends with the reason of the host', async (t) => {
  let upload;
  const send = await deployFromCli(t, {
    put: () => upload,
    ended: () => ({ status: 'failed', error: 'press Allow in the cabinet' }),
  });
  for (const answer of [
    { http: 409, body: { code: 'no_request', error: 'Send a request first' } },
    // the bundle came before the refusal, and nobody was to take it
    { http: 504, body: { code: 'host_did_not_take', error: 'Is the host running?' } },
  ]) {
    upload = answer;
    const output = createMemoryOutput();
    assert.equal(await send(output), 1);
    const last = output.events().at(-1);
    assert.deepEqual(
      [last.type, last.phase, last.error],
      ['deployed', 'failed', 'press Allow in the cabinet'],
    );
    assert.equal(
      output.events().some((event) => event.uploaded),
      false,
    );
  }
});

test('the deploy says what it did to the players, as far as the cabinet tells', async (t) => {
  let ended;
  const send = await deployFromCli(t, {
    put: () => ({ releaseId: release.releaseId, relayed: 1 }),
    ended: () => ended,
  });
  const said = async (status) => {
    ended = status;
    const output = createMemoryOutput();
    await send(output);
    return output.lines.join('\n');
  };
  assert.match(await said({ status: 'active', mode: 'none' }), /nothing was restarted/);
  assert.match(await said({ status: 'active', mode: 'hot' }), /the players stayed on it/);
  assert.match(
    await said({ status: 'active', mode: 'full' }),
    /any players on it were disconnected/,
  );
  for (const status of [
    { status: 'active' },
    { status: 'active', mode: '' },
    { status: 'rolled-back', mode: 'full', error: 'did not start' },
  ])
    assert.doesNotMatch(await said(status), /restarted|players/);
});

test('a deploy ends with the way in: the link of the main server, the address of any other', async (t) => {
  const lastWords = async (env, status) => {
    const send = await deployFromCli(t, {
      env,
      put: () => ({ releaseId: release.releaseId, relayed: 1 }),
      ended: () => ({ status: 'active', ...status }),
    });
    const output = createMemoryOutput({ json: false });
    await send(output);
    return output.lines.at(-1);
  };
  const ready = { link: 'varion://203.0.113.5:7789', port: 7789 };
  assert.match(await lastWords('prod', ready), /srv-1: varion:\/\/203\.0\.113\.5:7789$/);
  for (const env of ['test', 'preview-shop']) {
    const said = await lastWords(env, ready);
    assert.match(said, /at 127\.0\.0\.1:7789, or over Radmin VPN/);
    assert.doesNotMatch(said, /varion:/);
  }
  assert.match(await lastWords('test', {}), /is running on srv-1$/);
});

test('where a deploy goes: the host and its key, and a key that is not one counts as none', async (t) => {
  const good = await cabinet(t, () => ({
    online: true,
    hostId: 'host-1',
    boxKey: machine.publicKey,
  }));
  assert.deepEqual(await deployTarget(good.options), {
    online: true,
    hostId: 'host-1',
    boxKey: machine.publicKey,
  });
  assert.equal(good.seen[0].url, '/api/panel/servers/srv-1/deploy-target');
  assert.equal(good.seen[0].headers['x-varion-lang'], 'en', 'the cabinet answers in this language');
  const bad = await cabinet(t, () => ({ online: 'yes', hostId: 7, boxKey: 'not a key' }));
  assert.deepEqual(await deployTarget(bad.options), { online: false, hostId: '', boxKey: '' });
  const older = await cabinet(t, () => ({ http: 404, body: { error: 'Not found' } }));
  await assert.rejects(deployTarget(older.options), (error) => error.code === 'cabinet_outdated');
});

test('the bundle goes out sealed for the machine, and only that machine opens it', async (t) => {
  const { seen, options } = await cabinet(t, () => ({ releaseId: release.releaseId, relayed: 1 }));
  const bundlePath = bundle();
  const sent = await uploadRelease({
    ...options,
    bundlePath,
    releaseId: release.releaseId,
    boxKey: machine.publicKey,
  });
  assert.deepEqual(sent, {
    releaseId: release.releaseId,
    size: bytes.length,
    sealedSize: sealedSize(bytes.length),
  });
  const [put] = seen;
  assert.deepEqual(
    [put.method, put.url, put.headers['content-type'], put.headers['content-length']],
    [
      'PUT',
      `/api/panel/servers/srv-1/releases/${release.releaseId}/stream`,
      'application/octet-stream',
      String(sealedSize(bytes.length)),
    ],
  );
  assert.equal(put.body.includes(bytes), false, 'the cabinet sees none of the bundle');
  const dir = tempDir();
  fs.writeFileSync(path.join(dir, 'sealed'), put.body);
  const opened = await openFile(
    path.join(dir, 'sealed'),
    path.join(dir, 'opened'),
    machine.privateKey,
  );
  assert.equal(opened.sha256, sha256);
  // nothing sealed is left beside the bundle
  assert.deepEqual(fs.readdirSync(path.dirname(bundlePath)), ['bundle.zip']);
});

test('a bundle is not sent without the id of its release or the key of the machine', async (t) => {
  const { seen, options } = await cabinet(t, () => ({}));
  const bundlePath = bundle();
  await assert.rejects(
    uploadRelease({ ...options, bundlePath, releaseId: 'nope', boxKey: machine.publicKey }),
    (error) => error.code === 'bad_request',
  );
  await assert.rejects(
    uploadRelease({ ...options, bundlePath, releaseId: release.releaseId, boxKey: 'x' }),
    (error) => error.code === 'no_box_key',
  );
  await assert.rejects(
    uploadRelease({
      ...options,
      bundlePath: path.join(tempDir(), 'missing.zip'),
      releaseId: release.releaseId,
      boxKey: machine.publicKey,
    }),
    (error) => error.code === 'no_bundle',
  );
  assert.equal(seen.length, 0);
});

test('a refusal of the cabinet is the error of the upload, and the sealed copy is removed', async (t) => {
  const { options } = await cabinet(t, () => ({
    http: 504,
    body: { error: 'Хост сервера не забрал выпуск.', code: 'host_did_not_take' },
  }));
  const bundlePath = bundle();
  await assert.rejects(
    uploadRelease({
      ...options,
      bundlePath,
      releaseId: release.releaseId,
      boxKey: machine.publicKey,
    }),
    (error) => error.code === 'host_did_not_take' && error.status === 504,
  );
  assert.deepEqual(fs.readdirSync(path.dirname(bundlePath)), ['bundle.zip']);
});

test('a deploy response must contain a string status', async (t) => {
  const { options } = await cabinet(t, () => ({ deployId: 'deploy-1', status: 42 }));
  const { privateKey } = crypto.generateKeyPairSync('ed25519');
  await assert.rejects(
    requestDeploy({ ...options, ...release, privateKey }),
    (error) => error.code === 'bad_answer',
  );
});

test('the request names the size of the sealed bundle that follows it', async (t) => {
  const { seen, options } = await cabinet(t, () => ({ deployId: 'deploy-1', status: 'queued' }));
  const { privateKey } = crypto.generateKeyPairSync('ed25519');
  await requestDeploy({ ...options, ...release, privateKey, relaySize: 4321 });
  await requestDeploy({ ...options, ...release, action: 'rollback', privateKey });
  const [withBundle, without] = seen.map((entry) => JSON.parse(entry.body.toString('utf8')));
  assert.deepEqual(withBundle.relay, { size: 4321 });
  assert.equal('relay' in without, false);
  assert.deepEqual(Object.keys(withBundle.request).sort(), [
    'action',
    'env',
    'issuedAt',
    'nonce',
    'project',
    'releaseId',
    'serverId',
    'sha256',
  ]);
});

test('an upload progress callback error rejects the operation', { timeout: 2000 }, async (t) => {
  const { options } = await cabinet(t, () => ({ releaseId: release.releaseId, relayed: 1 }));
  const error = new Error('progress callback failed');
  await assert.rejects(
    uploadRelease({
      ...options,
      bundlePath: bundle(),
      releaseId: release.releaseId,
      boxKey: machine.publicKey,
      onProgress: () => {
        throw error;
      },
    }),
    (actual) => actual === error,
  );
});

test('the key of a machine is remembered, and another key later stops the deploy until a person says so', async (t) => {
  const configDir = fs.mkdtempSync(path.join(os.tmpdir(), 'varion-known-hosts-'));
  const before = process.env.VARION_CONFIG_DIR;
  process.env.VARION_CONFIG_DIR = configDir;
  t.after(() => {
    if (before === undefined) delete process.env.VARION_CONFIG_DIR;
    else process.env.VARION_CONFIG_DIR = before;
    fs.rmSync(configDir, { recursive: true, force: true });
  });
  const other = newBoxKeys();
  let key = machine.publicKey;
  const { seen, options } = await cabinet(t, (entry) => {
    if (entry.url.endsWith('/deploy-target'))
      return { online: true, hostId: 'host-1', boxKey: key };
    if (entry.url.endsWith('/deploys'))
      return { http: 202, body: { deployId: 'deploy-1', status: 'queued' } };
    return { releaseId: release.releaseId, relayed: 1 };
  });
  const { privateKey } = crypto.generateKeyPairSync('ed25519');
  const deploy = (extra = {}) =>
    deployRelease({
      ...options,
      bundlePath: bundle(),
      releaseId: release.releaseId,
      env: release.env,
      project: release.project,
      privateKey,
      wait: false,
      ...extra,
    });

  assert.equal(knownHost(options.cabinetUrl, 'srv-1'), null);
  const first = await deploy();
  assert.equal(first.deployId, 'deploy-1');
  assert.equal(knownHost(options.cabinetUrl, 'srv-1').boxKey, machine.publicKey);
  // the request goes before the bundle, and names its sealed size
  assert.deepEqual(
    seen.map((entry) => entry.method),
    ['GET', 'POST', 'PUT'],
  );
  assert.deepEqual(JSON.parse(seen[1].body.toString('utf8')).relay, {
    size: sealedSize(bytes.length),
  });

  key = other.publicKey;
  const sentBefore = seen.length;
  await assert.rejects(deploy(), (error) => error.code === 'host_key_changed');
  assert.equal(
    seen.length,
    sentBefore + 1,
    'nothing is sent to a machine that is not the known one',
  );
  assert.equal(knownHost(options.cabinetUrl, 'srv-1').boxKey, machine.publicKey);
  await deploy({ trustNewHost: true });
  assert.equal(knownHost(options.cabinetUrl, 'srv-1').boxKey, other.publicKey);

  // one server's machine says nothing of another's
  rememberHost(options.cabinetUrl, 'srv-2', { boxKey: machine.publicKey, hostId: 'h2' });
  assert.equal(knownHost(options.cabinetUrl, 'srv-1').boxKey, other.publicKey);
  assert.equal(knownHost('http://127.0.0.1:1', 'srv-1'), null);
});

test('the wait for a deploy does not end while a pack is on its way, only once all stands still', async (t) => {
  const timeoutMs = 900;
  let arrived = false;
  // reads the pack at one speed on every system, as over a thin uplink: longer than the limit in
  // all, while what the system holds in its buffers takes less than the limit
  const bytesPerMs = 16_000;
  const size = 40 << 20;
  const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');
    if (req.method !== 'PUT') {
      const status = arrived ? 'active' : 'downloading';
      res.end(JSON.stringify({ deployId: 'deploy-1', status }));
      return;
    }
    const begun = Date.now();
    let read = 0;
    req.on('data', (chunk) => {
      read += chunk.length;
      const early = begun + read / bytesPerMs - Date.now();
      if (early <= 0) return;
      req.pause();
      setTimeout(() => req.resume(), early);
    });
    req.on('end', () => {
      arrived = true;
      res.end('{}');
    });
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => {
    server.close();
    server.closeAllConnections();
  });
  const target = {
    cabinetUrl: `http://127.0.0.1:${server.address().port}`,
    serverId: 'srv-1',
    token,
  };
  const file = path.join(tempDir(), 'pack.rpf');
  fs.writeFileSync(file, Buffer.alloc(size));
  const wait = (serverId) =>
    waitDeploy({ ...target, serverId, deployId: 'deploy-1', timeoutMs, intervalMs: 50 });

  const started = Date.now();
  let sent = 0;
  const sending = uploadAsset({
    ...target,
    releaseId: release.releaseId,
    sha256,
    file,
    boxKey: machine.publicKey,
    onProgress: (progress) => (sent = progress.sent),
  });
  // a pack to one server says nothing of another
  await assert.rejects(wait('srv-2'), (error) => error.code === 'timeout');
  assert.equal(arrived, false);
  const final = await wait('srv-1');
  assert.equal(final.status, 'active');
  assert.ok(Date.now() - started > timeoutMs * 2, 'the pack took longer than the limit');
  await sending;
  assert.equal(sent, sealedSize(size), 'the caller sees the progress too');

  arrived = false;
  await assert.rejects(wait('srv-1'), (error) => error.code === 'timeout');
});
