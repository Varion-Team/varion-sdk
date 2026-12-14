import assert from 'node:assert/strict';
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
