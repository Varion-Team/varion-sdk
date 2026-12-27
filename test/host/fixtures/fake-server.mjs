import fs from 'node:fs';
import path from 'node:path';
import { readServerSettings } from '../../../src/host/servertoml.mjs';

const argv = process.argv.slice(2);
const config = argv[argv.indexOf('--config') + 1];
const root = path.dirname(config);
const settings = readServerSettings(fs.readFileSync(config, 'utf8'));
const resourcesDir = path.join(root, 'resources');
const say = (line) => process.stdout.write(`[fake-server] ${line}\n`);
// a line of the engine, word for word
function engineSays(line) {
  const at = new Date().toISOString().replace('T', ' ').replace('Z', '');
  process.stdout.write(`[${at}] ${line}\n`);
}

// What a file of the resource says, or null; the files in capitals tell this server what to do.
function read(name, file) {
  try {
    return fs.readFileSync(path.join(resourcesDir, name, file), 'utf8').trim();
  } catch {
    return null;
  }
}
const version = (name) => read(name, 'version.txt') ?? '-';

let modeRuns = true;
function modeStopped(name, why) {
  if (name !== settings.gamemode || !modeRuns) return;
  modeRuns = false;
  // engines before 1.0.124 did not say it
  if (read(name, 'OLD_ENGINE') !== null) return;
  engineSays(
    `[error] [server] The server's game mode '${name}' is not running: ${why}. Tell the server's owner. Players are not let in until it runs again.`,
  );
}

// An exception nobody caught stops the resource.
function fallOver(name, error) {
  engineSays(`[error] [js] [${name}] [host] uncaught exception in ${name}: ${error}`);
  modeStopped(name, 'its server part stopped on an error');
}

function startResource(name) {
  // NEEDS: a file beside server.toml, in place of a database that may be down
  const needs = read(name, 'NEEDS');
  const missing = needs && !fs.existsSync(path.join(root, needs)) && `Error: no ${needs}`;
  const error = missing || read(name, 'FAILS');
  if (error) {
    engineSays(`[error] [js] [${name}] [host] resource ${name} failed: ${error}`);
    modeStopped(name, 'its server part did not start');
    return false;
  }
  if (name === settings.gamemode && !modeRuns) {
    modeRuns = true;
    engineSays(`[ok] [server] game mode '${name}' runs again: players are let in`);
  }
  const late = read(name, 'FAILS_LATER');
  if (late) setTimeout(() => fallOver(name, late), 50);
  if (read(name, 'EXITS_LATER') !== null) setTimeout(() => process.exit(3), 50);
  return true;
}

say(`runtime root: ${root} pid ${process.pid}`);
fs.writeFileSync(path.join(root, 'fake-env.json'), JSON.stringify(process.env));
const failed = [];
for (const name of settings.loaded) {
  if (read(name, 'CRASH_ON_START') !== null) {
    say(`[error] resource ${name} failed: crash marker`);
    process.exit(3);
  }
  if (startResource(name)) say(`[host] started resource ${name} version ${version(name)}`);
  else failed.push(name);
}
if (failed.length) {
  engineSays(
    `[error] [js] [host] ${failed.length} of ${settings.loaded.length} resource(s) did NOT start: ${failed.join(', ')}. Nothing these resources provide will happen; without the server's gamemode no player is let in.`,
  );
}
fs.appendFileSync(
  path.join(root, 'fake-runs.log'),
  `${process.pid} start ${settings.loaded.map((name) => `${name}@${version(name)}`).join(' ')}\n`,
);
say(
  `'${settings.name}' running | listen UDP 0.0.0.0:${settings.port} | HTTP 0.0.0.0:${settings.httpPort} | connect 127.0.0.1:${settings.port}`,
);

let rest = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => {
  const lines = (rest + chunk).split(/\r?\n/);
  rest = lines.pop();
  for (const line of lines) {
    const [op, name] = line.trim().split(/\s+/);
    if (!['restart', 'start', 'stop'].includes(op) || !name) continue;
    say(`[console] command '${op}' argc=1`);
    if (op === 'restart' && read(name, 'REFUSE_RESTART') !== null) {
      say(`[host] ${op} ${name} (console): refused, nothing was changed -- no client/main.js`);
      continue;
    }
    let part = 'absent';
    if (settings.loaded.includes(name)) {
      if (op === 'stop') part = 'stopped';
      else if (op === 'start') part = 'started';
      else
        part = read(name, 'FAIL_RESTART') === null && startResource(name) ? 'restarted' : 'failed';
    }
    const restarted = op === 'restart' && part === 'restarted';
    // record it before answering: the host may report the deploy as soon as it reads the answer
    if (restarted) {
      fs.appendFileSync(
        path.join(root, 'fake-runs.log'),
        `${process.pid} restart ${name}@${version(name)}\n`,
      );
    }
    say(
      `[host] ${op} ${name} (console): server part ${part}; connected clients follow through the server`,
    );
    if (restarted) say(`[host] started resource ${name} version ${version(name)}`);
    const victim = restarted && read(name, 'TAKES_DOWN');
    if (victim) fallOver(victim, `Error: ${name} is gone`);
  }
});
process.on('SIGTERM', () => process.exit(0));
setInterval(() => {}, 1 << 30);
