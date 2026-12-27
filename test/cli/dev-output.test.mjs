import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  commandAnswer,
  modeLine,
  modeState,
  parseServerLine,
  worthShowing,
} from '../../src/cli/server.mjs';

// a server's start, as it is printed
const start = [
  '== Varion Engine 1.0.97 ("Genesis") — protocol v26 ==',
  "[2026-11-23 19:19:20.392] [ok] [config] loaded 'D:\\mode\\.varion\\server\\server.toml'",
  '[2026-11-23 19:19:20.434] [info] [clone] VARION_NETPORT_CLONE_SYNC is set but no longer read',
  '[2026-11-23 19:19:20.437] [info] [sync] movement: packet attempts<=13/tick, items<=16384/tick',
  "[2026-11-23 19:19:20.505] [ok] [res] loaded 'my-mode' (type=js, 5 client file(s), 5 read)",
  '[2026-11-23 19:19:22.040] [info] [net] process transport identity: 3109584bbdc82a6e',
  '[2026-11-23 19:19:22.423] [info] [js] [my-mode] [host] loaded resource my-mode',
  '[2026-11-23 19:19:22.423] [info] [js] [my-mode] [my-mode] mode started: my-mode',
  '[2026-11-23 19:19:22.423] [info] [js] [my-mode] [host] started resource my-mode',
  '[2026-11-23 19:19:22.423] [ok] [runtime] JavaScript resources are ready',
];
const shown = (lines, running) =>
  lines.filter((line) => worthShowing(line, parseServerLine(line), running, 'my-mode'));

describe('varion dev: what of the server is shown', () => {
  it('shows the engine and what the mode says while the server starts', () => {
    assert.deepEqual(shown(start, false), [start[0], start[7]]);
  });

  it('shows a warning and an error whenever they come', () => {
    const bad = [
      '[2026-11-23 19:19:22.100] [warn] [network] the port is taken',
      '[2026-11-23 19:19:22.200] [error] [js] [my-mode] TypeError: x is not a function',
    ];
    assert.deepEqual(shown(bad, false), bad);
  });

  it('names every resource that was loaded besides the mode', () => {
    const packs = [
      "[2026-12-26 07:05:44.184] [ok] [res] loaded 'urus' (type=rpf, 1 client file(s), 1 read)",
      "[2026-12-26 07:05:44.308] [ok] [res] loaded 'boxes' (type=dlc, 2 client file(s), 2 read)",
    ];
    assert.deepEqual(shown([...start, ...packs], false), [start[0], start[7], ...packs]);
  });

  it('shows what is wrong with the files of a resource as a warning', () => {
    const line =
      "[2026-12-26 07:05:44.334] [info] [res] WARNING 'boxes/stream/a.ytyp' is declared as RPF_FILE in [meta]: the client does not load files of this type, and nobody can join";
    assert.deepEqual(shown([line], false), [line]);
    assert.equal(parseServerLine(line).level, 'warn');
    // a mode may write the same word about anything
    assert.equal(parseServerLine(line.replace('[res]', '[js]')).level, 'info');
  });

  it('takes settings the server has rejected for an error: it does not start with them', () => {
    const line =
      "[2026-12-26 08:21:42.913] [warn] [config] REJECTED 'D:\\mode\\.varion\\server\\server.toml': line 7: 'tickRate' must be an unsigned integer in [1, 1000] (got '100000')";
    assert.equal(parseServerLine(line).level, 'error');
  });

  it('shows everything once the server runs', () => {
    const later = ['[2026-11-23 19:25:01.000] [info] [server] player 1 joined', ...start];
    assert.deepEqual(shown(later, true), later);
  });

  it('prints a line of the mode without the time, the level and a second name', () => {
    assert.equal(modeLine(parseServerLine(start[7])), '[my-mode] mode started: my-mode');
    assert.equal(
      modeLine(parseServerLine('[2026-11-23 19:19:22.423] [error] [js] [shop] [bank] no money')),
      '[shop] [bank] no money',
    );
    assert.equal(modeLine(parseServerLine(start[4])), null);
  });

  it('leaves the half-minute count of what was sent to the log', () => {
    const count =
      '[2026-11-23 19:27:59.009] [info] [resource] entityBatch: 275 published in 30 s, 0 entities';
    const pressure =
      '[2026-11-23 19:27:59.009] [warn] [resource] Optional entityBatch pressure (consumer backlog)';
    assert.deepEqual(shown([count, pressure], true), [pressure]);
  });
});

