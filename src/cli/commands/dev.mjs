import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import readline from 'node:readline';
import { setTimeout as pause } from 'node:timers/promises';
import { t } from '../../i18n/index.mjs';
import { errorMessage } from '../../shared/errors.mjs';
import { isLoopbackHost } from '../../shared/http.mjs';
import { askServerToStop, killTree } from '../../shared/process.mjs';
import { parseArgs } from '../args.mjs';
import { createBuilder } from '../build.mjs';
import { serverSettings } from '../config.mjs';
import { ensureDatabaseRunning } from '../database.mjs';
import { startUiLive } from '../devui.mjs';
import { resolveEngine } from '../engine.mjs';
import { followGameLogs, followSlowHandlers } from '../follow.mjs';
import { CliError } from '../output.mjs';
import { gameLogsDir } from '../paths.mjs';
import {
  checkEnvName,
  connectHost,
  ensurePortsFree,
  openProject,
  populateServerFolder,
  prepareDotenv,
} from '../prepare.mjs';
import { startServer, STOP_TIMEOUT_MS, stopLeftoverServer } from '../server.mjs';
import { writeDevVehicleCatalog } from '../vehicle-catalog.mjs';
import { watchProject } from '../watch.mjs';

const OPTIONS = {
  env: 'string',
  dotenv: 'string',
  'no-build': 'boolean',
  'no-watch': 'boolean',
  play: 'boolean',
  'ui-live': 'boolean',
  verbose: 'boolean',
  yes: 'boolean',
  json: 'boolean',
  cwd: 'string',
};

// npm run passes a Ctrl+C on, so one press may arrive twice
const SAME_PRESS_MS = 1000;
// a mode that saves its players in resourceStop may hold the answer back for longer
const ANSWER_MS = 5000;

export async function run(argv, { output: root, cliDir }) {
  const { options } = parseArgs(argv, {
    command: 'dev',
    maxPositionals: 0,
    options: OPTIONS,
    aliases: { C: 'cwd' },
  });
  const output = root.child('dev');
  const project = openProject(options, output);
  const { config, paths } = project;
  const name = config.project.name;
  const envName = options.env || null;
  checkEnvName(project, envName);

  const dotenv = await prepareDotenv(project, output, { envName, dotenvFile: options.dotenv });
  if (envName) announceEnvironment(output, envName, dotenv);
  const engine = await resolveEngine(project, output);
  await ensureDatabaseRunning(project, dotenv.values, output, dotenv.baseFile);
  await stopLeftoverServer(paths.server, output);
  const settings = serverSettings(config, { envName });
  const own = envName ? config.env[envName].server : {};
  const table = 'port' in own || 'httpPort' in own ? `[env.${envName}]` : '[server]';
  warnAboutHttpPort(settings, table, output);
  await ensurePortsFree(settings, table);

  const builder = await firstBuild(project, output, { envName, skip: options.noBuild });
  let uiLive;
  let watcher;
  let followers;
  let typed;
  const undeclareUi = () => {
    if (!uiLive) return;
    try {
      builder.setResourceTransform(null, { undo: uiLive.undeclare });
    } catch {
      // The resource folder may already be gone.
    }
  };

  let result;
  try {
    if (options.uiLive || config.dev.ui === 'live') {
      uiLive = await startUiLive({
        project,
        engine,
        settings,
        output,
        cliDir,
        yes: Boolean(options.yes),
        interactive: Boolean(process.stdin.isTTY) && !output.json,
      });
      if (uiLive) builder.setResourceTransform(uiLive.declare, { undo: uiLive.undeclare });
    }
    const resources = await writeServerFolder(project, output, {
      settings,
      envValues: dotenv.values,
    });
    const server = launchServer(project, output, {
      engine,
      env: dotenv.values,
      brief: !options.verbose,
    });
    result = await runDevSession(server, output, {
      undeclareUi,
      resources,
      onReady() {
        typed = serverConsole(server);
        const url = `varion://${connectHost(settings)}:${settings.port}`;
        const watching = !options.noWatch;
        const announce = () =>
          announceReady(output, { url, name, settings, server, uiLive, watching });
        const play = () => {
          if (options.play || config.dev.play) openGame(url, output);
        };
        announce();
        if (!options.verbose) output.info(t('type server commands here; Ctrl+C stops the server'));
        followers = startFollowers(project, output, { builder, settings });
        if (server.mode.runs) play();
        else void server.modeStarted.then(announce).then(play);
        if (watching) {
          watcher = startWatching(project, builder, server, output, followers.gameLogs, {
            uiLive: Boolean(uiLive),
            partRestart: engineKnowsPartRestart(engine),
            dotenvFiles: [dotenv.baseFile, envName && path.join(project.root, `.env.${envName}`)],
          });
        }
      },
    });
  } finally {
    watcher?.close();
    followers?.stop();
    typed?.close();
    undeclareUi();
    try {
      await uiLive?.stop();
    } finally {
      await builder.dispose();
    }
  }
  const { code, exitCode } = result;
  output.event('stopped', { code }, `[dev] ${t('server stopped (code {code})', { code })}`);
  return exitCode;
}

