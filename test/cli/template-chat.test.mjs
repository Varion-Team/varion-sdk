import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import ts from 'typescript';

// Run the template in isolation. Each test owns its game globals and storage.
function load(name, globals = {}, imports = {}) {
  const file = new URL(`../../templates/mode/src/${name}.ts`, import.meta.url);
  const { outputText } = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const exports = {};
  vm.runInNewContext(
    outputText,
    { ...globals, exports, require: (id) => imports[id] },
    {
      filename: file.pathname,
    },
  );
  return exports;
}

function server() {
  const handlers = new Map();
  const messages = [];
  const accounts = [];
  const warnings = [];
  const timers = [];
  const register = (name, handler) => handlers.set(name, handler);
  const varion = {
    CloudAuthResult: { Success: 0 },
    Event: {
      playerDeath: 'death',
      playerDisconnect: 'disconnect',
      playerReady: 'ready',
      resourceStart: 'start',
      resourceStop: 'stop',
    },
    getResourceConfig: () => ({ messagesPerSecond: 1 }),
    on: register,
    onClient: register,
    onRpc: register,
    emitAllClients: (name, line) => messages.push({ name, line }),
    log() {},
    logWarning: (text) => warnings.push(text),
    setTimeout: (callback) => timers.push(callback),
  };
  const storage = load('server/storage');
  load(
    'server/index',
    { varion, Date: { now: () => 1000 } },
    {
      '../shared/events': load('shared/events'),
      './storage': {
        ...storage,
        addVisit(account) {
          accounts.push(account);
          return storage.addVisit(account);
        },
      },
      './account': load('server/account', { varion }),
      './net': load('server/net', { varion }),
    },
  );
  return {
    messages,
    accounts,
    warnings,
    timers,
    say: handlers.get('__NAME__:say'),
    death: handlers.get('death'),
    disconnect: handlers.get('disconnect'),
    ready: handlers.get('ready'),
  };
}

// A player on the computer of the server, as the engine shows one.
const localPlayer = (own) => ({
  name: 'Alex',
  ip: '::ffff:127.0.0.1',
  cloudAuthResult: 1,
  cloudID: '',
  valid: true,
  isReady: true,
  spawn() {},
  emit() {},
  ...own,
});

test('chat validates messages and keeps independent limits for players with the same name', () => {
  const { messages, say, disconnect } = server();
  const first = { id: 1, name: 'Alex' };
  const second = { id: 2, name: 'Alex' };
  for (const invalid of [null, 42, {}, '   ']) assert.equal(say(first, invalid).sent, false);
  assert.equal(say(first, '  Hello\n world  ').sent, true);
  assert.equal(say(first, 'too fast').sent, false);
  assert.equal(say(second, 'Hi').sent, true);
  disconnect(first);
  assert.equal(say(second, 'still too fast').sent, false);
  assert.equal(say(first, 'Back').sent, true);
  assert.deepEqual(
    messages.map(({ line }) => line.text),
    ['Hello world', 'Hi', 'Back'],
  );
});

test('the greeting is skipped when the player leaves during the visit lookup', async () => {
  const { ready } = server();
  const events = [];
  const player = localPlayer({ emit: (name) => events.push(name) });
  const greeting = ready(player);
  player.valid = false;
  await greeting;
  assert.deepEqual(events, ['__NAME__:welcome']);
});

test('visits belong to the verified account, and a game on this computer has a key of its own', async () => {
  const { ready, accounts, warnings } = server();
  await ready(localPlayer({ ip: '::ffff:203.0.113.7', cloudAuthResult: 0, cloudID: 'first' }));
  await ready(localPlayer({ ip: '::ffff:203.0.113.7', cloudAuthResult: 0, cloudID: 'second' }));
  await ready(localPlayer());
  assert.deepEqual(accounts, ['first', 'second', 'local:Alex']);
  assert.deepEqual(warnings, []);

  // Neither a claimed account nor an address that only looks local gets a key.
  const greeted = [];
  const emit = (name, line) => line && greeted.push(line.text);
  await ready(
    localPlayer({ ip: '::ffff:203.0.113.7', cloudAuthResult: 2, cloudID: 'first', emit }),
  );
  await ready(localPlayer({ ip: '2001:db8::5efe:127.0.0.1', emit }));
  assert.equal(accounts.length, 3);
  assert.equal(warnings.length, 2);
  assert.deepEqual(greeted, ['Welcome, Alex!', 'Welcome, Alex!']);
});

test('a killed player comes back to the spawn point, unless they left or already live again', () => {
  const { death, ready, timers } = server();
  const spawned = [];
  const player = localPlayer({ isDead: false, spawn: (...at) => spawned.push(at) });
  void ready(player);
  const die = (after) => {
    Object.assign(player, { isDead: true, valid: true });
    death(player);
    Object.assign(player, after);
    timers.shift()();
  };
  die({});
  assert.equal(spawned.length, 2);
  assert.deepEqual(spawned[1], spawned[0]);
  die({ isDead: false });
  die({ valid: false });
  assert.equal(spawned.length, 2);
});

test('a database that does not answer is named with the address the server really tried', async () => {
  const tried = [];
  const mysql = {
    createPool: ({ host, port }) => {
      tried.push(`${host}:${port}`);
      return { query: async () => Promise.reject(new Error('refused')) };
    },
  };
  for (const env of [{}, { DB_HOST: 'db.lan', DB_PORT: '3310', DB_NAME: 'rp' }]) {
    const { openStorage } = load(
      '../../mode-db/src/server/storage',
      { process: { env } },
      { 'mysql2/promise': { default: mysql } },
    );
    await assert.rejects(openStorage(), (error) =>
      error.message.startsWith(`MariaDB ${tried.at(-1)}/${env.DB_NAME ?? ''}: `),
    );
  }
  assert.deepEqual(tried, ['127.0.0.1:3317', 'db.lan:3310']);
});

test('the client and preview keep the most recent 30 lines and cap message length', () => {
  const { appendLine, chatText, CHAT_MAX_LENGTH } = load('shared/events');
  assert.equal(chatText('x'.repeat(CHAT_MAX_LENGTH + 1)).length, CHAT_MAX_LENGTH);
  let lines = [];
  for (let at = 0; at < 100; at++) lines = appendLine(lines, { at, text: 'Hi', from: 'Alex' });
  assert.equal(lines.length, 30);
  assert.equal(lines[0].at, 70);
  assert.equal(lines.at(-1).at, 99);
});

test('a stale unsubscribe cannot drop a new page listener', () => {
  const { onClient, simulate } = load('ui/net', { window: {} });
  const values = [];
  const unsubscribe = onClient('ui:state', () => values.push('old'));
  unsubscribe();
  onClient('ui:state', () => values.push('new'));
  unsubscribe();
  simulate('ui:state', { lines: [], typing: false });
  assert.deepEqual(values, ['new']);
});