const NOT_RUNNING =
  "[2026-12-26 06:55:47.990] [error] [server] The server's game mode 'my-mode' is not running: its server part did not start. Tell the server's owner. Players are not let in until it runs again.";
const RUNS_AGAIN =
  "[2026-12-26 06:56:24.337] [ok] [server] game mode 'my-mode' runs again: players are let in";

describe('varion dev: what the server says about the game mode', () => {
  it('knows when the mode stops and when it runs again', () => {
    assert.equal(modeState(parseServerLine(NOT_RUNNING)), false);
    assert.equal(modeState(parseServerLine(RUNS_AGAIN)), true);
  });

  it('does not take the word of the mode itself for it', () => {
    for (const line of [...start, RUNS_AGAIN.replace('[server]', '[js] [my-mode]')])
      assert.equal(modeState(parseServerLine(line)), null);
  });

  const answer = (text, component = 'res') =>
    commandAnswer(
      parseServerLine(`[2026-12-26 06:55:51.822] [info] [${component}] ${text}`),
      'my-mode',
    );

  it('takes a restart for done only once the server has finished it', () => {
    for (const said of [
      "resource 'my-mode' restart (console, server part restarted): clients told to restart · seq=1 recipients=0 files=2",
      "resource 'my-mode' restart (console, server part restarted): clients keep their client part (server part only)",
      "resource 'my-mode' restart (console, server part kept): clients told to restart · seq=3 recipients=1 files=1",
      "resource 'my-mode' start (console, server part started): clients told to start · seq=2 recipients=0 files=1",
    ])
      assert.deepEqual(answer(said), { state: 'done' }, said);
    const underWay =
      '[host] restart-server my-mode (console): server part restarted; connected clients keep their client part';
    assert.equal(answer(underWay, 'js'), null);
  });

  it('tells a mode that failed from a command that was refused', () => {
    assert.deepEqual(
      answer(
        "resource 'my-mode' start (console, server part failed): clients NOT notified (server-part-failed)",
      ),
      { state: 'failed' },
    );
    assert.deepEqual(
      answer(
        "resource 'my-mode' restart (console, server part failed): clients told to stop · seq=1 recipients=0 files=0",
      ),
      { state: 'failed' },
    );
    assert.deepEqual(
      answer(
        "resource 'my-mode' restart (console, server part kept): clients NOT notified (resource-reload-failed: resource 'my-mode': client file directory does not exist: sounds/**)",
      ),
      {
        state: 'refused',
        reason:
          "resource-reload-failed: resource 'my-mode': client file directory does not exist: sounds/**",
      },
    );
    // engines before 1.0.124 say only "refused"
    for (const word of ['refused, nothing was changed', 'refused'])
      assert.deepEqual(
        answer(
          `[host] restart-server my-mode (console): ${word} -- its server part is not running`,
          'js',
        ),
        { state: 'refused', reason: 'its server part is not running' },
      );
    // a server without the js host answers itself
    assert.deepEqual(
      answer(
        'restart-server my-mode (console): refused -- this server runs only C# code: its resources change only with a server restart',
        'host',
      ),
      {
        state: 'refused',
        reason: 'this server runs only C# code: its resources change only with a server restart',
      },
    );
    assert.deepEqual(answer("'restart' ignored: no healthy gameplay resource host", 'console'), {
      state: 'refused',
      reason: 'no healthy gameplay resource host',
    });
  });

  it('leaves the answers about other resources and other commands alone', () => {
    for (const said of [
      "resource 'bank' restart (console, server part restarted): clients told to restart · seq=1",
      "resource 'my-mode' stop (console, server part stopped): clients told to stop · seq=2",
      "resource 'my-mode' restart (startup, server part failed): clients told to stop · seq=2",
    ])
      assert.equal(answer(said), null, said);
    assert.equal(answer('[host] restart bank (console): refused -- not running', 'js'), null);
    // the mode prints it, not the host
    assert.equal(answer('[my-mode] [host] restart my-mode (console): refused -- no', 'js'), null);
  });
});
