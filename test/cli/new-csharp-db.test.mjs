import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test, { after } from 'node:test';
import vm from 'node:vm';
import { buildCSharp } from '../../src/cli/csharp.mjs';
import { DEFAULT_ENGINE, generateProject } from '../../src/cli/scaffold.mjs';
import { CLI_DIR, cleanupTempDirs, tempDir, writeFiles } from './helpers.mjs';

after(cleanupTempDirs);

test(
  'C# database example opens, binds visit keys, handles disconnects and closes its pool',
  {
    skip: process.env.VARION_TEST_CSHARP !== '1' && 'Set VARION_TEST_CSHARP=1 with the .NET 10 SDK',
  },
  async () => {
    const root = tempDir();
    generateProject({
      dir: root,
      name: 'visits',
      title: 'Visits',
      engine: DEFAULT_ENGINE,
      port: 7788,
      csharp: true,
      db: true,
      sdkDir: CLI_DIR,
    });
    // Keep the compiled C# real. Stub the package bundler and driver so the
    // test needs neither an npm install in the generated project nor a DB.
    writeFiles(root, {
      'node_modules/esbuild/package.json': '{"name":"esbuild","version":"0.28.2"}',
      'node_modules/esbuild/index.js': `
      const assert = require('node:assert/strict');
      exports.build = async ({ platform, format, bundle, write, stdin }) => {
        assert.deepEqual([platform,format,bundle,write], ['node','cjs',true,false]);
        return { outputFiles: [{ text: 'const require = loadDriver;\\n' + stdin.contents }] };
      };
    `,
    });
    const resourceDir = path.join(root, 'bundle');
    await buildCSharp({
      root,
      part: 'server',
      entry: path.join(root, 'src/server/Main.cs'),
      resourceDir,
    });
    const script = fs.readFileSync(path.join(resourceDir, 'server/index.js'), 'utf8');
    const events = {},
      messages = [],
      errors = [],
      queries = [];
    let total = 0,
      opens = 0,
      closes = 0,
      offline = false;
    const pool = {
      async query(sql) {
        assert.equal(sql, 'SELECT 1');
      },
      async execute(sql, args) {
        queries.push([sql, ...args]);
        if (offline) throw new Error('test database unavailable');
        if (sql.startsWith('INSERT INTO visits')) {
          total++;
          return [];
        }
        return [[{ total }]];
      },
      async end() {
        closes++;
      },
    };
    const env = {
      DB_HOST: 'db.test.invalid',
      DB_PORT: '3355',
      DB_USER: 'test',
      DB_NAME: 'visits',
      DB_PASSWORD: 'mock-only',
    };
    const sandbox = {
      process: { env },
      loadDriver(name) {
        assert.equal(name, 'mysql2/promise');
        return {
          createPool(options) {
            opens++;
            assert.equal(options.host, env.DB_HOST);
            assert.equal(options.port, 3355);
            assert.equal(options.user, env.DB_USER);
            assert.equal(options.database, env.DB_NAME);
            assert.equal(options.password, env.DB_PASSWORD);
            return pool;
          },
        };
      },
      varion: {
        on(name, callback) {
          events[name] = callback;
        },
        onClient() {},
        log() {},
        logError(message) {
          errors.push(message);
        },
        emitClient(player, event, text) {
          messages.push(text);
        },
      },
    };
    vm.runInNewContext(script, sandbox, {
      timeout: 5000,
      contextCodeGeneration: { strings: false, wasm: false },
    });
    const player = { name: "O'Neil", id: 12, valid: true, isReady: true, spawn() {} };
    await events.resourceStart(false);
    await events.playerReady(player);
    await events.playerReady(player);
    const pending = events.playerReady(player);
    player.valid = false;
    await pending;
    assert.deepEqual(errors, []);
    assert.deepEqual(messages, ["Welcome, O'Neil!", "Welcome back, O'Neil! Visit 2."]);
    assert.equal(queries.length, 6);
    assert.deepEqual(queries.slice(0, 2), [
      [
        'INSERT INTO visits (player, total) VALUES (?, 1) ON DUPLICATE KEY UPDATE total = total + 1',
        player.name,
      ],
      ['SELECT total FROM visits WHERE player = ?', player.name],
    ]);
    player.valid = true;
    offline = true;
    await events.playerReady(player);
    assert.equal(errors.length, 1);
    assert.equal(messages.at(-1), "Welcome, O'Neil!");
    await events.resourceStop();
    await events.resourceStop();
    assert.equal(opens, 1);
    assert.equal(closes, 1);
  },
);
