import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test, { after } from 'node:test';
import vm from 'node:vm';
import { buildCSharp } from '../../src/cli/csharp.mjs';
import { DEFAULT_ENGINE, generateProject } from '../../src/cli/scaffold.mjs';
import { CLI_DIR, cleanupTempDirs, tempDir } from './helpers.mjs';

after(cleanupTempDirs);

const compiler = {
  skip: process.env.VARION_TEST_CSHARP !== '1' && 'Set VARION_TEST_CSHARP=1 with the .NET 10 SDK',
};

function context(api) {
  const sandbox = vm.createContext(
    { varion: Object.freeze(api) },
    { codeGeneration: { strings: false, wasm: false } },
  );
  return (source) => vm.runInContext(source, sandbox, { timeout: 5000 });
}

function exercise({ server, client }) {
  // The server gets its own realm. The client shares one across reloads.
  const events = new Map();
  const requests = new Map();
  const replies = [];
  const serverLog = [];
  const runServer = context({
    on: (name, fn) => events.set(name, fn),
    onClient: (name, fn) => requests.set(name, fn),
    emitClient: (...args) => replies.push(args),
    log: (text) => serverLog.push(text),
  });
  runServer(server);

  const local = new Map();
  const remote = new Map();
  const outgoing = [];
  const clientLog = [];
  const runClient = context({
    on: (name, fn) => local.set(name, fn),
    onServer: (name, fn) => remote.set(name, fn),
    emitServer: (...args) => outgoing.push(args),
    log: (text) => clientLog.push(text),
  });
  const clean = () => {
    assert.equal(runClient('typeof Program'), 'undefined');
    assert.equal(runClient('typeof Transpose'), 'undefined');
    assert.equal(runClient('typeof TransposeR'), 'undefined');
    assert.equal(runClient('typeof System'), 'undefined');
    assert.equal(runClient('Object.hasOwn(Object, "$$inheritors")'), false);
  };
  const vehicle = { id: 42 };
  const spawns = [];
  const player = {
    name: 'Alex',
    vehicle,
    seat: 2,
    spawn: (model, { x, y, z }) => spawns.push([model, x, y, z]),
  };
  events.get('playerReady')(player);
  assert.deepEqual(spawns, [['mp_m_freemode_01', 211, -816.3, 30.7]]);
  events.get('playerEnteredVehicle')(player, vehicle, 2);
  assert.deepEqual(serverLog, []);
  requests.get('driver:entered')(player, vehicle.id);
  assert.deepEqual(replies, []);
  player.seat = 1;
  requests.get('driver:entered')(player, vehicle.id + 1);
  assert.deepEqual(replies, []);
  events.get('playerEnteredVehicle')(player, vehicle, 1);
  assert.deepEqual(serverLog, ['Alex took the wheel']);

  for (let generation = 0; generation < 3; generation++) {
    runClient(client);
    clean();
    local.get('enteredVehicle')(vehicle, 2);
    assert.deepEqual(outgoing, []);
    local.get('enteredVehicle')(vehicle, 1);
    assert.deepEqual(outgoing, [['driver:entered', 42]]);
    const [request, id] = outgoing.shift();
    requests.get(request)(player, id);
    assert.deepEqual(replies, [[player, 'driver:welcome', 'Welcome, Alex']]);
    const [, event, text] = replies.shift();
    remote.get(event)(text);
    assert.deepEqual(clientLog.splice(0), ['Welcome, Alex']);
    // Mimic the client host retiring handlers on resourceStop.
    local.get('resourceStop')?.();
    local.clear();
    remote.clear();
    clean();
  }
}

test(
  'C# template compiles both scripts, reloads and preserves good output on errors',
  compiler,
  async () => {
    const root = path.join(tempDir(), 'cs-mode');
    generateProject({
      dir: root,
      name: 'cs-mode',
      title: 'C# mode',
      engine: DEFAULT_ENGINE,
      port: 7788,
      csharp: true,
      sdkDir: CLI_DIR,
    });
    const resourceDir = path.join(root, 'bundle');
    const sides = ['client', 'server'].map((part) => ({
      root,
      resourceDir,
      part,
      entry: path.join(root, 'src', part, 'Main.cs'),
    }));
    const read = ({ part }) => fs.readFileSync(path.join(resourceDir, part, 'index.js'), 'utf8');
    for (const side of sides) await buildCSharp(side);
    const compiled = Object.fromEntries(sides.map((side) => [side.part, read(side)]));
    exercise(compiled);

    for (const side of sides) {
      fs.unlinkSync(side.entry);
      await assert.rejects(buildCSharp(side), { code: 'ENOENT' });
      assert.equal(read(side), compiled[side.part]);
      fs.writeFileSync(side.entry, 'public static partial class Program { invalid syntax! }\n');
      await assert.rejects(buildCSharp(side), /Main\.cs|CS\d{4}/);
      assert.equal(read(side), compiled[side.part]);
    }
  },
);

