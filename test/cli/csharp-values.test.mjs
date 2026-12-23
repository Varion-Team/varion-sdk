import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test, { after } from 'node:test';
import vm from 'node:vm';
import { buildCSharp } from '../../src/cli/csharp.mjs';
import { cleanupTempDirs, tempDir, writeFiles } from './helpers.mjs';

after(cleanupTempDirs);
const compiler = {
  skip: process.env.VARION_TEST_CSHARP !== '1' && 'Set VARION_TEST_CSHARP=1 with the .NET 10 SDK',
};

function project(part, source, files = {}) {
  const root = tempDir();
  const entry = path.join(root, 'src', part, 'Main.cs');
  const resourceDir = path.join(root, 'bundle');
  writeFiles(root, { ['src/' + part + '/Main.cs']: source, ...files });
  return {
    root,
    entry,
    resourceDir,
    build: () => buildCSharp({ root, part, entry, resourceDir }),
    read: (name = part + '/index.js') => fs.readFileSync(path.join(resourceDir, name), 'utf8'),
  };
}

function run(code, api) {
  const sandbox = vm.createContext(
    { varion: Object.freeze(api) },
    { codeGeneration: { strings: false, wasm: false } },
  );
  vm.runInContext(code, sandbox, { timeout: 5000 });
}

// What the other side of an event reads.
const wire = (value) => JSON.parse(JSON.stringify(value));

const values = (part) => `
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Varion;
public static partial class Program
{
    enum Mode { Idle, Race = 7 }
    class Item { public string Name = "axe"; public object Mode = Program.Mode.Race; public List<int> Slots = new List<int> { 1, 2 }; }
    static void Start(dynamic varion${part === 'client' ? ', dynamic natives' : ''})
    {
        int[] ids = { 1, 2 };
        dynamic number = varion.list[0];
        object nothing = null;
        Api.Emit("enum", Mode.Race, 'c', true);
        Api.Emit("ints", ids);
        Api.Emit("mixed", new object[] { 1, Mode.Race, ids });
        Api.Emit("wrapped", new object[] { new object[] { 1, 2 } });
        Api.Emit("none");
        Api.Emit("null", nothing);
        Api.Emit("dynamic", number);
        Api.Emit("list", varion.list);
        Api.Emit("map", new Dictionary<string, object> { ["mode"] = Mode.Race, ["ids"] = new List<int> { 3 } });
        Api.Emit("item", new Item());
        Api.Emit("query", ids.Where(id => id > 1), new HashSet<string> { "a" });
        varion.emit("late", Mode.Race, new { mode = (object)Mode.Race });
        Vehicle.All.Where(v => v.Valid).ToList().ForEach(v => Api.Emit("vehicle", v.Id));
        var car = (Vehicle)Vehicle.GetByID(2);
        ${part === 'server' ? 'car.Pos = new Vector3(4, 5, 6);' : ''}
        Api.Emit("pos", car.Pos.X);
        Action tick = () => Api.Emit("tick");
        Api.SetTimeout(tick, number);
        Api.SetTimeout(() => Api.Emit("lambda"));
        Console.WriteLine("System.Console stays available");
        Api.On("job", (Func<string, Task>)(async name => { await Task.CompletedTask; throw new Exception(name); }));
        Action<string, string[]> typed = (name, args) => Api.Emit("command", name, args.Length, string.Join("+", args));
        Events.OnConsoleCommand(typed);
        Events.OnConsoleCommand((name, args) => { });
        Events.OffConsoleCommand(typed);
        Events.OnConsoleCommand(typed);
    }
}`;

