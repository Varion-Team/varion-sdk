import fs from 'node:fs';
import path from 'node:path';
import { t } from '../i18n/index.mjs';
import { errorMessage } from '../shared/errors.mjs';
import {
  ensureDir,
  linkOrCopy,
  randomTag,
  readJson,
  readText,
  renameWithRetry,
  tryReadJson,
  tryRemoveTree,
  utcStamp,
  writeFileAtomic,
  writeJsonAtomic,
} from '../shared/fs.mjs';
import { askServerToStop, commandLineOf } from '../shared/process.mjs';
import { readEnvFile } from './env.mjs';
import { HostError } from './errors.mjs';
import { instanceLayout, SERVER_LOG } from './paths.mjs';
import { reapPids, serverEnvironment, ServerProcess } from './process.mjs';
import { readReleaseDir, RELEASE_MARKER, verifyReleaseDir } from './release.mjs';
import { restrictToOwner, writeSecret } from './secrets.mjs';
import { effectiveServerToml, readResourceSettings, readServerSettings } from './servertoml.mjs';

const STACK_LIMIT = 30;
const SERVER_LOGS_KEPT = 20;
const COPY_NEW = fs.constants.COPYFILE_EXCL | fs.constants.COPYFILE_FICLONE;

const seconds = (ms) => Math.round(ms / 1000);

function rotateServerLogs(dir, keep) {
  try {
    const logs = fs
      .readdirSync(dir)
      .filter((name) => SERVER_LOG.test(name))
      .sort();
    for (const name of logs.slice(0, Math.max(0, logs.length - keep + 1)))
      fs.rmSync(path.join(dir, name), { force: true });
  } catch {
    // old logs that stay do no harm
  }
}

// Packs are big and nothing writes into them: they are linked. Any other file is copied, or a
// mode that writes into one it came with would change the stored release along with it.
async function placeTree(source, target) {
  ensureDir(target);
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const from = path.join(source, entry.name);
    const to = path.join(target, entry.name);
    if (entry.isDirectory()) await placeTree(from, to);
    else if (!entry.isFile()) {
      throw new HostError(t('{path}: not a file or a folder (a link?)', { path: from }));
    } else if (/\.rpf$/i.test(entry.name)) linkOrCopy(from, to);
    else await fs.promises.copyFile(from, to, COPY_NEW);
  }
}

export class Instance {
  constructor(host, name, meta) {
    this.host = host;
    this.log = host.log;
    this.name = name;
    this.paths = instanceLayout(host.root, name);
    this.meta = meta;
    this.proc = null;
    this.state = 'stopped';
    this.wantRunning = false;
    // the live resources are not those of the current release: they go in before the next start
    this.installPending = false;
    this.restarts = 0;
    this.backoffMs = 0;
    this.restartTimer = null;
    this.nextStartAt = 0;
    this.startedAt = 0;
    this.lastExit = null;
    this.lastError = '';
    // the variables of the .env the server was started with, to notice a change
    this.startedWith = '';
    this.queue = Promise.resolve();
  }

  static load(host, name) {
    const paths = instanceLayout(host.root, name);
    const meta = readJson(paths.meta, null);
    if (!meta || meta.format !== 1 || meta.name !== name) return null;
    if (!Array.isArray(meta.stack)) meta.stack = [];
    return new Instance(host, name, meta);
  }

  static create(host, { name, project, env, serverId, preview, ports }) {
    const paths = instanceLayout(host.root, name);
    const template =
      preview && !fs.existsSync(paths.env) && readEnvFile(host.layout.previewEnv, host.root);
    const createdByHost = !fs.existsSync(paths.dir);
    ensureDir(paths.releases);
    ensureDir(paths.logs);
    const meta = {
      format: 1,
      name,
      project,
      env,
      serverId,
      preview: !!preview,
      createdByHost,
      createdAt: new Date(host.now()).toISOString(),
      lastDeployAt: null,
      ports: ports || null,
      stack: [],
    };
    if (template) {
      // never into a file that another user of the computer has put there meanwhile
      fs.writeFileSync(paths.env, '', { mode: 0o600, flag: 'wx' });
      restrictToOwner(paths.env);
      fs.writeFileSync(paths.env, template.text);
      meta.envFromTemplate = true;
    }
    writeJsonAtomic(paths.meta, meta);
    return new Instance(host, name, meta);
  }

  saveMeta() {
    writeJsonAtomic(this.paths.meta, this.meta);
  }