// The resources of a server that can't be asked to stop are stopped through its console, the last
// one first, so that their resourceStop runs. Resolves once each has given its answer.
function stopResources(server, resources) {
  const { promise, resolve } = Promise.withResolvers();
  const left = [...resources];
  let said = '';
  const next = () => (left.length ? server.send(`stop ${left.at(-1)}`) : resolve());
  const listen = (chunk) => {
    said += chunk;
    if (said.includes("[console] 'stop' ignored: ")) resolve();
    else if (left.length && said.includes(`[host] stop ${left.at(-1)} (console): `)) {
      left.pop();
      next();
    }
  };
  server.child.stdout.on('data', listen);
  server.child.stderr.on('data', listen);
  next();
  return promise;
}

// Keep signal handlers scoped to this server, including failed starts.
export async function runDevSession(
  server,
  output,
  { onReady, undeclareUi, resources = [], platform = process.platform },
) {
  let ready = false;
  let stopping = 0;
  const stop = () => {
    if (stopping) {
      if (Date.now() - stopping > SAME_PRESS_MS) void server.stop();
      return;
    }
    stopping = Date.now();
    output.info(t('stopping the server; press Ctrl+C again to end it at once'));
    void server.stop(STOP_TIMEOUT_MS);
    if (platform !== 'win32') {
      // a Ctrl+C in the terminal reaches the server too, and the second signal changes nothing
      server.child.kill('SIGTERM');
    } else if (!askServerToStop(server.pid)) {
      void stopResources(server, ready ? resources : []).then(() => server.stop());
    }
  };
  const running = () => server.child.exitCode === null && server.child.signalCode === null;
  const onExit = () => {
    undeclareUi();
    if (running()) killTree(server.pid);
  };
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
  process.on('exit', onExit);
  try {
    await server.ready;
    ready = true;
    onReady();
    const code = await server.exited;
    return { code, exitCode: stopping ? 0 : (code ?? 1) };
  } catch (error) {
    if (running()) await server.stop();
    throw error;
  } finally {
    process.off('SIGINT', stop);
    process.off('SIGTERM', stop);
    process.off('exit', onExit);
  }
}

function announceEnvironment(output, envName, dotenv) {
  const files = dotenv.files.map((file) => path.basename(file)).join(' + ');
  output.info(
    dotenv.files.length > 1
      ? t('environment {env}: [env.{env}] over [server], {files}', { env: envName, files })
      : t('environment {env}: [env.{env}] over [server]', { env: envName }),
  );
}

// A launcher that joins by address knows only the game port, and takes the next one for the files.
export function warnAboutHttpPort(settings, table, output) {
  const expected = settings.port + 1;
  if (settings.httpPort === expected) return;
  output.warn(
    t(
      'httpPort is not port + 1: a launcher that joins by address looks for the files of the server on port {expected}. Write httpPort = {expected} in {table}',
      { expected, table },
    ),
  );
}

async function firstBuild(project, output, { envName, skip }) {
  const builder = createBuilder(project, output, {
    outDir: project.paths.server,
    mapsDir: project.paths.maps,
    mode: 'dev',
    envName,
    typecheckCache: project.paths.tsc,
  });
  if (skip) {
    if (!fs.existsSync(path.join(builder.resourceDir, 'resource.toml')))
      throw new CliError(t('--no-build: the resource is not built yet; run without --no-build'));
    return builder;
  }
  const built = await builder.build();
  if (!built.ok) {
    await builder.dispose();
    throw new CliError(t('the game mode did not build: see the errors above'));
  }
  return builder;
}

async function writeServerFolder(project, output, { settings, envValues }) {
  const serverDir = project.paths.server;
  const resources = await populateServerFolder(project, output, { serverDir, settings, envValues });
  writeDevVehicleCatalog(project, serverDir, isLoopbackHost(settings.host));
  const { port, httpPort } = settings;
  output.event(
    'config',
    { serverToml: path.join(serverDir, 'server.toml'), resources, port, httpPort },
    `[dev] ${t('server.toml: port {port} (HTTP {httpPort}), resources: {count}', {
      port,
      httpPort,
      count: resources.length,
    })}`,
  );
  return resources;
}

