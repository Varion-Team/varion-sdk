import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { StringDecoder } from 'node:string_decoder';
import { t } from '../i18n/index.mjs';
import { sleep, toPosix, tryReadJson, utcStamp } from '../shared/fs.mjs';
import { askServerToStop, isAlive, killTree } from '../shared/process.mjs';
import { CliError } from './output.mjs';
import { leftoverProcess, writePidFile } from './proc.mjs';
import { bundleMapper } from './sourcemap.mjs';

const LINE = /^\[([^\]]*)\] \[(\w+)\] \[([^\]]*)\] (.*)$/;
const LEVELS = {
  error: 'error',
  fatal: 'error',
  warn: 'warn',
  warning: 'warn',
  ok: 'info',
  success: 'info',
  info: 'info',
  debug: 'debug',
  trace: 'debug',
};
// how much of the log is shown when the server ends without a word about the reason
const TAIL_LINES = 5;
// longer than the 35 s the server itself gives its resources to stop
export const STOP_TIMEOUT_MS = 45_000;

export function parseServerLine(line) {
  const match = LINE.exec(line);
  if (!match)
    return {
      level: /\berror\b|failed/i.test(line) ? 'error' : 'info',
      component: null,
      text: line,
    };
  const [, , level, component, text] = match;
  // the server writes its warnings about the files of a resource as plain information
  if (component === 'res' && /^WARNING\b/.test(text)) return { level: 'warn', component, text };
  // and as a warning that it does not take its settings, with which it never starts
  if (component === 'config' && /^REJECTED\b/.test(text))
    return { level: 'error', component, text };
  return { level: LEVELS[level.toLowerCase()] || 'info', component, text };
}

// In brief mode the start of the server shows only its banner, problems, what was loaded besides
// the mode, and the mode's own output; the rest stays in the log file. Once the server runs,
// everything is shown.
export function worthShowing(line, parsed, running, mode) {
  if (parsed.level === 'warn' || parsed.level === 'error') return true;
  // the periodic sync counter, and the prompt line that varion dev prints itself
  if (running) return !/^(?:entityBatch: \d+ published in |Ready for commands\b)/.test(parsed.text);
  if (/^== .* ==$/.test(line)) return true;
  const loaded = parsed.component === 'res' && /^loaded '([^']+)' /.exec(parsed.text);
  if (loaded) return loaded[1] !== mode;
  return parsed.component === 'js' && !/\[host\] (?:loaded|started) resource /.test(parsed.text);
}

// A mode's line without the server's timestamp and level, with the resource named once.
export function modeLine(parsed) {
  if (parsed.component !== 'js') return null;
  return parsed.text.replace(/^\[([^\]]+)\] \[\1\] /, '[$1] ');
}

export function parseLeakLine(parsed) {
  const match = /^resource '([^']+)' (stopped|failed to load) but left open: (.*)$/.exec(
    parsed.text,
  );
  if (!match || (parsed.component && parsed.component !== 'res')) return null;
  return {
    resource: match[1],
    after: match[2] === 'stopped' ? 'stop' : 'load-failure',
    summary: match[3],
  };
}

// Whether the game mode runs, from the line in which the server says that this has changed; null
// for any other line. It is said once a start or a restart is over, not in the middle of it.
export function modeState(parsed) {
  if (parsed.component !== 'server') return null;
  if (/^The server's game mode '.*' is not running: /.test(parsed.text)) return false;
  return /^game mode '.*' runs again: /.test(parsed.text) ? true : null;
}

// What became of a console command for a resource, from the line that ends it; null for any other.
export function commandAnswer(parsed, resource) {
  const { component, text } = parsed;
  const done =
    component === 'res' &&
    /^resource '([^']+)' (?:re)?start \(console, server part ([\w-]+)\): (?:clients NOT notified \((.*)\)$)?/.exec(
      text,
    );
  if (done) {
    const [, name, part, reason] = done;
    if (name !== resource) return null;
    if (part === 'failed') return { state: 'failed' };
    return reason ? { state: 'refused', reason } : { state: 'done' };
  }
  // the js host says it, or the server itself when it runs only C# code
  const refused = /^(?:js \[host\]|host) \S+ (\S+) \(console\): refused.*? -- (.*)$/.exec(
    `${component} ${text}`,
  );
  if (refused) return refused[1] === resource ? { state: 'refused', reason: refused[2] } : null;
  const ignored = component === 'console' && /^'\S+' ignored: (.*)$/.exec(text);
  return ignored ? { state: 'refused', reason: ignored[1] } : null;
}