  exclusive(work) {
    const run = this.queue.then(work, work);
    this.queue = run.then(
      () => {},
      () => {},
    );
    return run;
  }

  get currentId() {
    return readText(this.paths.current).trim();
  }

  writeCurrent(releaseId) {
    if (releaseId) writeFileAtomic(this.paths.current, `${releaseId}\n`);
    else fs.rmSync(this.paths.current, { force: true });
  }

  releaseDir(releaseId) {
    return path.join(this.paths.releases, releaseId);
  }

  readRelease(releaseId) {
    return readReleaseDir(this.releaseDir(releaseId), {
      project: this.meta.project,
      env: this.meta.env,
      releaseId,
    });
  }

  // The resource.toml of a resource, in the current release unless another is named.
  resourceToml(name, releaseId = null) {
    try {
      const dir = path.join(this.releaseDir(releaseId ?? this.currentId), 'resources', name);
      return fs.readFileSync(path.join(dir, 'resource.toml'), 'utf8');
    } catch {
      return '';
    }
  }

  resourceSettings(name, releaseId = null) {
    return readResourceSettings(this.resourceToml(name, releaseId));
  }

  releaseMarker(releaseId) {
    return tryReadJson(path.join(this.releaseDir(releaseId), RELEASE_MARKER), null);
  }

  // The prod server is the one players come to. It tells the platform it runs under the token
  // the host was given when its owner connected it, so nothing about the list is written into
  // varion.toml by hand; whether players see it there is the cabinet's switch and the review.
  listing() {
    if (this.meta.preview || this.meta.env !== 'prod') return null;
    const cabinet = this.host.cabinet;
    if (!cabinet?.token || typeof cabinet.endpoint !== 'function') return null;
    return { url: String(cabinet.endpoint('/api')).replace(/\/+$/, ''), token: cabinet.token };
  }

  overrides() {
    const keys = [['resourcesDir', 'resources']];
    // ports the host gave this instance: a preview always has them, a test server once its own
    // would have run into another instance of this host
    if (this.meta.ports) {
      keys.push(['port', this.meta.ports.port], ['httpPort', this.meta.ports.httpPort]);
    }
    if (this.meta.preview) keys.push(['announce', false]);
    const listing = this.listing();
    if (listing) keys.push(['announce', true], ['masterListUrl', listing.url]);
    return keys;
  }

  // the server reads its token from this file; it never goes into server.toml or a log
  async writeListingToken() {
    const listing = this.listing();
    if (!listing) return;
    const file = path.join(this.paths.dir, 'data', 'masterlist-token.txt');
    if (!(await writeSecret(file, listing.token)))
      this.log.warn(t('could not limit who may read {file}: check its permissions', { file }));
  }

  effectiveToml(releaseId) {
    return effectiveServerToml(
      fs.readFileSync(path.join(this.releaseDir(releaseId), 'server.toml'), 'utf8'),
      this.overrides(),
    );
  }

  // The variables of this server alone; the server gets them over those of the host.
  ownVariables() {
    const file = this.paths.env;
    const env = readEnvFile(file, this.host.root);
    if (env && !env.restricted)
      this.log.warn(t('could not limit who may read {file}: check its permissions', { file }));
    return env?.values ?? {};
  }

  settings() {
    const text = readText(this.paths.serverToml, '');
    return text ? readServerSettings(text) : null;
  }

  ports() {
    const settings = this.settings();
    if (settings && settings.port && settings.httpPort)
      return { port: settings.port, httpPort: settings.httpPort };
    return this.meta.ports || null;
  }

  isRunning() {
    return !!this.proc && !this.proc.exited && this.state === 'running';
  }

  // Why the running server lets nobody in, or ''.
  modeError() {
    return this.isRunning() ? this.proc.modeError() : '';
  }

  get lastDeployAt() {
    return this.meta.lastDeployAt || this.meta.createdAt;
  }

  expiresAt() {
    if (!this.meta.preview) return null;
    const last = Date.parse(this.lastDeployAt);
    return new Date(last + this.host.options.previewTtlMs).toISOString();
  }