for (const part of ['server', 'client']) {
  test(part + ' C# values reach the API the way C# reads them', compiler, async () => {
    const script = project(part, values(part));
    await script.build();
    const sent = [];
    const handlers = [];
    class Vector3 {
      constructor(x, y, z) {
        Object.assign(this, { x, y, z });
      }
    }
    const cars = [1, 2].map((id) => ({ id, valid: true, pos: new Vector3(4, 0, 0) }));
    run(script.read(), {
      list: [5, 6],
      Vector3,
      Vehicle: { all: cars, getByID: (id) => cars[id - 1] },
      setTimeout: (fn, delay) => {
        assert.ok(delay === undefined || delay === 5);
        fn();
      },
      emit: (...args) => sent.push(wire(args)),
      on: (name, fn) => handlers.push([name, fn]),
      off: (name, fn) =>
        handlers.splice(
          handlers.findIndex((item) => item[0] === name && item[1] === fn),
          1,
        ),
    });
    assert.deepEqual(sent.splice(0), [
      ['enum', 7, 99, true],
      ['ints', [1, 2]],
      ['mixed', 1, 7, [1, 2]],
      ['wrapped', [1, 2]],
      ['none'],
      ['null', null],
      ['dynamic', 5],
      ['list', [5, 6]],
      ['map', { mode: 7, ids: [3] }],
      ['item', { Name: 'axe', Mode: 7, Slots: [1, 2] }],
      ['query', [2], ['a']],
      ['late', 7, { mode: 7 }],
      ['vehicle', 1],
      ['vehicle', 2],
      ['pos', 4],
      ['tick'],
      ['lambda'],
    ]);
    assert.equal(cars[1].pos.y, part === 'server' ? 5 : 0);
    assert.deepEqual(
      handlers.map(([name]) => name),
      ['job', 'consoleCommand', 'consoleCommand'],
    );
    const [[, job], , [, command]] = handlers;
    // The engine logs a rejected promise of a handler. A Task would be lost.
    await assert.rejects(job('failed'), { message: 'failed' });
    command('kick', '5', 'spam');
    command('stop');
    assert.deepEqual(sent, [
      ['command', 'kick', 2, '5+spam'],
      ['command', 'stop', 0, ''],
    ]);
  });
}

test('C# client that only sends events stays small', compiler, async () => {
  const start = (body) => `using System;
using Varion;
public static partial class Program { static void Start(dynamic varion, dynamic natives) { ${body} } }`;
  const small = project(
    'client',
    start('object[] pair = { 1, "x" }; Api.EmitServer("pair", pair); Api.EmitServer("one", 5);'),
  );
  const full = project(
    'client',
    start('object[] blank = new object[3]; Api.EmitServer("blank", blank.Length);'),
  );
  await Promise.all([small.build(), full.build()]);
  assert.ok(small.read().length < 16 * 1024);
  const sent = [];
  for (const script of [small, full])
    run(script.read(), { emitServer: (...args) => sent.push(wire(args)) });
  assert.deepEqual(sent, [
    ['pair', 1, 'x'],
    ['one', 5],
    ['blank', 3],
  ]);
});

test('C# compile errors keep their file, line and code', compiler, async () => {
  const script = project(
    'server',
    `using Varion;
public static partial class Program
{
    static void Start(dynamic varion)
    {
        int count = "one";
        Api.Missing();
    }
}`,
  );
  await assert.rejects(script.build(), (error) => {
    assert.deepEqual(
      error.errors.map(({ text, location: at }) => [
        text.slice(0, 7),
        path.resolve(at.file) === script.entry,
        at.line,
        at.column,
      ]),
      [
        ['CS0029:', true, 6, 20],
        ['CS0117:', true, 7, 12],
      ],
    );
    return true;
  });
});

test('C# names that replace JavaScript built-ins are rejected', compiler, async () => {
  const script = project(
    'client',
    `public class Error { public int Code = 1; }
public static partial class Program { static void Start(dynamic varion, dynamic natives) { varion.log(new Error().Code); } }`,
  );
  await assert.rejects(script.build(), /Error needs another name/);
});

test('C# build ignores MSBuild settings of parent folders', compiler, async () => {
  const script = project(
    'server',
    'public static partial class Program { static void Start(dynamic varion) => varion.log("ok"); }',
    {
      'Directory.Build.props': '<Project><Import Project="missing.props" /></Project>',
      'Directory.Packages.props':
        '<Project><PropertyGroup><ManagePackageVersionsCentrally>true</ManagePackageVersionsCentrally></PropertyGroup></Project>',
    },
  );
  await script.build();
  const log = [];
  run(script.read(), { log: (text) => log.push(text) });
  assert.deepEqual(log, ['ok']);
});