test('C# prevents server and client sources from overlapping', async () => {
  const root = tempDir();
  const server = path.join(root, 'src', 'Main.cs');
  const client = path.join(root, 'src', 'client', 'Main.cs');
  fs.mkdirSync(path.dirname(client), { recursive: true });
  fs.writeFileSync(server, '');
  fs.writeFileSync(client, '');
  const entries = { client, server };
  for (const [part, entry] of Object.entries(entries)) {
    await assert.rejects(
      buildCSharp({ root, part, entry, entries }),
      /separate C# source directories/,
    );
  }
});

test('C# UI requires the generated script to be loaded from index.html', async () => {
  const root = tempDir();
  const entry = path.join(root, 'Main.cs');
  fs.writeFileSync(entry, '');
  for (const html of [
    '<!-- <script src="./index.js"></script> -->',
    '<script data-src="./index.js"></script>',
    '<script src="./INDEX.JS"></script>',
  ]) {
    fs.writeFileSync(path.join(root, 'index.html'), html);
    await assert.rejects(buildCSharp({ root, part: 'ui', entry }), /must load/);
  }
});

test(
  'C# client includes nested helpers, isolates classes and rebuilds deterministically',
  compiler,
  async () => {
    const builds = [];
    for (let i = 0; i < 2; i++) {
      const root = tempDir();
      const source = path.join(root, 'src', 'client');
      const helper = path.join(source, 'Vehicles', 'Driver.cs');
      const entry = path.join(source, 'Main.cs');
      const resourceDir = path.join(root, 'bundle');
      fs.mkdirSync(path.dirname(helper), { recursive: true });
      fs.writeFileSync(
        entry,
        'public static partial class Program { static void Start(dynamic api, dynamic natives) => Driver.Log(api); }',
      );
      fs.writeFileSync(
        helper,
        [
          'public static class Driver { public static void Log(dynamic api) => api.log(События.Driver.Name()); }',
          'namespace События { public static class Driver { public static string Name() => "Alex"; } }',
        ].join('\n'),
      );
      const options = { root, part: 'client', entry, resourceDir };
      const script = path.join(resourceDir, 'client', 'index.js');
      await buildCSharp(options);
      const code = fs.readFileSync(script, 'utf8');
      builds.push(code);
      if (i === 0) {
        const logs = [];
        const evaluate = context({ log: (name) => logs.push(name) });
        evaluate(code);
        evaluate(code);
        assert.deepEqual(logs, ['Alex', 'Alex']);
        assert.equal(evaluate('typeof Driver'), 'undefined');
        assert.equal(evaluate('typeof События'), 'undefined');
        fs.unlinkSync(helper);
        await assert.rejects(buildCSharp(options), /Driver/);
        assert.equal(fs.readFileSync(script, 'utf8'), code);
      }
    }
    assert.ok(builds[0] === builds[1], 'fresh builds in different roots must have identical bytes');
  },
);

test(
  'C# UI bundles only the page and the script, and invokes Start with document and varion',
  compiler,
  async () => {
    const root = tempDir();
    const source = path.join(root, 'src', 'ui');
    const entry = path.join(source, 'Main.cs');
    const resourceDir = path.join(root, 'bundle');
    const page = '<script src="./index.js" defer></script>';
    fs.mkdirSync(source, { recursive: true });
    fs.writeFileSync(
      entry,
      'public static partial class Program { static void Start(dynamic doc, dynamic api) => api.emit("ready", doc.title); }',
    );
    fs.writeFileSync(path.join(source, 'index.html'), page);
    fs.writeFileSync(path.join(source, 'notes.txt'), 'private');
    await buildCSharp({ root, part: 'ui', entry, resourceDir });
    const ui = path.join(resourceDir, 'ui');
    assert.deepEqual(fs.readdirSync(ui).sort(), ['index.html', 'index.js']);
    assert.equal(fs.readFileSync(path.join(ui, 'index.html'), 'utf8'), page);
    const log = [];
    vm.runInNewContext(
      fs.readFileSync(path.join(ui, 'index.js'), 'utf8'),
      {
        document: { readyState: 'complete', title: 'Menu' },
        varion: { emit: (...args) => log.push(args) },
      },
      { timeout: 5000, contextCodeGeneration: { strings: false, wasm: false } },
    );
    assert.deepEqual(log, [['ready', 'Menu']]);
  },
);
