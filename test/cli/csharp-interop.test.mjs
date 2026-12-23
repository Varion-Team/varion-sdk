import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test, { after } from 'node:test';
import vm from 'node:vm';
import ts from 'typescript';
import { buildCSharp } from '../../src/cli/csharp.mjs';
import { cleanupTempDirs, tempDir } from './helpers.mjs';

after(cleanupTempDirs);

// Test the actual generated bundles against the same inputs as the TypeScript scripts.
// The two realms share a synthetic transport, not classes or the Transpose runtime.
const client = String.raw`
using System;
using System.Threading.Tasks;
public static partial class Program
{
    static void Start(dynamic varion, dynamic natives)
    {
        Action<dynamic[]> relay = args => Apply(varion, "emitServer", args, args[0]);
        varion.on("retired", WithArgs(relay));
        varion.off("retired", WithArgs(relay));
        varion.on("send", WithArgs(relay));
        varion.onServer("reply", WithArgs((Action<dynamic[]>)(args => Apply(varion, "log", args))));
        varion.on("create", (Action<dynamic>)(x => {
            varion.log(New(varion.Box, x).values);
            varion.log(New(varion.Box, new object[] { x, 12 }).values);
            varion.log(New(varion.Box).values);
        }));

        Func<dynamic, Task<dynamic>> ask = async value => await varion.callServer("echo", value);
        varion.onRpc("retired", ask);
        varion.offRpc("retired", ask);
        varion.onRpc("discarded", ask).destroy();
        varion.onRpc("forward", ask);
        varion.onRpc("sync", (Func<dynamic, dynamic>)(x => x));
        varion.onRpc("syncFailure", (Func<dynamic>)(() => { throw new Exception("sync failed"); }));
        varion.onRpc("reject", (Func<Task<dynamic>>)(async () => await varion.callServer("missing")));
        varion.onRpc("many", WithArgs((Func<dynamic[], dynamic>)(args => args)));
        varion.onRpc("fail", (Func<dynamic, Task<dynamic>>)(async value => {
            await varion.callServer("echo", value);
            throw new Exception("client failed");
        }));
        varion.onRpc("handle", (Func<Task<dynamic>>)(async () => {
            try { return await varion.callServer("missing"); }
            catch (Exception e) { return ErrorCode(e) + ": " + e.Message; }
        }));
    }
}`;

const server = String.raw`
using System;
using System.Threading.Tasks;
public static partial class Program
{
    static void Start(dynamic varion)
    {
        varion.onClient("send", (Action<dynamic, dynamic, dynamic, dynamic>)((player, key, item, count) =>
            varion.emitClient(player, "reply", key, item, count)));
        varion.onRpc("echo", (Func<dynamic, dynamic, Task<dynamic>>)(async (player, x) => {
            var answer = await player.emitRpc("sync", x);
            if (answer == "bad") throw new Exception("server failed");
            return answer;
        }));
    }
}`;

const tsClient = `
const relay = (...args: unknown[]) => varion.emitServer(args[0], ...args);
varion.on('retired', relay);
varion.off('retired', relay);
varion.on('send', relay);
varion.onServer('reply', (...args: unknown[]) => varion.log(...args));
varion.on('create', (x: unknown) => {
  varion.log(new varion.Box(x).values);
  varion.log(new varion.Box(x, 12).values);
  varion.log(new varion.Box().values);
});
const ask = async (x: unknown) => await varion.callServer('echo', x);
varion.onRpc('retired', ask);
varion.offRpc('retired', ask);
varion.onRpc('discarded', ask).destroy();
varion.onRpc('forward', ask);
varion.onRpc('sync', (x: unknown) => x);
varion.onRpc('syncFailure', () => { throw new Error('sync failed'); });
varion.onRpc('reject', async () => await varion.callServer('missing'));
varion.onRpc('many', (...args: unknown[]) => args);
varion.onRpc('fail', async (x: unknown) => {
  await varion.callServer('echo', x);
  throw new Error('client failed');
});
varion.onRpc('handle', async () => {
  try { return await varion.callServer('missing'); }
  catch (e) { return e.code + ': ' + e.message; }
});
`;
const tsServer = `
varion.onClient('send', (player, key, item, count) => varion.emitClient(player, 'reply', key, item, count));
varion.onRpc('echo', async (player, x) => {
  const answer = await player.emitRpc('sync', x);
  if (answer === 'bad') throw new Error('server failed');
  return answer;
});
`;

function typescript(code) {
  return ts.transpileModule(code, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.None },
  }).outputText;
}

function execute(code, api) {
  const sandbox = vm.createContext(
    { varion: Object.freeze(api) },
    { codeGeneration: { strings: false, wasm: false } },
  );
  vm.runInContext(code, sandbox, { timeout: 5000 });
  assert.equal(sandbox.varion, api);
}

