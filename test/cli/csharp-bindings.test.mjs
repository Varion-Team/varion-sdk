import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test, { after } from 'node:test';
import vm from 'node:vm';
import ts from 'typescript';
import { buildCSharp } from '../../src/cli/csharp.mjs';
import { CLI_DIR, cleanupTempDirs, tempDir, writeFiles } from './helpers.mjs';

after(cleanupTempDirs);
const compiler = {
  skip: process.env.VARION_TEST_CSHARP !== '1' && 'Set VARION_TEST_CSHARP=1 with the .NET 10 SDK',
};

function readDeclarations(side) {
  const name = 'varion-' + side + '.d.ts';
  const unit = ts.createSourceFile(
    name,
    fs.readFileSync(path.join(CLI_DIR, 'types', name), 'utf8'),
    ts.ScriptTarget.Latest,
    true,
  );
  return side === 'natives' ? unit.statements[0].body.statements : unit.statements;
}

function readBindings(side) {
  return fs.readFileSync(path.join(CLI_DIR, 'templates/csharp/api', side + '.cs'), 'utf8');
}

function names(decls) {
  return [...new Set(decls.map((d) => d.name.text))].sort();
}

// A member is bound by name, by a template, or as a call with a list of values.
function exported(source) {
  const bound =
    /\[Name\("([^"]+)"\)|csSend\([^,]+, '(\w+)'\)|Template\("Program\.RuntimeApi\.(?!cs[A-Z])(\w+)\(/g;
  return [...new Set(Array.from(source.matchAll(bound), (m) => m[1] || m[2] || m[3]))].sort();
}

test('every named native in TypeScript is present on the C# client', () => {
  const methods = names(readDeclarations('natives').filter(ts.isFunctionDeclaration));
  assert.deepEqual(exported(readBindings('natives')), methods);
  assert.ok(methods.includes('getEntityCoords'));
});

for (const part of ['server', 'client']) {
  const nodes = readDeclarations(part);
  const api = nodes.find((s) => s.declarationList?.declarations[0].name?.text === 'varion')
    .declarationList.declarations[0].type;
  const events = nodes.find((s) => s.name?.text === 'VarionEvents').members;
  test(
    part + ' C# passes concrete handles to base type parameters without wrapping them',
    compiler,
    async () => {
      const root = tempDir();
      const entry = path.join(root, 'src', part, 'Main.cs');
      const resourceDir = path.join(root, 'bundle');
      const client = part === 'client';
      const program = (call) => `using Varion;
public static partial class Program {
    static void Inspect(Entity e, WorldObject w, BaseObject b) => Api.Log(e.Id, w.Id, b.Id);
    static void Start(dynamic varion${client ? ', dynamic natives' : ''}) {
        Player player = varion.Player.getByID(1);
        Vehicle car = varion.Vehicle.getByID(2);
        Inspect(player, car, player);
        Entity entity = car;
        Inspect(entity, entity, entity);
        ${client ? '' : 'VehicleRef choice = Vehicle.GetByID(2); Inspect(entity, choice, choice);'}
        ${call}
    }
}`;
      writeFiles(root, {
        ['src/' + part + '/Main.cs']: program(
          client ? 'new PointBlip(car);' : 'player.AttachTo(car);',
        ),
      });
      await buildCSharp({ root, entry, resourceDir, part });
      const trace = [];
      const car = Object.freeze({ id: 2 });
      const player = Object.freeze({
        id: 1,
        attachTo(target) {
          trace.push(target);
        },
      });
      const api = {
        Player: { getByID: () => player },
        Vehicle: { getByID: () => car },
        PointBlip: class {
          constructor(target) {
            trace.push(target);
          }
        },
        log: (...args) => trace.push(args),
      };
      vm.runInNewContext(
        fs.readFileSync(path.join(resourceDir, part, 'index.js'), 'utf8'),
        { varion: Object.freeze(api) },
        { timeout: 5000, contextCodeGeneration: { strings: false, wasm: false } },
      );
      assert.equal(trace.pop(), car);
      assert.deepEqual(
        trace,
        client
          ? [
              [1, 2, 1],
              [2, 2, 2],
            ]
          : [
              [1, 2, 1],
              [2, 2, 2],
              [2, 2, 2],
            ],
      );
      fs.writeFileSync(
        entry,
        program(
          client ? 'Inspect(new Vector3(1, 2, 3), car, player);' : 'player.AttachTo(choice);',
        ),
      );
      await assert.rejects(buildCSharp({ root, entry, part }), /CS1503|cannot convert/i);
    },
  );
  test(part + ' C# exports cover every TypeScript API member and built-in event', () => {
    const source = readBindings(part);
    const block = source.split('public static class Api')[1].split('\n    }')[0];
    assert.deepEqual(exported(block), names(api.members));
    for (const verb of ['on', 'once', 'off']) {
      const keys = Array.from(source.matchAll(/RuntimeApi\.(on|once|off)\('([^']+)'/g))
        .filter((m) => m[1] === verb)
        .map((m) => m[2]);
      assert.deepEqual([...new Set(keys)].sort(), names(events));
    }
  });

  test(
    part + ' compiled C# event wrappers dispatch the same arguments as TS',
    compiler,
    async () => {
      const root = tempDir();
      const resourceDir = path.join(root, 'bundle');
      const entry = path.join(root, 'src', part, 'Main.cs');
      const cs = [],
        js = [];
      for (const event of events) {
        const key = event.name.text;
        const title = key[0].toUpperCase() + key.slice(1);
        const params = event.parameters.map((_, i) => 'p' + i).join(', ');
        const list = event.parameters.map((p, i) => (p.dotDotDotToken ? '...p' : 'p') + i);
        const body = ') => { Api.Log("' + key + '"' + (params ? ', ' + params : '') + '); }';
        const call = '(' + params + body;
        const jsCall = '(' + list.join(', ') + body;
        for (const verb of ['on', 'once', 'off']) {
          cs.push('Events.' + verb[0].toUpperCase() + verb.slice(1) + title + '(' + call + ');');
          js.push(
            'varion.' + verb + '("' + key + '", ' + jsCall.replace('Api.Log', 'varion.log') + ');',
          );
        }
      }
      const signature = part === 'client' ? 'dynamic varion, dynamic natives' : 'dynamic varion';
      const program = (body) =>
        'using Varion; public static partial class Program { static void Start(' +
        signature +
        ') {\n' +
        body +
        '\n} }';
      writeFiles(root, { ['src/' + part + '/Main.cs']: program(cs.join('\n')) });
      await buildCSharp({ root, part, entry, resourceDir });
      const compiled = fs.readFileSync(path.join(resourceDir, part, 'index.js'), 'utf8');
      const reference = ts.transpileModule(js.join('\n'), {
        compilerOptions: { target: ts.ScriptTarget.ES2022 },
      }).outputText;
      const run = (source) => {
        const trace = [];
        const api = { log: (...args) => trace.push(args) };
        for (const verb of ['on', 'once', 'off'])
          api[verb] = (name, fn) => {
            trace.push([verb, name]);
            const event = events.find((e) => e.name.text === name);
            fn(...event.parameters.map((_, i) => i + 1));
          };
        vm.runInNewContext(
          source,
          { varion: Object.freeze(api) },
          { timeout: 5000, contextCodeGeneration: { strings: false, wasm: false } },
        );
        return trace;
      };
      // Lists come from another realm. Compare what they hold.
      assert.deepEqual(
        JSON.parse(JSON.stringify(run(compiled))),
        JSON.parse(JSON.stringify(run(reference))),
      );
      // Check via the same command path as varion check. A misspelled API
      // must not make it through the compiler or replace an existing bundle.
      fs.writeFileSync(entry, program('Api.MisspelledFunction();'));
      await assert.rejects(buildCSharp({ root, part, entry }), /MisspelledFunction/);
      assert.equal(fs.readFileSync(path.join(resourceDir, part, 'index.js'), 'utf8'), compiled);
    },
  );
}

test(
  'C# binds constructors, rest parameters, native results, JS promises and handler identity',
  compiler,
  async () => {
    const root = tempDir();
    const entry = path.join(root, 'src/client/Main.cs');
    const resourceDir = path.join(root, 'bundle');
    writeFiles(root, {
      'src/client/Main.cs': `using System;
using Varion;
public static partial class Program
{
    static void Start(dynamic varion,dynamic natives) {
        object pending = Api.EmitRpc("unknown");
        object recovered = JsPromise.Catch(pending, e=>Api.Log((object)e.message));
        JsPromise.Finally(recovered, ()=>Api.Log("done"));
        var p=new Vector3(1,2,3);
        Api.Log(p.X, Natives.GetEntityCoords(Natives.PlayerPedId(), true).Z);
        Action<double> key=k=>Api.Log(k);
        Events.OnKeydown(key);
        Events.OffKeydown(key);
        Api.EmitServer("payload", new object[] { "item", 3 });
        Voice.Volume = 0.25;
        Api.Log(Key.Char45, KeyCode.Char92, KeyCode.Char39);
        Api.SetTimeout(() => Api.Log("tick"));
    }
}`,
    });
    await buildCSharp({ root, entry, resourceDir, part: 'client' });
    const trace = [],
      handlers = new Map();
    class Vector3 {
      constructor(x, y, z) {
        Object.assign(this, { x, y, z });
      }
    }
    const api = {
      log: (...args) => trace.push(args),
      emitServer: (...args) => trace.push(args),
      on: (name, fn) => handlers.set(name, fn),
      off: (name, fn) => {
        assert.equal(handlers.get(name), fn);
        handlers.delete(name);
      },
      Vector3,
      Key: { '-': 189 },
      KeyCode: { '\\': 220, "'": 222 },
      Voice: { volume: 1 },
      setTimeout: (fn) => fn(),
      emitRpc: (name) => Promise.reject(new Error(name)),
      natives: {
        playerPedId: () => 24,
        getEntityCoords: (id, alive) => {
          assert.deepEqual([id, alive], [24, true]);
          return new Vector3(3, 4, 5);
        },
      },
    };
    vm.runInNewContext(
      fs.readFileSync(path.join(resourceDir, 'client/index.js'), 'utf8'),
      { varion: Object.freeze(api) },
      { timeout: 5000, contextCodeGeneration: { strings: false, wasm: false } },
    );
    await new Promise((resolve) => setImmediate(resolve));
    assert.equal(handlers.size, 0);
    assert.equal(api.Voice.volume, 0.25);
    assert.deepEqual(trace, [
      [1, 5],
      ['payload', 'item', 3],
      [189, 220, 222],
      ['tick'],
      ['unknown'],
      ['done'],
    ]);
  },
);