export function sourceLocation(text, root) {
  const at = /((?:[A-Za-z]:)?[\\/][^():\n]+?\.(?:tsx?|mts|cts|jsx?|mjs|cjs)):(\d+):(\d+)/.exec(
    text,
  );
  if (!at) return undefined;
  const file = path.resolve(at[1]);
  const relative = path.relative(root, file);
  if (relative.startsWith('..') || path.isAbsolute(relative) || /node_modules/.test(relative))
    return undefined;
  return { file: toPosix(relative), line: Number(at[2]), column: Number(at[3]) };
}

// The server names the built file of the mode by its real path, whatever link leads to the project.
function serverBundle({ serverDir, resourceName, root }) {
  const dir = path.join(serverDir, 'resources', resourceName, 'server');
  let real = dir;
  try {
    real = fs.realpathSync.native(dir);
  } catch {
    // a project that builds itself may have no such folder
  }
  const file = path.join(real, 'index.js').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return bundleMapper({
    mapFile: path.join(dir, 'index.js.map'),
    mapBase: dir,
    root,
    place: new RegExp(`${file}:(\\d+)(?::(\\d+))?`, 'gi'),
  });
}

async function untilGone(pid, timeoutMs) {
  const until = Date.now() + timeoutMs;
  while (isAlive(pid) && Date.now() < until) await sleep(50);
}

export async function stopLeftoverServer(serverDir, output) {
  const pidFile = path.join(serverDir, 'server.pid');
  const running = () => leftoverProcess(pidFile, path.join(serverDir, 'server.toml'));
  const pid = await running();
  if (!pid) return false;
  output.warn(t('the server of an earlier run is still running (PID {pid}); stopping it', { pid }));
  // its players are saved in resourceStop, as with Ctrl+C
  if (askServerToStop(pid)) {
    const seconds = STOP_TIMEOUT_MS / 1000;
    output.info(t('waiting for its game mode to save its data: {seconds} s at most', { seconds }));
    await untilGone(pid, STOP_TIMEOUT_MS);
  }
  // by now the pid may name another program
  if ((await running()) === pid) {
    output.warn(
      t(
        'the server of the earlier run did not stop by itself: ending it by force, what its game mode has not saved is lost',
      ),
    );
    killTree(pid);
    // it holds its ports until it is gone, which on Linux is a moment after the signal
    await untilGone(pid, 5000);
    fs.rmSync(pidFile, { force: true });
  }
  return true;
}

function launch(exe, serverDir, env) {
  const notStarted = () => new CliError(t('the server did not start: {exe}', { exe }));
  let child;
  try {
    child = spawn(exe, ['--config', path.join(serverDir, 'server.toml')], {
      cwd: serverDir,
      env: {
        ...process.env,
        ...env,
        VARION_LOG_STYLE: 'plain',
        NODE_OPTIONS: [process.env.NODE_OPTIONS, '--enable-source-maps'].filter(Boolean).join(' '),
      },
      stdio: ['pipe', 'pipe', 'pipe'],
      windowsHide: true,
    });
  } catch {
    // a file that is not a program
    throw notStarted();
  }
  // a failed spawn also emits 'error'; the missing pid below reports it
  child.on('error', () => {});
  child.stdin.on('error', () => {});
  if (!child.pid) throw notStarted();
  return child;
}

function eachLine(stream, onChunk, onLine) {
  let rest = '';
  // a character may arrive split between two chunks
  const decoder = new StringDecoder('utf8');
  stream.on('data', (chunk) => {
    onChunk(chunk);
    const lines = (rest + decoder.write(chunk)).split(/\r?\n/);
    rest = lines.pop();
    for (const line of lines) onLine(line);
  });
  stream.on('end', () => {
    rest += decoder.end();
    if (rest) onLine(rest);
    rest = '';
  });
}

function echoLine(output, line, parsed, { stream, location, brief, running, resourceName }) {
  if (output.json) {
    output.event('log', {
      source: 'server',
      level: parsed.level,
      component: parsed.component,
      text: parsed.text,
      location,
    });
    return;
  }
  if (brief && !worthShowing(line, parsed, running, resourceName)) return;
  const color = parsed.level === 'error' ? 'red' : parsed.level === 'warn' ? 'yellow' : null;
  const text = (brief && modeLine(parsed)) || line;
  output.line(color ? output.paint(color, text) : text, stream);
}

function reportResource(output, parsed, { location, resourceName }) {
  const started = /\[host\] started resource (\S+)/.exec(parsed.text);
  if (started) {
    const [, name] = started;
    const text =
      name === resourceName && !output.json
        ? output.paint('green', `[${output.prefix}] ${t('resource {name} started', { name })}`)
        : undefined;
    output.event('resource', { name, state: 'started' }, text);
  }
  const failed = /\[host\] resource (\S+) (?:failed: |cannot start: )(.*)$/.exec(parsed.text);
  if (failed) {
    const [, name, text] = failed;
    output.event('resource', {
      name,
      state: 'failed',
      text,
      location,
    });
  }
  const leak = parseLeakLine(parsed);
  if (leak) {
    const params = { name: leak.resource, summary: leak.summary };
    const text =
      leak.after === 'load-failure'
        ? t(
            'leak: resource {name} failed to load but left open: {summary}; close it in resourceStop',
            params,
          )
        : t(
            'leak: resource {name} stopped but left open: {summary}; close it in resourceStop',
            params,
          );
    output.event('leak', leak, output.paint('red', `[${output.prefix}] ${text}`));
  }
}

