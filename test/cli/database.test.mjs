import assert from 'node:assert/strict';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import test, { after } from 'node:test';
import { loadDotenv, loadProject } from '../../src/cli/config.mjs';
import {
  createManagedDatabase,
  ensureDatabaseRunning,
  foreignServer,
  noticeSeedChange,
  runningPort,
  sqlClient,
  stopManagedDb,
} from '../../src/cli/database.mjs';
import { createMemoryOutput } from '../../src/cli/output.mjs';
import { toolsDir } from '../../src/cli/paths.mjs';
import { cleanupTempDirs, tempDir, writeFiles } from './helpers.mjs';

after(cleanupTempDirs);

const WINDOWS = process.platform === 'win32';
const MARIADB = path.join('tools', 'mariadb-11.8.9-winx64', 'bin');
// varion sets up MariaDB on Windows alone, and a test does not download it
const onWindows = { skip: !WINDOWS && 'varion sets up MariaDB only on Windows' };
const withMariaDb = {
  skip:
    !fs.existsSync(path.join(toolsDir(), '..', MARIADB, 'mariadbd.exe')) &&
    'varion has not installed MariaDB on this computer',
};

const toml = (port) => `
[project]
name = "city"

[engine]
version = "1.0.97"

[database]
port = ${port}
seed = "db/seed.sql"
`;
const SEED = 'CREATE TABLE players (id INT);\n';

function project(files = {}, port = 3317) {
  const root = path.join(tempDir(), 'city');
  writeFiles(root, { 'varion.toml': toml(port), 'db/seed.sql': SEED, ...files });
  return loadProject(root);
}

async function listen() {
  const server = net.createServer((socket) => socket.on('error', () => {}).end('not a database'));
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  return { port: server.address().port, close: () => new Promise((done) => server.close(done)) };
}

async function freePort() {
  const { port, close } = await listen();
  await close();
  return port;
}

const said = (output, type) =>
  output
    .events()
    .filter((event) => event.type === type)
    .map((event) => event.text);

test('a change of the seed file after the database was made is told once', () => {
  const loaded = project({ '.varion/db/managed.json': '{ "port": 3317 }' });
  const seed = path.join(loaded.root, 'db', 'seed.sql');
  const notice = () => {
    const output = createMemoryOutput();
    noticeSeedChange(loaded, output);
    return said(output, 'warn');
  };
  // a database of an older varion: nobody knows which file it was filled from
  assert.deepEqual(notice(), []);
  fs.writeFileSync(seed, SEED.replace(/\n/g, '\r\n'));
  assert.deepEqual(notice(), []);

  fs.appendFileSync(seed, 'CREATE TABLE cars (id INT);\n');
  assert.deepEqual(notice(), [
    `${path.join('db', 'seed.sql')} has changed, but it runs only when a database is made. Create a new table at the start of the game mode with CREATE TABLE IF NOT EXISTS, or run the query in varion db shell`,
  ]);
  assert.deepEqual(notice(), []);
  fs.rmSync(seed);
  assert.deepEqual(notice(), []);

  // made without a seed file, which came later
  writeFiles(loaded.root, {
    '.varion/db/managed.json': '{ "port": 3317, "seedSha256": null }',
    'db/seed.sql': SEED,
  });
  assert.equal(notice().length, 1);
  assert.equal(notice().length, 0);
});

test('a database that does not answer comes with what to do', onWindows, async () => {
  const port = await freePort();
  const env = `DB_HOST=127.0.0.1\nDB_PORT=${port}\nDB_USER=city\nDB_PASSWORD=x\n`;
  const reason = async (loaded) => {
    const { values } = loadDotenv(loaded.root);
    const error = await ensureDatabaseRunning(loaded, values, createMemoryOutput()).then(
      () => null,
      (thrown) => thrown,
    );
    return error.message;
  };
  assert.equal(
    await reason(project({ '.env': env }, port)),
    `database 127.0.0.1:${port} does not answer: .varion/db has no project database. Put a copy of this folder back, or, without a copy, rename .env and run varion dev: it makes a new empty database and a new .env, and you move your own lines into it`,
  );
  const managed = '{ "port": 3317, "database": "city", "user": "city" }';
  assert.equal(
    await reason(project({ '.env': env, '.varion/db/managed.json': managed })),
    `database 127.0.0.1:${port} does not answer: .env names another database than the one of the project, 127.0.0.1:3317. Correct DB_HOST and DB_PORT there or start your own database`,
  );
});

test('something else on the port is neither used nor stopped', onWindows, async (t) => {
  const stranger = await listen();
  t.after(stranger.close);
  const home = tempDir();
  // the client is there, but nobody on the port lets it in
  writeFiles(
    path.join(home, MARIADB),
    Object.fromEntries(
      ['mariadb.exe', 'mariadbd.exe', 'mariadb-install-db.exe'].map((name) => [name, '']),
    ),
  );
  const { VARION_HOME } = process.env;
  process.env.VARION_HOME = home;
  t.after(() => {
    if (VARION_HOME === undefined) delete process.env.VARION_HOME;
    else process.env.VARION_HOME = VARION_HOME;
  });
  const { port } = stranger;
  const env = `DB_HOST=127.0.0.1\nDB_PORT=${port}\nDB_USER=city\nDB_PASSWORD=x\n`;
  const loaded = project(
    {
      '.env': env,
      '.varion/db/managed.json': JSON.stringify({ port, database: 'city', user: 'city' }),
      '.varion/db/root.cnf': `[client]\nuser=root\npassword=x\nhost=127.0.0.1\nport=${port}\n`,
    },
    port,
  );
  const message = `127.0.0.1:${port} answers, but it is not the database of this project (${loaded.paths.dbData}). Write another [database] port in varion.toml and run varion dev. If it is a MariaDB that you installed yourself, write managed = false in [database]`;
  const output = createMemoryOutput();
  await assert.rejects(ensureDatabaseRunning(loaded, loadDotenv(loaded.root).values, output), {
    message,
  });
  await assert.rejects(stopManagedDb(loaded, output), { message });
  assert.equal(await foreignServer(loaded, port), message);
  assert.deepEqual(output.events(), []);

  fs.appendFileSync(path.join(loaded.root, 'varion.toml'), 'managed = false\n');
  const { values } = loadDotenv(loaded.root);
  assert.equal((await ensureDatabaseRunning(loadProject(loaded.root), values, output)).port, port);
});

