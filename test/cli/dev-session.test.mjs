import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import test from 'node:test';
import { runDevSession } from '../../src/cli/commands/dev.mjs';
import { createMemoryOutput } from '../../src/cli/output.mjs';

const listeners = () =>
  ['SIGINT', 'SIGTERM', 'exit'].map((signal) => process.listenerCount(signal));

test('dev preserves server exit codes and removes process listeners on every run', async () => {
  const before = listeners();
  for (const code of [0, 7, 0]) {
    const server = { ready: Promise.resolve(), exited: Promise.resolve(code) };
    const result = await runDevSession(server, createMemoryOutput(), {
      onReady() {
        assert.deepEqual(
          listeners(),
          before.map((n) => n + 1),
        );
      },
      undeclareUi() {},
    });
    assert.deepEqual(result, { code, exitCode: code });
    assert.deepEqual(listeners(), before);
  }
});

test('dev cleans up an aborted start without stopping an already exited server twice', async () => {
  const before = listeners();
  for (const live of [false, true]) {
    let stops = 0;
    const server = {
      child: { exitCode: live ? null : 1, signalCode: null },
      ready: live ? Promise.resolve() : Promise.reject(new Error('early exit')),
      async stop() {
        stops++;
      },
    };
    await assert.rejects(
      runDevSession(server, createMemoryOutput(), {
        onReady() {
          throw new Error('watch failed');
        },
        undeclareUi() {},
      }),
      live ? /watch failed/ : /early exit/,
    );
    assert.deepEqual(listeners(), before);
    assert.equal(stops, live ? 1 : 0);
  }
});

// A server that has started and stays until something ends it; tells what was done to it.
function runningServer() {
  const done = [];
  const ended = Promise.withResolvers();
  const server = {
    pid: 'none',
    child: {
      exitCode: null,
      signalCode: null,
      stdout: new EventEmitter(),
      stderr: new EventEmitter(),
      kill: (signal) => done.push(signal),
    },
    ready: Promise.resolve(),
    exited: ended.promise,
    send: (line) => done.push(line),
    stop: async (timeoutMs) => done.push(timeoutMs ? `wait ${timeoutMs}` : 'kill'),
  };
  return { server, done, end: ended.resolve };
}

// Runs the session with a stop signal at each of the given times.
async function stopAt(t, times, { platform, resources, meanwhile = () => {} }) {
  const { server, done, end } = runningServer();
  t.mock.timers.enable({ apis: ['Date'], now: 1_000_000 });
  const started = Promise.withResolvers();
  const session = runDevSession(server, createMemoryOutput(), {
    onReady: started.resolve,
    undeclareUi() {},
    resources,
    platform,
  });
  await started.promise;
  for (const time of times) {
    t.mock.timers.setTime(1_000_000 + time);
    process.emit('SIGINT');
  }
  await meanwhile(server, done);
  end(0);
  assert.deepEqual(await session, { code: 0, exitCode: 0 });
  return done;
}

test('dev passes the signal on to the server and gives it time to save', async (t) => {
  const done = await stopAt(t, [0], { platform: 'linux' });
  assert.deepEqual(done, ['wait 45000', 'SIGTERM']);
});

test('dev ends the server at once on a second Ctrl+C, not on an echo of the first', async (t) => {
  const done = await stopAt(t, [0, 200, 5000], { platform: 'linux' });
  assert.deepEqual(done, ['wait 45000', 'SIGTERM', 'kill']);
});

test('dev on Windows stops the resources of an older server, the last one first', async (t) => {
  const done = await stopAt(t, [0], {
    platform: 'win32',
    resources: ['maps', 'city'],
    async meanwhile(server, sent) {
      assert.deepEqual(sent, ['wait 45000', 'stop city']);
      // the answer may come in pieces
      server.child.stdout.emit('data', '[host] stop city (cons');
      assert.equal(sent.length, 2);
      server.child.stdout.emit('data', 'ole): ok\n');
      assert.equal(sent.at(-1), 'stop maps');
      server.child.stderr.emit('data', '[host] stop maps (console): ok\n');
      await new Promise(setImmediate);
    },
  });
  assert.deepEqual(done, ['wait 45000', 'stop city', 'stop maps', 'kill']);
});