export function startServer({
  exe,
  serverDir,
  env = {},
  output,
  root,
  echo = true,
  brief = false,
  resourceName,
}) {
  fs.mkdirSync(path.join(serverDir, 'logs'), { recursive: true });
  const logFile = path.join(serverDir, 'logs', `server-${utcStamp()}.log`);
  const pidFile = path.join(serverDir, 'server.pid');
  const child = launch(exe, serverDir, env);
  const log = fs.createWriteStream(logFile);
  // of two varion dev started at once only one gets the port, and the file names its server
  const recorded = () => tryReadJson(pidFile)?.pid;
  const record = () =>
    writePidFile(pidFile, { pid: child.pid, exe, config: path.join(serverDir, 'server.toml') });
  if (!isAlive(recorded())) record();
  const bundle = serverBundle({ serverDir, resourceName, root });

  // what the server says of its game mode; it waits when an extra resource it needs does not run
  const mode = { runs: true, waits: false };
  const modeStarted = Promise.withResolvers();
  let answer = null;
  let toldError = false;
  const tail = [];
  let isReady = false;
  const ready = Promise.withResolvers();
  ready.promise.catch(() => {});
  const exited = new Promise((resolve) => {
    child.on('exit', async (code) => {
      if (recorded() === child.pid) fs.rmSync(pidFile, { force: true });
      answer?.(null);
      // the last lines may come after 'exit'
      if (!isReady)
        await once(child, 'close', { signal: AbortSignal.timeout(1000) }).catch(() => {});
      if (!isReady) {
        if (echo && brief && !output.json && !toldError) {
          output.info(t('the last lines of the server log:'));
          for (const line of tail) output.line(line);
        }
        ready.reject(
          new CliError(
            t('the server exited before it was ready (code {code}); log: {log}', {
              code,
              log: logFile,
            }),
          ),
        );
      }
      resolve(code ?? -1);
    });
  });
  // output can still come after 'exit'
  child.on('close', () => log.end());

  const handleLine = (logged, stream) => {
    if (!logged) return;
    const mapped = bundle.map(logged);
    const line = mapped.text;
    const parsed = parseServerLine(line);
    const running = isReady;
    if (!isReady) {
      if (tail.push(line) > TAIL_LINES) tail.shift();
      toldError ||= parsed.level === 'error';
      isReady = /'.*' running \|/.test(line);
      if (isReady) {
        if (recorded() !== child.pid) record();
        ready.resolve();
      }
    }
    const failed = /\[host\] resource (\S+) failed: (cannot start: )?/.exec(parsed.text);
    if (failed?.[1] === resourceName) mode.waits = Boolean(failed[2]);
    mode.runs = modeState(parsed) ?? mode.runs;
    if (isReady && mode.runs) modeStarted.resolve();
    const location = line === logged ? sourceLocation(parsed.text, root) : mapped.location;
    if (echo) echoLine(output, line, parsed, { stream, location, brief, running, resourceName });
    reportResource(output, parsed, { location, resourceName });
    const said = commandAnswer(parsed, resourceName);
    if (said) answer?.(said);
  };
  for (const stream of ['stdout', 'stderr'])
    eachLine(
      child[stream],
      (chunk) => log.write(chunk),
      (line) => handleLine(line, stream),
    );

  return {
    child,
    pid: child.pid,
    logFile,
    ready: ready.promise,
    exited,
    mode,
    // resolves once the server is ready and its game mode runs
    modeStarted: modeStarted.promise,
    resetSourceMap: bundle.reset,
    send(line) {
      if (child.exitCode === null && child.stdin.writable) child.stdin.write(`${line}\n`);
    },
    // Sends a console command for the mode and resolves with what became of it, or with null when
    // the server is gone. A later command takes the place of one that has no answer yet.
    ask(line) {
      const asked = Promise.withResolvers();
      answer = asked.resolve;
      this.send(line);
      return asked.promise;
    },
    async stop(graceMs = 0) {
      if (child.exitCode !== null || child.signalCode !== null) return exited;
      if (graceMs > 0) {
        let timer;
        try {
          const timeout = new Promise((resolve) => {
            timer = setTimeout(() => resolve(null), graceMs);
          });
          const done = await Promise.race([exited, timeout]);
          if (done !== null) return done;
        } finally {
          clearTimeout(timer);
        }
      }
      if (isAlive(child.pid)) killTree(child.pid);
      return exited;
    },
  };
}