  summary() {
    const ports = this.ports();
    return {
      name: this.name,
      project: this.meta.project,
      env: this.meta.env,
      serverId: this.meta.serverId,
      preview: this.meta.preview,
      releaseId: this.currentId || null,
      // the cabinet reads status, varion host status reads state
      status: this.state,
      state: this.state,
      pid: this.proc && !this.proc.exited ? this.proc.pid : null,
      childPids: this.proc && !this.proc.exited ? this.proc.childPids : [],
      port: ports?.port ?? null,
      httpPort: ports?.httpPort ?? null,
      restarts: this.restarts,
      startedAt: this.startedAt ? new Date(this.startedAt).toISOString() : null,
      lastDeployAt: this.meta.lastDeployAt,
      expiresAt: this.expiresAt(),
      lastError: this.lastError || this.modeError() || null,
    };
  }

  // ---- what the server runs ----

  // real folders and files: the engine refuses resource files that resolve elsewhere
  async placeResources(releaseId, target, resource = '') {
    const source = path.join(this.releaseDir(releaseId), 'resources', resource);
    if (fs.existsSync(source)) await placeTree(source, target);
    else ensureDir(target);
  }

  tmp(name) {
    ensureDir(this.paths.tmp);
    return path.join(this.paths.tmp, name);
  }

  cleanupTmp() {
    if (!fs.existsSync(this.paths.tmp)) return;
    for (const name of fs.readdirSync(this.paths.tmp)) {
      tryRemoveTree(path.join(this.paths.tmp, name));
    }
    try {
      fs.rmdirSync(this.paths.tmp);
    } catch {
      // not empty: something in it is still in use
    }
  }

  async installStopped(releaseId) {
    this.installPending = true;
    const tag = `${utcStamp()}-${randomTag()}`;
    const staged = this.tmp(`resources-${tag}`);
    await this.placeResources(releaseId, staged);
    const toml = this.effectiveToml(releaseId);
    if (fs.existsSync(this.paths.resources))
      await renameWithRetry(this.paths.resources, this.tmp(`old-resources-${tag}`));
    await renameWithRetry(staged, this.paths.resources);
    writeFileAtomic(this.paths.serverToml, toml);
    this.writeCurrent(releaseId);
    this.installPending = false;
  }

  // ---- the process ----

  // With `modeMustRun` a server whose game mode failed counts as one that did not start. A
  // release that already worked here is not held to that: its server stays up.
  async startServer(engine, reason, { modeMustRun = !this.hasWorked(this.currentId) } = {}) {
    const own = this.ownVariables();
    await this.writeListingToken();
    ensureDir(this.paths.logs);
    rotateServerLogs(this.paths.logs, SERVER_LOGS_KEPT);
    const logFile = path.join(this.paths.logs, `server-${utcStamp()}-${randomTag()}.log`);
    const { command, args } = this.host.launcher(engine.exe, ['--config', this.paths.serverToml], {
      instance: this,
    });
    const proc = new ServerProcess({
      command,
      args,
      cwd: this.paths.dir,
      env: serverEnvironment(process.env, own),
      logFile,
      gamemode: this.settings()?.gamemode,
      own,
    });
    this.proc = proc;
    this.startedWith = JSON.stringify(own);
    this.state = 'starting';
    this.wantRunning = true;
    proc.on('exit', (info) => this.onExit(proc, info));
    try {
      await proc.start({
        readyTimeoutMs: this.host.options.readyTimeoutMs,
        settleMs: this.host.options.settleMs,
      });
      if (modeMustRun && proc.modeError()) throw new HostError(proc.modeError(), 'mode-down');
    } catch (error) {
      await proc.stop({ graceful: false, timeoutMs: 5000 }).catch(() => {});
      if (this.proc === proc) this.proc = null;
      this.state = 'stopped';
      this.lastError = errorMessage(error);
      throw error;
    }
    this.state = 'running';
    this.startedAt = Date.now();
    this.lastError = '';
    try {
      writeJsonAtomic(this.paths.pidFile, {
        pid: proc.pid,
        exe: engine.exe,
        config: this.paths.serverToml,
        log: logFile,
        startedAt: new Date().toISOString(),
      });
    } catch {
      // the server runs all the same; the file only finds it again after a crash of the host
    }
    proc.collectChildren().catch(() => {});
    const ports = this.ports();
    this.log.info(
      t(
        '{name}: server started ({reason}): pid {pid}, ports {port}/{httpPort}, release {releaseId}',
        {
          name: this.name,
          reason,
          pid: proc.pid,
          port: ports?.port,
          httpPort: ports?.httpPort,
          releaseId: this.currentId,
        },
      ),
      {
        instance: this.name,
        pid: proc.pid,
        port: ports?.port,
        httpPort: ports?.httpPort,
        releaseId: this.currentId,
        log: logFile,
      },
      'server-started',
    );
    const error = this.modeError();
    if (error) {
      this.log.warn(
        t('{name}: the server runs, but lets no player in: {error}', { name: this.name, error }),
        { instance: this.name },
        'mode-down',
      );
    }
  }

