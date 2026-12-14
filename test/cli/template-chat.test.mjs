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
  const register = (name, handler) => handlers.set(name, handler);
  const varion = {
    Event: {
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
  };
  load(
    'server/index',
    { varion, Date: { now: () => 1000 } },
    {
      '../shared/events': load('shared/events'),
      './storage': load('server/storage'),
      './net': load('server/net', { varion }),
    },
  );
  return {
    messages,
    say: handlers.get('__NAME__:say'),
    disconnect: handlers.get('disconnect'),
    ready: handlers.get('ready'),
  };
}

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
  const player = {
    name: 'Alex',
    valid: true,
    isReady: true,
    spawn() {},
    emit: (name) => events.push(name),
  };
  const greeting = ready(player);
  player.valid = false;
  await greeting;
  assert.deepEqual(events, ['__NAME__:welcome']);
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