function launchServer(project, output, { engine, env, brief }) {
  const server = startServer({
    exe: engine.exe,
    serverDir: project.paths.server,
    env,
    output,
    root: project.root,
    resourceName: project.config.project.name,
    brief,
  });
  output.event(
    'server',
    { pid: server.pid, cliPid: process.pid, exe: engine.exe, log: server.logFile },
    `[dev] ${t('server: PID {pid}, log {log}', {
      pid: server.pid,
      log: path.relative(project.root, server.logFile),
    })}`,
  );
  return server;
}

// What is typed here goes to the server console.
function serverConsole(server) {
  if (process.stdin.destroyed) return null;
  const lines = readline.createInterface({ input: process.stdin, terminal: false });
  lines.on('line', (line) => {
    if (line.trim()) server.send(line.trim());
  });
  lines.on('error', () => {});
  return lines;
}

// An extra resource that the mode needs is copied at the start only: a save does not bring its fix.
function modeDownText(server, watching) {
  return watching && !server.mode.waits
    ? t('the server runs, but the game mode did not start: fix the error above and save the file')
    : t(
        'the server runs, but the game mode did not start: fix the error above and restart varion dev',
      );
}

function announceReady(output, { url, name, settings, server, uiLive, watching }) {
  const modeRunning = server.mode.runs;
  const readyText = uiLive
    ? t('server ready: {url} (the {name} page comes from {uiUrl})', {
        url,
        name,
        uiUrl: uiLive.url,
      })
    : t('server ready: {url}', { url });
  const text = modeRunning ? readyText : modeDownText(server, watching);
  output.event(
    'ready',
    {
      url,
      port: settings.port,
      httpPort: settings.httpPort,
      pid: server.pid,
      modeRunning,
      uiLive: uiLive ? uiLive.url : null,
    },
    output.paint(modeRunning ? 'green' : 'red', `[dev] ${text}`),
  );
}

function startFollowers(project, output, { builder, settings }) {
  const { dev, project: about } = project.config;
  const gameLogs = dev.gameLogs
    ? followGameLogs({
        dir: gameLogsDir(),
        output,
        root: project.root,
        resourceName: about.name,
        mapFile: path.join(project.paths.maps, 'client.js.map'),
        mapBase: path.join(builder.resourceDir, 'client'),
      })
    : null;
  const slow = dev.slowHandlers ? followSlowHandlers({ port: settings.httpPort, output }) : null;
  return {
    gameLogs,
    stop() {
      gameLogs?.stop();
      slow?.stop();
    },
  };
}

function openGame(url, output) {
  if (process.platform === 'win32') {
    spawn('cmd.exe', ['/c', 'start', '""', url], {
      detached: true,
      stdio: 'ignore',
      windowsHide: true,
    }).unref();
  }
  output.info(t('opening the game'));
}

// Since 1.0.98 the js host is several files, and its console commands are in one of the others.
export function engineKnowsPartRestart(engine) {
  const host = path.join(engine.dir, 'host');
  try {
    return fs
      .readdirSync(host)
      .some(
        (name) =>
          name.endsWith('.cjs') &&
          fs.readFileSync(path.join(host, name), 'utf8').includes('restart-client'),
      );
  } catch {
    return false;
  }
}

const CLIENT_PARTS = new Set(['client', 'ui']);
const SERVER_PARTS = new Set(['server']);

export function restartCommand(parts, name, partRestart) {
  if (partRestart && parts.length) {
    if (parts.every((part) => CLIENT_PARTS.has(part))) return `restart-client ${name}`;
    if (parts.every((part) => SERVER_PARTS.has(part))) return `restart-server ${name}`;
  }
  return `restart ${name}`;
}

const onlySide = (parts, side) => parts.every((part) => side.has(part));

async function rebuild(builder, parts) {
  const code = parts.filter((part) => part !== 'copy');
  if (code.length && !(await builder.build(code)).ok) return false;
  if (parts.includes('copy')) builder.copyOnly();
  return true;
}