  forgetPid() {
    try {
      fs.rmSync(this.paths.pidFile, { force: true });
    } catch {
      // held by another program: killLeftover() looks at what runs under the pid anyway
    }
  }

  onExit(proc, info) {
    if (this.proc !== proc) return;
    const wasRunning = this.state === 'running';
    this.proc = null;
    this.lastExit = info;
    this.forgetPid();
    if (proc.stopping || !wasRunning) {
      if (this.state !== 'starting') this.state = 'stopped';
      return;
    }
    // its js host may still hold the ports: recover() waits for it before the next start
    this.orphans = [...proc.childPids];
    this.orphanMarker = proc.childMarker;
    this.restarts++;
    if (Date.now() - this.startedAt >= this.host.options.stableAfterMs) this.backoffMs = 0;
    this.backoffMs = Math.min(
      this.backoffMs ? this.backoffMs * 2 : this.host.options.backoffInitialMs,
      this.host.options.backoffMaxMs,
    );
    this.lastError = t('the server crashed with code {code}', {
      code: info.code ?? info.signal ?? info.error,
    });
    this.log.warn(
      t('{name}: {error}; restarting in {seconds} s', {
        name: this.name,
        error: this.lastError,
        seconds: seconds(this.backoffMs),
      }),
      {
        instance: this.name,
        code: info.code,
        signal: info.signal,
        restarts: this.restarts,
        backoffMs: this.backoffMs,
      },
      'server-crashed',
    );
    this.scheduleRecover(this.backoffMs);
  }

  scheduleRecover(ms) {
    clearTimeout(this.restartTimer);
    this.state = 'backoff';
    this.nextStartAt = Date.now() + ms;
    this.restartTimer = setTimeout(() => {
      this.restartTimer = null;
      this.exclusive(() => this.recover()).catch(() => {});
    }, ms);
  }

  async recover() {
    if (!this.wantRunning || this.proc || this.host.stopping) return;
    const releaseId = this.currentId;
    if (!releaseId) return;
    if (this.orphans?.length) {
      await reapPids(this.orphans, 8000, { mustInclude: this.orphanMarker });
      this.orphans = [];
    }
    try {
      const release = this.readRelease(releaseId);
      const engine = await this.host.engines.ensure(release.engine, { recheck: false });
      if (this.installPending) await this.installStopped(releaseId);
      await this.startServer(
        engine,
        this.restarts
          ? t('restart after crash #{count}', { count: this.restarts })
          : t('another attempt'),
      );
      this.rememberCurrent();
    } catch (error) {
      this.lastError = errorMessage(error);
      this.backoffMs = Math.min(
        this.backoffMs ? this.backoffMs * 2 : this.host.options.backoffInitialMs,
        this.host.options.backoffMaxMs,
      );
      this.logStartFailure();
      this.scheduleRecover(this.backoffMs);
    } finally {
      this.cleanupTmp();
    }
  }

  logStartFailure() {
    this.log.error(
      t('{name}: the server did not start ({error}); next attempt in {seconds} s', {
        name: this.name,
        error: this.lastError,
        seconds: seconds(this.backoffMs),
      }),
      { instance: this.name },
      'server-start-failed',
    );
  }

  async stopServer(reason, { graceful = true } = {}) {
    clearTimeout(this.restartTimer);
    this.restartTimer = null;
    const proc = this.proc;
    if (!proc) {
      if (this.state !== 'failed') this.state = 'stopped';
      return;
    }
    this.state = 'stopping';
    const loaded = this.settings()?.loaded || [];
    const pid = proc.pid;
    const result = await proc.stop({
      graceful,
      resources: loaded,
      depsOf: (name) => this.resourceSettings(name).deps,
      timeoutMs: this.host.options.stopTimeoutMs,
    });
    if (this.proc === proc) this.proc = null;
    this.state = 'stopped';
    this.forgetPid();
    this.log.info(
      t('{name}: server stopped ({reason}): pid {pid}', { name: this.name, reason, pid }),
      { instance: this.name, pid, code: result?.code ?? null },
      'server-stopped',
    );
  }