// Projects with a real database, which stops when the test ends.
function databases(t) {
  const made = [];
  t.after(async () => {
    for (const loaded of made) await stopManagedDb(loaded, createMemoryOutput()).catch(() => {});
  });
  const open = (root) => {
    const loaded = loadProject(root);
    made.push(loaded);
    return loaded;
  };
  const create = (loaded) =>
    createManagedDatabase(loaded, createMemoryOutput(), {
      envFile: path.join(loaded.root, '.env'),
    });
  const start = async (loaded) => {
    const output = createMemoryOutput();
    const { values } = loadDotenv(loaded.root);
    await ensureDatabaseRunning(loaded, values, output);
    return { values, warnings: said(output, 'warn') };
  };
  return { open, create, start };
}

test('a real database is seeded once, and a copy has its own', withMariaDb, async (t) => {
  const { open, create, start } = databases(t);
  // a mistake in the seed file leaves no half of its tables behind
  const port = await freePort();
  const broken = `${SEED}CREATE TABEL cars (id INT);\n`;
  const files = { 'db/seed.sql': broken, '.env.example': 'DATABASE_URL=\n' };
  const original = open(project(files, port).root);
  await assert.rejects(create(original), /seed\.sql did not load into city/);
  writeFiles(original.root, { 'db/seed.sql': broken.replace('TABEL', 'TABLE') });
  await create(original);
  const client = sqlClient(
    path.join(toolsDir(), '..', MARIADB),
    path.join(original.paths.db, 'root.cnf'),
  );
  assert.match(client.run(['-N', '-e', 'SHOW TABLES IN city']).stdout, /^cars\s+players\s*$/);
  assert.deepEqual((await start(original)).warnings, []);

  const copyRoot = `${original.root} copy`;
  fs.cpSync(original.root, copyRoot, { recursive: true });
  await assert.rejects(start(loadProject(copyRoot)), {
    message: `127.0.0.1:${port} is the database of another project, ${original.paths.dbData}. The database of this one is in ${path.join(copyRoot, '.varion', 'db', 'data')}. Write another [database] port in varion.toml and run varion dev`,
  });
  await assert.rejects(stopManagedDb(loadProject(copyRoot), createMemoryOutput()));
  assert.equal(await runningPort(original), port);

  // my.ini of the copy still names the folder of the original
  const copyPort = await freePort();
  fs.writeFileSync(path.join(copyRoot, 'varion.toml'), toml(copyPort));
  const copy = open(copyRoot);
  const { values } = await start(copy);
  assert.equal(values.DB_PORT, String(copyPort));
  assert.match(values.DATABASE_URL, new RegExp(`@127\\.0\\.0\\.1:${copyPort}/city$`));
  assert.deepEqual(loadDotenv(copyRoot).values, values);
  assert.equal(await runningPort(copy), copyPort);
  assert.equal(await runningPort(original), port);
});

test(
  'the project knows its own database without a login, and that of another one',
  withMariaDb,
  async (t) => {
    const { open, create, start } = databases(t);
    const port = await freePort();
    const original = open(project({}, port).root);
    await create(original);

    // a copy that came with .env and without .varion
    const copyRoot = `${original.root} copy`;
    const filter = (file) => !file.includes('.varion');
    fs.cpSync(original.root, copyRoot, { recursive: true, filter });
    await assert.rejects(start(loadProject(copyRoot)), {
      message: `127.0.0.1:${port} is the database of another project, ${original.paths.dbData}. To give this project its own, write another [database] port in varion.toml, rename .env and run varion dev. If the projects share it on purpose, write managed = false in [database]`,
    });
    fs.appendFileSync(path.join(copyRoot, 'varion.toml'), 'managed = false\n');
    await start(loadProject(copyRoot));

    // the owner logs in as somebody whom varion did not make
    const env = path.join(original.root, '.env');
    fs.writeFileSync(env, fs.readFileSync(env, 'utf8').replace(/^DB_USER=.*/m, 'DB_USER=kate'));
    await start(original);
    await stopManagedDb(original, createMemoryOutput());
    await start(original);
    assert.equal(await runningPort(original), port);

    // the root password was changed in the database, and root.cnf has the old one
    const rootCnf = path.join(original.paths.db, 'root.cnf');
    const login = fs.readFileSync(rootCnf, 'utf8');
    fs.writeFileSync(rootCnf, login.replace(/^password=.*/m, 'password=old'));
    try {
      await start(original);
      assert.equal(await runningPort(original), port);
    } finally {
      fs.writeFileSync(rootCnf, login);
    }
  },
);
