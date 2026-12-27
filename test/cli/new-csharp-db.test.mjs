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
    // the solution of the project names the file this build has made
    assert.ok(fs.existsSync(path.join(root, '.varion/csharp/server/VarionScript.csproj')));
    assert.match(
      fs.readFileSync(path.join(root, 'visits.slnx'), 'utf8'),
      /"\.varion\/csharp\/server\/VarionScript\.csproj"/,
    );
    const script = fs.readFileSync(path.join(resourceDir, 'server/index.js'), 'utf8');
    const events = {},
      messages = [],
      errors = [],
      warnings = [],
      timers = [],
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
        CloudAuthResult: { Success: 0 },
        on(name, callback) {
          events[name] = callback;
        },
        onClient() {},
        setTimeout(callback) {
          timers.push(callback);
        },
        log() {},
        logWarning(message) {
          warnings.push(message);
        },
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
    const spawned = [];
    const player = {
      name: "O'Neil",
      id: 12,
      ip: '::ffff:127.0.0.1',
      cloudAuthResult: 1,
      cloudID: '',
      valid: true,
      isReady: true,
      spawn: (...at) => spawned.push(JSON.stringify(at)),
    };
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
        'INSERT INTO visits (account, total) VALUES (?, 1) ON DUPLICATE KEY UPDATE total = total + 1',
        "local:O'Neil",
      ],
      ['SELECT total FROM visits WHERE account = ?', "local:O'Neil"],
    ]);
    // A verified account is the key from anywhere; without one nothing is saved.
    player.valid = true;
    Object.assign(player, { ip: '::ffff:203.0.113.7', cloudAuthResult: 0, cloudID: 'account' });
    await events.playerReady(player);
    assert.equal(queries.at(-1)[1], 'account');
    const saved = queries.length;
    player.cloudAuthResult = 2;
    await events.playerReady(player);
    assert.equal(queries.length, saved);
    assert.equal(warnings.length, 1);
    assert.equal(messages.at(-1), "Welcome, O'Neil!");
    player.cloudAuthResult = 0;

    // A killed player comes back unless they left or already live again.
    const before = spawned.length;
    for (const after of [{ isDead: true }, { isDead: false }, { isDead: true, valid: false }]) {
      events.playerDeath(player, null, 0);
      Object.assign(player, after);
      timers.shift()();
    }
    assert.equal(spawned.length, before + 1);
    assert.equal(new Set(spawned).size, 1);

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