async function scenario(clientScript, serverScript) {
  const events = new Map(),
    toClient = new Map(),
    toServer = new Map();
  const clientRpc = new Map(),
    serverRpc = new Map(),
    log = [];
  const register = (map) => (name, fn) => {
    assert(!map.has(name));
    map.set(name, fn);
    return { destroy: () => map.delete(name) };
  };
  const remove = (map) => (name, fn) => {
    if (!fn || map.get(name) === fn) map.delete(name);
  };
  const rpc = async (map, name, ...args) => {
    if (!map.has(name)) throw Object.assign(new Error('unknown_rpc'), { code: 'NOT_FOUND' });
    return await map.get(name)(...args);
  };
  const player = { emitRpc: (name, ...args) => rpc(clientRpc, name, ...args) };
  execute(serverScript, {
    onClient: register(toServer),
    onRpc: register(serverRpc),
    offRpc: remove(serverRpc),
    emitClient: (target, name, ...args) => {
      assert.equal(target, player);
      toClient.get(name)(...args);
    },
  });
  execute(clientScript, {
    on: register(events),
    off: remove(events),
    onServer: register(toClient),
    onRpc: register(clientRpc),
    offRpc: remove(clientRpc),
    emitServer: (name, ...args) => toServer.get(name)(player, ...args),
    callServer: (name, ...args) => rpc(serverRpc, name, player, ...args),
    log: (...args) => log.push(args),
    Box: class {
      constructor(...values) {
        this.values = values;
      }
    },
  });
  assert(!events.has('retired'));
  assert(!clientRpc.has('retired'));
  assert(!clientRpc.has('discarded'));
  events.get('send')('send', { id: 8 }, 0);
  for (const x of [[1, 2], { id: 42 }, 3, 'a', false, null]) events.get('create')(x);
  assert.equal(clientRpc.get('sync')(12), 12);
  assert.equal(clientRpc.get('sync')(null), null);
  assert.throws(clientRpc.get('syncFailure'), { message: 'sync failed' });
  await assert.rejects(player.emitRpc('reject'), { message: 'unknown_rpc', code: 'NOT_FOUND' });
  const promise = clientRpc.get('forward')(42);
  assert.equal(typeof promise.then, 'function');
  assert.equal(await promise, 42);
  const result = await Promise.all([
    player.emitRpc('many', null, 0, 'abc', false, [1, 2]),
    player.emitRpc('forward', { id: 17 }),
    player.emitRpc('handle'),
  ]);
  assert.equal(result[2], 'NOT_FOUND: unknown_rpc');
  await assert.rejects(player.emitRpc('forward', 'bad'), { message: 'server failed' });
  await assert.rejects(player.emitRpc('fail', 7), { message: 'client failed' });
  // VM arrays have realm-specific prototypes. Compare their wire representation.
  return JSON.parse(JSON.stringify({ result, log }));
}

test(
  'C# events, spread arguments and bidirectional RPC match TypeScript',
  {
    skip: process.env.VARION_TEST_CSHARP !== '1' && 'Set VARION_TEST_CSHARP=1 with the .NET 10 SDK',
  },
  async () => {
    const root = tempDir(),
      resourceDir = path.join(root, 'bundle');
    const bundles = {};
    for (const [part, source] of Object.entries({ client, server })) {
      const entry = path.join(root, 'src', part, 'Main.cs');
      fs.mkdirSync(path.dirname(entry), { recursive: true });
      fs.writeFileSync(entry, source);
      await buildCSharp({ root, part, entry, resourceDir });
      bundles[part] = fs.readFileSync(path.join(resourceDir, part, 'index.js'), 'utf8');
    }
    const jsClient = typescript(tsClient),
      jsServer = typescript(tsServer);
    assert.match(bundles.client, /Transpose\.assembly\(/);
    const expected = await scenario(jsClient, jsServer);
    assert.deepEqual(await scenario(bundles.client, jsServer), expected);
    assert.deepEqual(await scenario(jsClient, bundles.server), expected);
    assert.deepEqual(await scenario(bundles.client, bundles.server), expected);
  },
);

test(
  'lightweight C# client keeps native RPC values, promises and per-resource callback identity',
  {
    skip: process.env.VARION_TEST_CSHARP !== '1' && 'Set VARION_TEST_CSHARP=1 with the .NET 10 SDK',
  },
  async () => {
    const root = tempDir();
    const resourceDir = path.join(root, 'bundle');
    const entry = path.join(root, 'Main.cs');
    fs.writeFileSync(
      entry,
      `
using System;
public static partial class Program
{
    static void Start(dynamic varion, dynamic natives)
    {
        Func<dynamic, dynamic> echo = x => x;
        varion.onRpc("old", echo);
        varion.offRpc("old", echo);
        varion.onRpc("removed", echo);
        varion.offRpc("removed");
        varion.onRpc("echo", echo);
        varion.onRpc("forward", (Func<dynamic, dynamic>)(x => varion.callServer("double", x)));
    }
}`,
    );
    await buildCSharp({ root, part: 'client', entry, resourceDir });
    const code = fs.readFileSync(path.join(resourceDir, 'client', 'index.js'), 'utf8');
    assert.doesNotMatch(code, /Transpose\.assembly\(/);
    const sandbox = vm.createContext({}, { codeGeneration: { strings: false, wasm: false } });
    const handlers = new Map();
    const api = Object.freeze({
      onRpc(name, callback) {
        assert(!handlers.has(name));
        handlers.set(name, callback);
      },
      offRpc(name, callback) {
        if (arguments.length === 2) assert.equal(callback, handlers.get(name));
        handlers.delete(name);
      },
      async callServer(name, x) {
        assert.equal(name, 'double');
        if (x < 0) throw new Error('negative');
        return x * 2;
      },
    });
    sandbox.varion = api;
    for (let reload = 0; reload < 2; reload++) {
      vm.runInContext(code, sandbox, { timeout: 5000 });
      assert.equal(sandbox.varion, api);
      assert.equal(sandbox.Program, undefined);
      assert.deepEqual([...handlers.keys()], ['echo', 'forward']);
      assert.equal(handlers.get('echo')(false), false);
      assert.equal(await handlers.get('forward')(42), 84);
      await assert.rejects(handlers.get('forward')(-1), /negative/);
      handlers.clear();
    }
  },
);
