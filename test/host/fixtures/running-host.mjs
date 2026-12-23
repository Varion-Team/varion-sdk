import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Host } from '../../../src/host/host.mjs';
import { trustKey } from '../../../src/host/keys.mjs';
import { createLogger } from '../../../src/host/log.mjs';
import { engineManifestName, enginePackageName } from '../../../src/shared/engine.mjs';
import { sleep } from '../../../src/shared/fs.mjs';
import { startFakeCabinet } from './fake-cabinet.mjs';
import {
  buildBundle,
  buildEnginePackage,
  generateKeyPair,
  removeDir,
  serverToml,
  tempDir,
} from './fixtures.mjs';

const FAKE_SERVER = fileURLToPath(new URL('./fake-server.mjs', import.meta.url));
const TOKEN = 'varion_srv_test_only_token';
const PROJECT = 'demo';

/** Resolves once `check()` is true; throws what it waited for otherwise. */
export async function until(check, what, timeoutMs = 20_000) {
  const deadline = Date.now() + timeoutMs;
  while (!check()) {
    if (Date.now() > deadline) throw new Error(`waited ${timeoutMs} ms for: ${what}`);
    await sleep(50);
  }
}

/** Files of a game mode and one more resource; `version` tells releases apart. */
export const modeFiles = (version, extra = {}) => ({
  'mode/resource.toml': 'type = "js"\nmain = "server/main.js"\n',
  'mode/server/main.js': `// ${version}\n`,
  'mode/version.txt': version,
  'chat/version.txt': 'chat-1',
  ...extra,
});

/**
 * A cabinet and a host folder; `start()` runs a host in it, with fixtures/fake-server.mjs as the
 * game server. `ports` is the first of a few ports only this test uses.
 */
export async function hostFolder({ ports, options = {} }) {
  const work = tempDir('varion-host-folder-');
  const root = path.join(work, 'root');
  const releaseKeys = generateKeyPair();
  const developer = generateKeyPair();
  const records = [];
  const cabinet = await startFakeCabinet({
    token: TOKEN,
    developer,
    serverId: 'srv-1',
    pollAfterMs: 100,
  });
  const engine = buildEnginePackage({ version: '1.0.75', releaseKeys });
  const cdn = '/Varion-Server/rc/1.0.75';
  cabinet.serve(`${cdn}/${engineManifestName()}`, engine.manifestBytes);
  cabinet.serve(`${cdn}/${engineManifestName()}.sig`, Buffer.from(engine.signature));
  cabinet.serve(`${cdn}/${enginePackageName('1.0.75')}`, engine.zip);
  fs.mkdirSync(path.join(root, 'trust'), { recursive: true });
  trustKey(path.join(root, 'trust', 'deploy-keys.json'), developer.publicKeyBase64, 'developer');

  const toml = (fields = {}) =>
    serverToml({
      port: ports,
      httpPort: ports + 1,
      resources: ['chat', 'mode'],
      gamemode: 'mode',
      ...fields,
    });
  const create = (more = {}) => {
    const log = createLogger({ quiet: true });
    log.listen((record) => records.push(record));
    return new Host({
      root,
      cabinetUrl: cabinet.url,
      token: TOKEN,
      serverIds: ['srv-1'],
      previewPorts: [ports + 2, ports + 9],
      engineCdn: cabinet.url,
      releaseKey: releaseKeys.publicKeyPem,
      launcher: (exe, args) => ({ command: process.execPath, args: [FAKE_SERVER, ...args] }),
      log,
      pollIntervalMs: 100,
      pollWaitS: 1,
      readyTimeoutMs: 20_000,
      settleMs: 100,
      stopTimeoutMs: 5000,
      consoleTimeoutMs: 10_000,
      backoffInitialMs: 200,
      statusIntervalMs: 300,
      housekeepingIntervalMs: 3_600_000,
      ...options,
      ...more,
    });
  };
  const folder = {
    root,
    cabinet,
    records,
    toml,
    create,
    host: null,
    /** Runs a host in the folder; `folder.running` settles when it ends. */
    start(more) {
      folder.host = create(more);
      folder.running = folder.host.run();
      folder.running.catch(() => {});
      return folder.host;
    },
    async stop() {
      folder.host.requestStop();
      await folder.running;
    },
    release(fields = {}) {
      const bundle = buildBundle({
        project: PROJECT,
        env: 'test',
        resources: modeFiles('v1'),
        toml: toml(),
        ...fields,
      });
      cabinet.addRelease(bundle.releaseId, bundle.zip);
      return bundle;
    },
    /** Asks for a deploy of the bundle; returns the deploy id. */
    send: (bundle, fields = {}) =>
      cabinet.deploy({
        action: 'activate',
        env: bundle.manifest.env,
        project: PROJECT,
        releaseId: bundle.releaseId,
        serverId: 'srv-1',
        sha256: bundle.sha256,
        ...fields,
      }),
    deploy: (bundle, fields) => cabinet.waitFinal(folder.send(bundle, fields), 60_000),
    instance: (env = 'test') => folder.host.instances.get(`${PROJECT}-${env}`),
    live: (file, env = 'test') =>
      path.join(root, 'instances', `${PROJECT}-${env}`, 'resources', ...file.split('/')),
    async close() {
      if (folder.host) {
        folder.host.requestStop();
        await folder.running.catch(() => {});
      }
      await cabinet.close();
      removeDir(work);
    },
  };
  return folder;
}
