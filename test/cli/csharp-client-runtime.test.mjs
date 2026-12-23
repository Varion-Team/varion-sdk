import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test, { after } from 'node:test';
import vm from 'node:vm';
import { buildCSharp } from '../../src/cli/csharp.mjs';
import { cleanupTempDirs, tempDir } from './helpers.mjs';

after(cleanupTempDirs);

test(
  'C# rebuilds a source restored with an older timestamp',
  {
    skip: process.env.VARION_TEST_CSHARP !== '1' && 'Set VARION_TEST_CSHARP=1 with the .NET 10 SDK',
  },
  async () => {
    const root = tempDir();
    const entry = path.join(root, 'src', 'client', 'Main.cs');
    const resourceDir = path.join(root, 'bundle');
    fs.mkdirSync(path.dirname(entry), { recursive: true });
    const previous = new Date('2020-01-01T00:00:00Z');
    const logs = [];
    for (const tag of ['original', 'restored']) {
      fs.writeFileSync(
        entry,
        `public static partial class Program {
      static void Start(dynamic varion, dynamic natives) => varion.log("${tag}");
    }`,
      );
      if (tag === 'restored') fs.utimesSync(entry, previous, previous);
      await buildCSharp({ root, part: 'client', entry, resourceDir });
      const script = fs.readFileSync(path.join(resourceDir, 'client', 'index.js'), 'utf8');
      vm.runInNewContext(
        script,
        { varion: { log: (text) => logs.push(text) } },
        { timeout: 5000, contextCodeGeneration: { strings: false, wasm: false } },
      );
    }
    assert.deepEqual(logs, ['original', 'restored']);
  },
);

test(
  'C# client omits the library only for plain JS handlers',
  {
    skip: process.env.VARION_TEST_CSHARP !== '1' && 'Set VARION_TEST_CSHARP=1 with the .NET 10 SDK',
  },
  async () => {
    const root = tempDir();
    const entry = path.join(root, 'src', 'client', 'Main.cs');
    const resourceDir = path.join(root, 'bundle');
    fs.mkdirSync(path.dirname(entry), { recursive: true });
    const compile = async (fields, code) => {
      fs.writeFileSync(
        entry,
        `using System;
using System.Collections.Generic;
public static partial class Program
{
    ${fields}
    static void Start(dynamic varion, dynamic natives)
    {
        varion.onRpc("echo", (Func<int, int>)(id => id));
        ${code}
    }
}
`,
      );
      await buildCSharp({ root, part: 'client', entry, resourceDir });
      return fs.readFileSync(path.join(resourceDir, 'client', 'index.js'), 'utf8');
    };
    const logs = [];
    const handlers = new Map();
    const api = Object.freeze({
      onRpc(name, callback) {
        handlers.set(name, callback);
      },
      log(message) {
        logs.push(message);
      },
    });
    const realm = vm.createContext(
      { varion: api },
      { codeGeneration: { strings: false, wasm: false } },
    );
    const load = (code, expected) => {
      handlers.clear();
      vm.runInContext(code, realm, { timeout: 5000 });
      assert.equal(handlers.get('echo')(42), 42);
      assert.deepEqual(logs.splice(0), [expected]);
      assert.equal(
        vm.runInContext('typeof Program + typeof Transpose', realm),
        'undefinedundefined',
      );
    };
    const plain = await compile('', 'varion.log("Привет из игры!");');
    assert.ok(
      Buffer.byteLength(plain) < 16 * 1024,
      'plain client unexpectedly includes the runtime',
    );
    load(plain, 'Привет из игры!');
    const library = await compile('', 'var ids = new List<int> { 42 }; varion.log(ids[0]);');
    load(library, 42);
    const state = await compile('static int Starts = 4;', 'varion.log(++Starts);');
    load(state, 5);
    load(state, 5);
    load(plain, 'Привет из игры!');
  },
);