// What a save has come to, as the server says; never a success before its answer.
function restartText(server, { state, reason }, { name, command, ms }) {
  if (state === 'failed') return modeDownText(server, true);
  if (state === 'refused') {
    return t(
      'the server refused "{command}": {reason}. Fix the cause and save the file; if that does not help, restart varion dev',
      { command, reason },
    );
  }
  if (state === 'no-answer') {
    return t(
      '"{command}" is sent, the server has not answered yet; if the change does not show, restart varion dev',
      { command },
    );
  }
  const params = { name, seconds: (ms / 1000).toFixed(1) };
  if (command.startsWith('restart-client'))
    return t('{name}: client part restarted ({seconds} s)', params);
  if (command.startsWith('restart-server'))
    return t('{name}: server part restarted ({seconds} s)', params);
  if (command.startsWith('start '))
    return t('{name}: the game mode has started ({seconds} s)', params);
  return t('{name}: resource restarted ({seconds} s)', params);
}

const RESTART_COLORS = { done: 'green', 'no-answer': 'yellow' };

export function startWatching(
  project,
  builder,
  server,
  output,
  gameLogs,
  { uiLive = false, partRestart = false, dotenvFiles = [], answerMs = ANSWER_MS } = {},
) {
  const name = project.config.project.name;
  let pending = new Set();
  let busy = false;
  let toldWholeRestart = false;

  const restart = async (parts, started) => {
    const oneSide = onlySide(parts, CLIENT_PARTS) || onlySide(parts, SERVER_PARTS);
    if (!partRestart && !toldWholeRestart && oneSide) {
      toldWholeRestart = true;
      output.info(
        t(
          'this engine cannot restart one part of a resource (restart-client and restart-server need an engine newer than 1.0.75): restarting the whole resource',
        ),
      );
    }
    // the server restarts only what runs
    const command = server.mode.runs ? restartCommand(parts, name, partRestart) : `start ${name}`;
    const tell = (answer) => {
      if (!answer) return;
      const ms = Date.now() - started;
      const text = restartText(server, answer, { name, command, ms });
      output.event(
        'restart',
        { resource: name, parts, command, ms, ...answer },
        output.paint(RESTART_COLORS[answer.state] ?? 'red', `[dev] ${text}`),
      );
    };
    const asked = server.ask(command);
    const late = pause(answerMs, { state: 'no-answer' }, { ref: false });
    const answer = await Promise.race([asked, late]);
    tell(answer);
    if (answer?.state === 'no-answer') void asked.then(tell);
  };

  const flush = async () => {
    if (busy || pending.size === 0) return;
    // with the live UI the page reloads itself from its dev server
    const parts = [...pending].filter((part) => !(uiLive && part === 'ui'));
    pending = new Set();
    if (!parts.length) return;
    busy = true;
    const started = Date.now();
    output.event(
      'change',
      { parts },
      `[dev] ${t('change: rebuilding {parts}', { parts: parts.join(', ') })}`,
    );
    builder.failureNote = server.mode.runs ? t('the server keeps running the previous build') : '';
    try {
      if (await rebuild(builder, parts)) {
        if (parts.includes('client')) gameLogs?.resetSourceMap();
        // the server part may come from a step of the project's own build, under any name
        server.resetSourceMap();
        await restart(parts, started);
      }
    } catch (error) {
      // a build tool that is gone, say: the server keeps running what it has
      output.error(errorMessage(error));
    } finally {
      busy = false;
    }
    if (pending.size) setTimeout(flush, 100);
  };

  const dirs = [...builder.watchDirs(), project.file];
  const watcher = watchProject(project.root, dirs, (files) => {
    for (const file of files) {
      if (file === 'varion.toml') {
        output.warn(t('varion.toml changed: restart varion dev to apply the server settings'));
        continue;
      }
      for (const part of builder.partsFor(file)) pending.add(part);
    }
    void flush();
  });
  const shown = dirs
    .map((dir) => path.relative(project.root, dir).split(path.sep).join('/') || '.')
    .filter((dir) => dir !== 'varion.toml');
  output.event(
    'watch',
    { dirs: shown },
    `[dev] ${t('watching {dirs}: save a file and the resource restarts by itself', {
      dirs: shown.map((dir) => `${dir}/`).join(', '),
    })}`,
  );

  // these may not exist yet, or lie outside the project; --dotenv may name the file of --env
  const values = new Set(dotenvFiles.filter(Boolean));
  for (const file of values) {
    fs.watchFile(file, { interval: 1000 }, (now, before) => {
      if (now.mtimeMs === before.mtimeMs) return;
      output.warn(
        t('{file} changed: restart varion dev to apply the new values', {
          file: path.relative(project.root, file),
        }),
      );
    });
  }
  return {
    close() {
      watcher.close();
      for (const file of values) fs.unwatchFile(file);
    },
  };
}
