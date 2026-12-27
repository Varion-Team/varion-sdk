import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test, { after } from 'node:test';
import vm from 'node:vm';
import { buildCSharp } from '../../src/cli/csharp.mjs';
import { DEFAULT_ENGINE, generateProject } from '../../src/cli/scaffold.mjs';
import { CLI_DIR, cleanupTempDirs, tempDir, writeFiles } from './helpers.mjs';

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

test('C# mistakes that the translator keeps to itself stop the build', compiler, async () => {
  const root = path.join(tempDir(), 'мой режим');
  const entry = path.join(root, 'src', 'server', 'Main.cs');
  const resourceDir = path.join(root, 'bundle');
  fs.mkdirSync(path.dirname(entry), { recursive: true });
  const build = (start, method = '') => {
    fs.writeFileSync(
      entry,
      `using System.Threading.Tasks;
public static partial class Program
{
    static void Start(dynamic varion)
    {
        ${start}
    }
    ${method}
}
`,
    );
    return buildCSharp({ root, part: 'server', entry, resourceDir });
  };
  const found = (expected) => (error) => {
    const codes = error.errors.map(({ text, location }) => [text.split(':')[0], location.line]);
    assert.deepEqual(codes, expected);
    assert.equal(error.errors[0].location.file, fs.realpathSync(entry));
    return true;
  };
  await build('var active = 1;');
  const twice = 'var active = 1;\nvar active = 2;';
  const noReturn = 'static int Half(int value) { if (value > 0) return value / 2; }';
  await assert.rejects(
    build(twice, noReturn),
    found([
      ['CS0128', 7],
      ['CS0161', 9],
    ]),
  );
  const noAsync = 'static int Wait() { await Task.Delay(1); return 1; }';
  await assert.rejects(build('Wait();', noAsync), found([['CS4032', 8]]));
  await build('var active = 1;');
  // without Start the mistake shows in the generated file
  fs.writeFileSync(entry, 'public static partial class Program { }\n');
  const generated = path.join(fs.realpathSync(root), '.varion', 'csharp', 'server', 'Script.cs');
  await assert.rejects(buildCSharp({ root, part: 'server', entry }), (error) => {
    assert.equal(error.errors[0].location.file, generated);
    return true;
  });
});

test('other resources get only what a C# server script writes to Exports()', compiler, async () => {
  const root = tempDir();
  const resourceDir = path.join(root, 'bundle');
  // get and apply are also names of the runtime that converts C# to JavaScript
  writeFiles(root, {
    'src/server/Main.cs': `using System;
public static partial class Program
{
    static void Start(dynamic varion)
    {
        Exports().get = (Func<string, int>)(name => name.Length);
        Exports().apply = (Func<int, int>)(value => value * 2);
    }
}
`,
  });
  const entry = path.join(root, 'src', 'server', 'Main.cs');
  await buildCSharp({ root, part: 'server', entry, resourceDir });
  const module = { exports: {} };
  const script = fs.readFileSync(path.join(resourceDir, 'server', 'index.js'), 'utf8');
  const sandbox = { varion: {}, module };
  sandbox.global = sandbox;
  vm.runInNewContext(script, sandbox);
  assert.deepEqual(Object.keys(module.exports), ['get', 'apply']);
  assert.equal(module.exports.get('Ivan'), 4);
  assert.equal(module.exports.apply(5), 10);
});

test('an error of an async C# Start is reported', compiler, async () => {
  const root = tempDir();
  const resourceDir = path.join(root, 'bundle');
  const report = `import fs from 'node:fs';
    import vm from 'node:vm';
    process.on('unhandledRejection', (error) => console.log(String(error)));
    vm.runInNewContext(fs.readFileSync(process.argv[1], 'utf8'), { varion: {}, setTimeout });`;
  for (const part of ['server', 'client', 'ui']) {
    const given = part === 'server' ? 'dynamic varion' : 'dynamic first, dynamic second';
    writeFiles(root, {
      [`src/${part}/index.html`]: '<script src="./index.js"></script>',
      [`src/${part}/Main.cs`]: `using System;
using System.Threading.Tasks;
public static partial class Program
{
    static async Task Start(${given})
    {
        await Task.Delay(1);
        throw new Exception("no prices");
    }
}
`,
    });
    const entry = path.join(root, 'src', part, 'Main.cs');
    await buildCSharp({ root, part, entry, resourceDir });
    const script = path.join(resourceDir, part, 'index.js');
    const args = ['--input-type=module', '-e', report, script];
    const { stdout } = spawnSync(process.execPath, args, { encoding: 'utf8' });
    assert.match(stdout, /no prices/, part);
  }
});

test('C# static fields may use VARION, and an error keeps its trace', compiler, async () => {
  const root = tempDir();
  const resourceDir = path.join(root, 'bundle');
  for (const part of ['server', 'client']) {
    writeFiles(root, {
      // by its name this file comes before Main.cs and the generated Script.cs
      [`src/${part}/Fields.cs`]: `using Varion;
public static class Shop
{
    public static readonly Vector3 Place = new Vector3(1, 2, 3);
    public static readonly int Price = 100;
}
public static partial class Program
{
    static readonly Vector3 bank = new Vector3(40, 50, 60);
    static readonly Vector3 shop = Shop.Place;
}
`,
      [`src/${part}/Main.cs`]: `using System;
using System.Threading.Tasks;
public static partial class Program
{
    static async Task Pay(dynamic varion) { await Task.Delay(1); varion.pay(); }
    static async Task Refuse() { await Task.Delay(1); throw new Exception("no price"); }
    static void Start(dynamic varion${part === 'client' ? ', dynamic natives' : ''})
    {
        varion.log(bank.Z + shop.X + Shop.Price);
        varion.on("pay", (Func<Task>)(async () => await Pay(varion)));
        varion.on("refuse", (Func<Task>)Refuse);
    }
}
`,
    });
    const entry = path.join(root, 'src', part, 'Main.cs');
    await buildCSharp({ root, part, entry, resourceDir });
    const handlers = new Map();
    const log = [];
    const evaluate = context({
      Vector3: class {
        constructor(x, y, z) {
          Object.assign(this, { x, y, z });
        }
      },
      log: (value) => log.push(value),
      on: (name, fn) => handlers.set(name, fn),
      pay: () => {
        throw failure;
      },
      setTimeout,
    });
    const failure = evaluate('Object.assign(new TypeError("no money"), { code: "NO_MONEY" })');
    evaluate('globalThis.setTimeout = varion.setTimeout');
    evaluate(fs.readFileSync(path.join(resourceDir, part, 'index.js'), 'utf8'));
    assert.deepEqual(log, [161], part);
    await assert.rejects(handlers.get('pay')(), (error) => error === failure);
    await assert.rejects(handlers.get('refuse')(), ({ message, stack }) => {
      assert.equal(message, 'no price');
      assert.doesNotMatch(stack, /jsError/);
      return true;
    });
  }
});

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
  'C# UI bundles the page, the script and page files only, and invokes Start with document and varion',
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
    fs.writeFileSync(path.join(source, 'hud.rml'), '<rml></rml>');
    fs.writeFileSync(path.join(source, 'notes.txt'), 'private');
    await buildCSharp({ root, part: 'ui', entry, resourceDir });
    const ui = path.join(resourceDir, 'ui');
    assert.deepEqual(fs.readdirSync(ui).sort(), ['hud.rml', 'index.html', 'index.js']);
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