  async killLeftover() {
    const record = tryReadJson(this.paths.pidFile, null);
    if (!record?.pid) return;
    const line = await commandLineOf(record.pid);
    const config = this.paths.serverToml;
    const ours =
      line &&
      (process.platform === 'win32'
        ? line.toLowerCase().includes(config.toLowerCase())
        : line.includes(config));
    if (ours) {
      this.log.warn(
        t('{name}: a server from the previous host run is still running (pid {pid}); stopping it', {
          name: this.name,
          pid: record.pid,
        }),
        { instance: this.name, pid: record.pid },
        'leftover',
      );
      // its players are saved in resourceStop, as when the host stops it
      const wait = askServerToStop(record.pid) ? this.host.options.stopTimeoutMs : 0;
      await reapPids([record.pid], wait, { mustInclude: config });
    }
    this.forgetPid();
  }

  async boot() {
    const releaseId = this.currentId;
    if (!releaseId) {
      this.state = 'empty';
      return;
    }
    await this.killLeftover();
    this.cleanupTmp();
    let engine;
    try {
      const release = this.readRelease(releaseId);
      await verifyReleaseDir(this.releaseDir(releaseId), release);
      engine = await this.host.engines.ensure(release.engine, { recheck: true });
    } catch (error) {
      this.state = 'failed';
      this.lastError = errorMessage(error);
      this.log.error(
        t(
          '{name}: release {releaseId} failed its check at host start ({error}); the server stays stopped until the next deploy',
          { name: this.name, releaseId, error: this.lastError },
        ),
        { instance: this.name },
        'boot-failed',
      );
      return;
    }
    try {
      await this.installStopped(releaseId);
      await this.startServer(engine, t('host start'));
      this.rememberCurrent();
    } catch (error) {
      this.lastError = errorMessage(error);
      this.backoffMs = this.host.options.backoffInitialMs;
      this.logStartFailure();
      this.wantRunning = true;
      this.scheduleRecover(this.backoffMs);
    } finally {
      this.cleanupTmp();
    }
  }

  // ---- history and cleanup ----

  hasWorked(releaseId) {
    return this.meta.stack.some((entry) => entry.releaseId === releaseId);
  }

  // A release that failed its deploy and came up later has worked too: a rollback finds it.
  rememberCurrent() {
    const releaseId = this.currentId;
    if (this.hasWorked(releaseId)) return;
    const sha256 = this.releaseMarker(releaseId)?.zipSha256;
    this.pushStack({ releaseId, sha256, action: 'activate', at: new Date().toISOString() });
    this.saveMeta();
  }

  pushStack(entry) {
    const top = this.meta.stack[this.meta.stack.length - 1];
    if (top && top.releaseId === entry.releaseId) this.meta.stack.pop();
    this.meta.stack.push(entry);
    if (this.meta.stack.length > STACK_LIMIT)
      this.meta.stack.splice(0, this.meta.stack.length - STACK_LIMIT);
  }

  pruneReleases(keep) {
    const keepIds = new Set([this.currentId]);
    for (let index = this.meta.stack.length - 1; index >= 0 && keepIds.size < keep; index--)
      keepIds.add(this.meta.stack[index].releaseId);
    let entries;
    try {
      entries = fs.readdirSync(this.paths.releases, { withFileTypes: true });
    } catch {
      return [];
    }
    const removed = [];
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const dir = path.join(this.paths.releases, entry.name);
      if (entry.name.startsWith('.staging-')) {
        tryRemoveTree(dir);
        continue;
      }
      if (keepIds.has(entry.name) || !fs.existsSync(path.join(dir, RELEASE_MARKER))) continue;
      if (tryRemoveTree(dir)) removed.push(entry.name);
    }
    return removed;
  }

  async shutdown(reason) {
    this.wantRunning = false;
    clearTimeout(this.restartTimer);
    this.restartTimer = null;
    await this.stopServer(reason);
  }

  async remove(reason) {
    await this.shutdown(reason);
    // a folder the owner made keeps their files: only the host's entries go
    if (this.meta.createdByHost) {
      if (!tryRemoveTree(this.paths.dir)) {
        throw new HostError(
          t('{dir}: could not remove it (a file is in use)', { dir: this.paths.dir }),
          'remove',
        );
      }
      return 'folder';
    }
    for (const target of [
      this.paths.releases,
      this.paths.resources,
      this.paths.serverToml,
      this.paths.current,
      this.paths.tmp,
      this.paths.pidFile,
    ])
      tryRemoveTree(target);
    if (this.meta.envFromTemplate) tryRemoveTree(this.paths.env);
    tryRemoveTree(this.paths.meta);
    return 'entries';
  }
}