test('two C# builds of one part wait for each other', compiler, async () => {
  const script = project(
    'server',
    'public static partial class Program { static void Start(dynamic varion) => varion.log("ok"); }',
  );
  const lock = path.join(script.root, '.varion/csharp/server/.lock');
  // A lock of a process that no longer exists does not stop the build.
  writeFiles(script.root, { '.varion/csharp/server/.lock': '4194301' });
  await Promise.all([script.build(), script.build(), script.build()]);
  assert.equal(fs.existsSync(lock), false);
  assert.match(script.read(), /ok/);
});

test('C# page is packed with its styles, images and fonts', compiler, async () => {
  const page = `<link rel="stylesheet" href="./style.css?v=2"><img src="img/logo%20big.png">
<a href="help">?</a><script>const row = '<img src="' + name + '">';</script>
<script src="./index.js" defer></script>`;
  const script = project(
    'ui',
    'public static partial class Program { static void Start(dynamic doc, dynamic api) => api.emit("ready"); }',
    {
      'src/ui/index.html': page,
      'src/ui/style.css': 'body {}',
      'src/ui/img/logo big.png': 'png',
      'src/ui/obj/cache.json': '{}',
      'src/ui/package.json': '{}',
      'src/ui/notes.txt': 'private',
      'src/ui/Parts/Row.cs': 'static class Row { }',
    },
  );
  await script.build();
  const files = () =>
    fs
      .readdirSync(path.join(script.resourceDir, 'ui'), { recursive: true, withFileTypes: true })
      .filter((item) => item.isFile())
      .map((item) => item.name)
      .sort();
  assert.deepEqual(files(), ['index.html', 'index.js', 'logo big.png', 'style.css']);
  fs.rmSync(path.join(script.root, 'src/ui/img'), { recursive: true });
  await assert.rejects(script.build(), /loads img\/logo%20big\.png, which is missing/);
  fs.writeFileSync(
    path.join(script.root, 'src/ui/index.html'),
    '<script src="./index.js"></script>',
  );
  await script.build();
  assert.deepEqual(files(), ['index.html', 'index.js', 'style.css']);
});

test('C# errors name the source in a folder with non-Latin letters', compiler, async () => {
  const root = path.join(tempDir(), 'Мой режим (тест)');
  const entry = path.join(root, 'src/server/Main.cs');
  writeFiles(root, {
    'src/server/Main.cs':
      'public static partial class Program { static void Start(dynamic varion) { Привет.Все(); } }',
    'src/server/Привет.cs':
      'public static class Привет { public static void Все() { int x = ""; } }',
  });
  await assert.rejects(buildCSharp({ root, part: 'server', entry }), (error) => {
    assert.deepEqual(
      error.errors.map((item) => fs.realpathSync(item.location.file)),
      [fs.realpathSync(path.join(root, 'src/server/Привет.cs'))],
    );
    return true;
  });
});

test(
  'C# build names the .NET SDK it needs',
  { skip: process.platform === 'win32' && 'a script cannot stand in for dotnet on Windows' },
  async () => {
    const root = tempDir();
    const entry = path.join(root, 'src/server/Main.cs');
    writeFiles(root, { 'src/server/Main.cs': '', 'bin/dotnet': '' });
    const dotnet = path.join(root, 'bin/dotnet');
    const saved = process.env.PATH;
    process.env.PATH = path.dirname(dotnet) + path.delimiter + saved;
    try {
      for (const [script, message] of [
        ['[ "$1" = --version ] && echo 8.0.419 && exit 0\necho "Unhandled exception" >&2', /8\.0/],
        ['echo "No .NET SDKs were found."', /requires the \.NET 10 SDK\.$/],
      ]) {
        fs.writeFileSync(dotnet, '#!/bin/sh\n' + script + '\nexit 1\n', { mode: 0o755 });
        fs.chmodSync(dotnet, 0o755);
        await assert.rejects(buildCSharp({ root, part: 'server', entry }), { message });
      }
    } finally {
      process.env.PATH = saved;
    }
  },
);
