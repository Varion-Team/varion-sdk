import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { t } from '../i18n/index.mjs';
import {
  ensureDir,
  readText,
  removeTree,
  renameWithRetry,
  sha256,
  sleep,
  toPosix,
  tryReadJson,
  tryRemoveTree,
  writeJsonAtomic,
} from '../shared/fs.mjs';
import { download } from '../shared/http.mjs';
import { isAlive } from '../shared/process.mjs';
import { extractZip } from '../shared/zip.mjs';
import { parseDotenv, stringifyDotenv } from './config.mjs';
import { reachable, tcpPortFree, waitReachable } from './net.mjs';
import { CliError, downloadProgress } from './output.mjs';
import { toolsDir } from './paths.mjs';
import { runProgram } from './proc.mjs';

const MARIADB = Object.freeze({
  version: '11.8.9',
  // from sha256sums.txt next to the archive
  sha256: '830c46727d9278eae212ae3eca44eeb9e71b2a68704e95f344a64fba7b1963f5',
  url: 'https://archive.mariadb.org/mariadb-11.8.9/winx64-packages/mariadb-11.8.9-winx64.zip',
});

const VERIFIED = '.varion-verified';

const THIS_COMPUTER = ['127.0.0.1', 'localhost'];

const DB_ENV_ALIASES = {
  host: ['DB_HOST', 'DATABASE_HOST', 'MYSQL_HOST'],
  port: ['DB_PORT', 'DATABASE_PORT', 'MYSQL_PORT'],
  name: ['DB_DATABASE', 'DB_NAME', 'DATABASE_NAME', 'MYSQL_DATABASE'],
  user: ['DB_USERNAME', 'DB_USER', 'DATABASE_USER', 'MYSQL_USER'],
  password: ['DB_PASSWORD', 'DB_PASS', 'DATABASE_PASSWORD', 'MYSQL_PASSWORD'],
  url: ['DATABASE_URL'],
};
const DEFAULT_DB_KEYS = {
  host: 'DB_HOST',
  port: 'DB_PORT',
  name: 'DB_NAME',
  user: 'DB_USER',
  password: 'DB_PASSWORD',
  url: null,
};

export function databaseEnvKeys(database, sample = {}) {
  const keys = {};
  for (const field of Object.keys(DEFAULT_DB_KEYS)) {
    keys[field] =
      database?.env?.[field] ||
      DB_ENV_ALIASES[field].find((key) => key in sample) ||
      DEFAULT_DB_KEYS[field];
  }
  return keys;
}

const randomSecret = () => crypto.randomBytes(18).toString('base64url');

const markerFile = (project) => path.join(project.paths.db, 'managed.json');
const rootCnfOf = (project) => path.join(project.paths.db, 'root.cnf');

export function managedState(project) {
  const marker = tryReadJson(markerFile(project), null);
  return marker ? { ...marker, dataDir: project.paths.dbData, rootCnf: rootCnfOf(project) } : null;
}

function remember(project, changes) {
  const file = markerFile(project);
  writeJsonAtomic(file, { ...tryReadJson(file, {}), ...changes });
}

// Replaces the values of these keys in a file of key=value lines, the other lines stay. Says
// whether the file is another one now.
function setValues(file, values) {
  const before = readText(file);
  let text = before;
  for (const [key, value] of Object.entries(values))
    text = text.replace(new RegExp(`^${key}\\s*=.*$`, 'gm'), () => `${key}=${value}`);
  if (text === before) return false;
  fs.writeFileSync(file, text, 'utf8');
  return true;
}

// ---- MariaDB, once per computer ----

const mariaDbDir = (env) => path.join(toolsDir(env), `mariadb-${MARIADB.version}-winx64`);

function installedMariaDb(env = process.env) {
  const bin = path.join(mariaDbDir(env), 'bin');
  const programs = ['mariadbd.exe', 'mariadb-install-db.exe'];
  return programs.every((name) => fs.existsSync(path.join(bin, name))) ? bin : null;
}

export async function ensureMariaDb(output, { env = process.env } = {}) {
  if (process.platform !== 'win32') {
    throw new CliError(
      t('varion sets up MariaDB only on Windows for now: put your own database in .env'),
    );
  }
  const installed = installedMariaDb(env);
  if (installed) return installed;
  const dir = mariaDbDir(env);
  const bin = path.join(dir, 'bin');
  output.info(
    t('database: downloading MariaDB {version} ({url})', {
      version: MARIADB.version,
      url: MARIADB.url,
    }),
  );
  const label = `MariaDB ${MARIADB.version}`;
  const archive = `${dir}.download-${process.pid}.zip`;
  const staging = `${dir}.download-${process.pid}`;
  ensureDir(toolsDir(env));
  fs.rmSync(archive, { force: true });
  removeTree(staging);
  try {
    const { sha256 } = await download(MARIADB.url, archive, {
      what: label,
      onProgress: downloadProgress(output, MARIADB.url, label),
    });
    if (sha256 !== MARIADB.sha256) {
      throw new CliError(
        t('the MariaDB {version} archive does not match its pinned SHA-256 ({sha256})', {
          version: MARIADB.version,
          sha256,
        }),
      );
    }
    await extractZip(archive, staging, { windowsSeparators: true });
    if (!fs.existsSync(path.join(staging, 'bin', 'mariadbd.exe')))
      throw new CliError(t('the MariaDB archive has no bin\\mariadbd.exe'));
    fs.writeFileSync(
      path.join(staging, VERIFIED),
      `${JSON.stringify({ ...MARIADB, verifiedAt: new Date().toISOString() }, null, 2)}\n`,
    );
    if (fs.existsSync(path.join(bin, 'mariadbd.exe'))) {
      // another varion unpacked it meanwhile
      removeTree(staging);
    } else {
      removeTree(dir);
      await renameWithRetry(staging, dir);
    }
  } catch (error) {
    tryRemoveTree(staging);
    throw error;
  } finally {
    tryRemoveTree(archive);
  }
  output.info(
    t('database: MariaDB {version} checked (SHA-256) and installed in {dir}', {
      version: MARIADB.version,
      dir,
    }),
  );
  return bin;
}

// ---- the managed server ----

function clientArgs(rootCnf, args) {
  // mariadb takes --defaults-extra-file only as the first argument
  return [`--defaults-extra-file=${rootCnf}`, ...args];
}

function sqlClient(bin, rootCnf) {
  const exe = path.join(bin, 'mariadb.exe');
  return {
    run(args, input) {
      return runProgram(exe, clientArgs(rootCnf, args), { input });
    },
    file(args, file) {
      return new Promise((resolve) => {
        const child = spawn(exe, clientArgs(rootCnf, args), {
          windowsHide: true,
          stdio: ['pipe', 'pipe', 'pipe'],
        });
        let stderr = '';
        child.stderr.setEncoding('utf8').on('data', (text) => (stderr += text));
        child.stdout.resume();
        child.on('error', (error) => resolve({ code: -1, stderr: error.message }));
        child.on('close', (code) => resolve({ code: code ?? -1, stderr }));
        fs.createReadStream(file)
          .on('error', (error) => {
            stderr += error.message;
            child.stdin.end();
          })
          .pipe(child.stdin);
      });
    },
  };
}

// A path from the settings of the server that answers, null when it does not let us in.
function serverPath(setting, args, options) {
  const query = ['--connect-timeout=5', '-N', '-B', '-r', '-e', `SELECT @@${setting}`];
  const exe = path.join(installedMariaDb(), 'mariadb.exe');
  const asked = runProgram(exe, [...args, ...query], options);
  return asked.code === 0 ? path.resolve(asked.stdout.trim()) : null;
}

function sameFolder(one, other) {
  const real = (dir) => (fs.existsSync(dir) ? fs.realpathSync.native(dir) : dir);
  return path.relative(real(one), real(other)) === '';
}

// MariaDB keeps its files for itself while it runs.
function isRunning(project) {
  try {
    fs.closeSync(fs.openSync(path.join(project.paths.dbData, 'ibdata1'), 'r+'));
    return false;
  } catch (error) {
    return error.code === 'EBUSY';
  }
}

// Whose server answers on the port, null when nobody does. A copy of the project, or another
// project, may name the same port: only the data folder tells.
async function serverOn(project, port) {
  if (!installedMariaDb() || !(await reachable('127.0.0.1', port))) return null;
  const folder = serverPath('datadir', clientArgs(rootCnfOf(project), [`--port=${port}`]));
  // it may be our own server with another root password by now
  if (folder ? sameFolder(folder, project.paths.dbData) : isRunning(project)) return { own: true };
  const params = { port, folder, own: project.paths.dbData };
  return {
    own: false,
    text: folder
      ? t(
          '127.0.0.1:{port} is the database of another project, {folder}. The database of this one is in {own}. Write another [database] port in varion.toml and run varion dev',
          params,
        )
      : t(
          '127.0.0.1:{port} answers, but it is not the database of this project ({own}). Write another [database] port in varion.toml and run varion dev. If it is a MariaDB that you installed yourself, write managed = false in [database]',
          params,
        ),
  };
}

// Says what answers on the port instead of the project's own server; null when nothing does.
export async function foreignServer(project, port) {
  return (await serverOn(project, port))?.text ?? null;
}

// The port of the project's own server, null when it does not run. After a change of
// [database] port it is the old one until the server is stopped. A server of somebody else in
// its place is an error: it is neither used nor stopped.
export async function runningPort(project) {
  const { port } = project.config.database;
  for (const tried of new Set([managedState(project)?.port ?? port, port])) {
    const server = await serverOn(project, tried);
    if (server?.own) return tried;
    if (server && tried === port) throw new CliError(server.text);
  }
  return null;
}

async function runOwnServer(project, bin, output) {
  const { port } = project.config.database;
  const running = await runningPort(project);
  if (running === port) return;
  if (running) {
    throw new CliError(
      t(
        'the project database still runs on 127.0.0.1:{running}. Stop it with varion db stop and run varion dev: it starts on port {port}, as [database] port says',
        { running, port },
      ),
    );
  }
  output.info(
    t('the project database is not running; starting it ({dir})', {
      dir: path.relative(project.root, project.paths.dbData),
    }),
  );
  await startOwnServer(project, bin, output);
}

async function startOwnServer(project, bin, output) {
  const { dbData: dataDir } = project.paths;
  const { port } = project.config.database;
  // the project may have been moved or copied, and [database] port changed
  setValues(path.join(dataDir, 'my.ini'), { datadir: toPosix(dataDir), port });
  setValues(rootCnfOf(project), { port });
  const exe = path.join(bin, 'mariadbd.exe');
  const defaults = `--defaults-file=${path.join(dataDir, 'my.ini')}`;
  const quote = (text) => `'${String(text).replace(/'/g, "''")}'`;
  // Start-Process puts it outside our process tree, so it outlives varion dev
  const started = runProgram('powershell.exe', [
    '-NoProfile',
    '-NonInteractive',
    '-Command',
    `(Start-Process -FilePath ${quote(exe)} -ArgumentList ${quote(`"${defaults}"`)} -WindowStyle Hidden -PassThru).Id`,
  ]);
  const pid = Number(started.stdout.trim());
  if (started.code !== 0 || !Number.isInteger(pid) || pid <= 0) {
    throw new CliError(
      t('mariadbd did not start: {reason}', { reason: (started.stderr || started.stdout).trim() }),
    );
  }
  const alive = () => isAlive(pid);
  if (!(await waitReachable('127.0.0.1', port, { timeoutMs: 60000, alive }))) {
    throw new CliError(
      t('the project database did not answer on 127.0.0.1:{port} (MariaDB log: {log})', {
        port,
        log: path.join(dataDir, '*.err'),
      }),
    );
  }
  const text = t('project database started on 127.0.0.1:{port} (mariadbd, PID {pid})', {
    port,
    pid,
  });
  output.event(
    'database',
    { managed: true, started: true, port, pid },
    `[${output.prefix}] ${text}`,
  );
}

function quoteIdent(name) {
  return `\`${String(name).replace(/`/g, '``')}\``;
}

async function tablesIn(client, database) {
  const result = client.run([
    '-N',
    '-B',
    '-e',
    `SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = '${database}'`,
  ]);
  if (result.code !== 0) {
    throw new CliError(
      t('database: cannot list the tables ({reason})', { reason: result.stderr.trim() }),
    );
  }
  return Number(result.stdout.trim() || 0);
}

// Line endings do not count: git may change them.
function seedHash(seed) {
  if (!seed || !fs.existsSync(seed)) return null;
  return sha256(fs.readFileSync(seed, 'utf8').replace(/\r\n/g, '\n'));
}

// [database] seed fills a new database only. Its later change is told once; for a database that
// an older varion made, the file as it is now is the start of the count.
export function noticeSeedChange(project, output) {
  const { seed } = project.config.database;
  const { seedSha256: known } = managedState(project);
  const seedSha256 = seedHash(seed);
  if (!seedSha256 || seedSha256 === known) return;
  remember(project, { seedSha256 });
  if (known === undefined) return;
  output.warn(
    t(
      '{file} has changed, but it runs only when a database is made. Create a new table at the start of the game mode with CREATE TABLE IF NOT EXISTS, or run the query in varion db shell',
      { file: path.relative(project.root, seed) },
    ),
  );
}

async function seedDatabase(client, database, seed, output) {
  if (!seed) return false;
  if (!fs.existsSync(seed)) {
    throw new CliError(
      t('[database] seed: no file {file} to fill the new database from', { file: seed }),
    );
  }
  const file = path.basename(seed);
  const loaded = await client.file([database], seed);
  if (loaded.code !== 0) {
    // the database was empty before: the corrected file has to load from its start next time
    client.run(['-e', `DROP DATABASE ${quoteIdent(database)}`]);
    throw new CliError(
      t('database: {file} did not load into {database} ({reason})', {
        file,
        database,
        reason: loaded.stderr.trim(),
      }),
    );
  }
  output.info(t('database: {database} filled from {file}', { database, file }));
  return true;
}

// A fresh MariaDB data folder for the project, with its root password in root.cnf.
async function installDatabase(project, output, { bin, rootCnf }) {
  const { db: dbDir, dbData: dataDir } = project.paths;
  const { port } = project.config.database;
  if (!(await tcpPortFree('127.0.0.1', port))) {
    throw new CliError(
      t('port {port} is taken: give the project database another one in [database] port', {
        port,
      }),
    );
  }
  output.info(
    t('database: creating a new one in {dir} (127.0.0.1:{port})', {
      dir: path.relative(project.root, dataDir),
      port,
    }),
  );
  const rootPassword = randomSecret();
  removeTree(dataDir);
  ensureDir(dbDir);
  const install = runProgram(path.join(bin, 'mariadb-install-db.exe'), [
    `--datadir=${dataDir}`,
    `--port=${port}`,
    `--password=${rootPassword}`,
  ]);
  if (install.code !== 0)
    throw new CliError(`mariadb-install-db: ${(install.stderr || install.stdout).trim()}`);
  // this computer only: nobody from the network, no firewall prompt
  fs.appendFileSync(path.join(dataDir, 'my.ini'), '\n[mysqld]\nbind-address=127.0.0.1\n');
  fs.writeFileSync(
    rootCnf,
    `[client]\nuser=root\npassword=${rootPassword}\nhost=127.0.0.1\nport=${port}\n`,
    { mode: 0o600 },
  );
}

// The project's database and its user, with a new password every time.
function createSchema(client, database) {
  const password = randomSecret();
  const name = quoteIdent(database.name);
  const statements = [`CREATE DATABASE IF NOT EXISTS ${name} CHARACTER SET utf8mb4`];
  for (const user of [`'${database.user}'@'localhost'`, `'${database.user}'@'127.0.0.1'`]) {
    statements.push(
      `CREATE USER IF NOT EXISTS ${user} IDENTIFIED BY '${password}'`,
      `ALTER USER ${user} IDENTIFIED BY '${password}'`,
      `GRANT ALL PRIVILEGES ON ${name}.* TO ${user}`,
    );
  }
  const setup = client.run(['-e', statements.join('; ')]);
  if (setup.code !== 0) {
    throw new CliError(t('database: setup failed ({reason})', { reason: setup.stderr.trim() }));
  }
  return password;
}

// .env with the database of this computer, on top of what .env.example lists.
function writeDatabaseEnv(project, envFile, password) {
  const { database } = project.config;
  const { port, name, user } = database;
  const example = path.join(project.root, '.env.example');
  const values = fs.existsSync(example) ? parseDotenv(fs.readFileSync(example, 'utf8')) : {};
  const keys = databaseEnvKeys(database, values);
  Object.assign(values, {
    [keys.host]: '127.0.0.1',
    [keys.port]: String(port),
    [keys.name]: name,
    [keys.user]: user,
    [keys.password]: password,
  });
  if (keys.url) values[keys.url] = `mysql://${user}:${password}@127.0.0.1:${port}/${name}`;
  const header = [
    t('Written by varion: the project database is in .varion/db (MariaDB, this computer only).'),
    t('The passwords work on this computer only; this file stays out of git.'),
  ].join('\n');
  fs.writeFileSync(envFile, stringifyDotenv(values, { header }), 'utf8');
  return values;
}

export async function createManagedDatabase(project, output, { envFile }) {
  const { database } = project.config;
  const { dbData: dataDir } = project.paths;
  const { port } = database;
  const bin = await ensureMariaDb(output);
  const rootCnf = rootCnfOf(project);
  const isNew = !fs.existsSync(path.join(dataDir, 'mysql'));
  if (isNew) await installDatabase(project, output, { bin, rootCnf });
  if (!fs.existsSync(rootCnf)) {
    throw new CliError(
      t(
        'database: {file} (the root password) is missing: put it back from a copy, or delete .varion/db to start over with an empty database',
        { file: rootCnf },
      ),
    );
  }
  if (isNew) await startOwnServer(project, bin, output);
  else await runOwnServer(project, bin, output);
  // from now on varion db stop knows the server, even if the seed file does not load
  remember(project, {
    port,
    database: database.name,
    user: database.user,
    mariadb: MARIADB.version,
    createdAt: new Date().toISOString(),
  });
  const client = sqlClient(bin, rootCnf);
  const password = createSchema(client, database);
  const seeded =
    (await tablesIn(client, database.name)) === 0 &&
    (await seedDatabase(client, database.name, database.seed, output));
  if (isNew || seeded) remember(project, { seedSha256: seedHash(database.seed) });
  if (!isNew && !seeded) {
    output.info(
      t('database: the data in {dir} stays, only the password is new', {
        dir: path.relative(project.root, dataDir),
      }),
    );
  }
  const values = writeDatabaseEnv(project, envFile, password);
  const text = t('database ready, {file} written', {
    file: path.relative(project.root, envFile) || envFile,
  });
  output.event(
    'database',
    { managed: true, created: true, port, database: database.name, envFile },
    `[${output.prefix}] ${text}`,
  );
  return values;
}

// Which database .env means. It is the project's own when varion made it in .varion/db.
export async function chosenDatabase(project, envValues) {
  const { database } = project.config;
  const keys = databaseEnvKeys(database, envValues);
  const host = envValues[keys.host] || database.host;
  const port = Number(envValues[keys.port] || database.port);
  const managed = managedState(project);
  const login = envValues[keys.user];
  let own =
    database.managed &&
    managed !== null &&
    process.platform === 'win32' &&
    THIS_COMPUTER.includes(host) &&
    [managed.port, database.port].includes(port);
  // a login that varion did not make may be for another server on the same port
  if (own && login && login !== managed.user)
    own = port === managed.port && (await serverOn(project, port))?.own !== false;
  return { keys, host, port, managed, own };
}

// The port in .env follows [database] port.
function writeEnvPort(output, { file, envFile, envValues, keys, port }) {
  const changes = { [keys.port]: String(port) };
  if (keys.url && envValues[keys.url])
    changes[keys.url] = envValues[keys.url].replace(/(@[^/:]+):\d+/, `$1:${port}`);
  Object.assign(envValues, changes);
  if (setValues(envFile, changes))
    output.info(t('{file}: wrote {key}={port}', { file, key: keys.port, port }));
}

function warnAboutMissingLogin(output, { file, envValues, keys }) {
  if (envValues[keys.password] || (keys.url && envValues[keys.url])) return;
  const missing = ['host', 'port', 'name', 'user', 'password']
    .map((field) => keys[field])
    .filter((key) => !envValues[key]);
  output.warn(
    t(
      '{file} has no {keys}: the game mode cannot log in to the project database. Rename {file} and run varion dev: the data stays, varion writes a new {file}, and you move your own lines into it',
      { file, keys: missing.join(', ') },
    ),
  );
}

// Says that a copied .env leads to the database of another project; null when it does not.
export function borrowedDatabase(project, { file, envValues, keys, host, port }) {
  const { managed } = project.config.database;
  if (!managed || !THIS_COMPUTER.includes(host) || !installedMariaDb()) return null;
  const folder = serverPath(
    'datadir',
    ['--no-defaults', '--host=127.0.0.1', `--port=${port}`, `--user=${envValues[keys.user]}`],
    { env: { ...process.env, MYSQL_PWD: envValues[keys.password] } },
  );
  if (!folder || !/[\\/]\.varion[\\/]db[\\/]data$/.test(folder)) return null;
  if (sameFolder(folder, project.paths.dbData)) return null;
  return t(
    '127.0.0.1:{port} is the database of another project, {folder}. To give this project its own, write another [database] port in varion.toml, rename {file} and run varion dev. If the projects share it on purpose, write managed = false in [database]',
    { port, folder, file },
  );
}

export async function ensureDatabaseRunning(
  project,
  envValues,
  output,
  envFile = path.join(project.root, '.env'),
) {
  const { database } = project.config;
  if (!database) return null;
  const { keys, host, managed, own, port: envPort } = await chosenDatabase(project, envValues);
  // the project's own database is where varion.toml says, and .env follows
  const port = own ? database.port : envPort;
  const ok = (extra = {}) => {
    output.event(
      'database',
      { host, port, ok: true, ...extra },
      `[${output.prefix}] ${t('database {host}:{port} is up', { host, port })}`,
    );
    return { host, port, keys };
  };
  const file = path.relative(project.root, envFile);
  if (own) {
    await runOwnServer(project, await ensureMariaDb(output), output);
    if (managed.port !== port) remember(project, { port });
    if (envPort !== port) writeEnvPort(output, { file, envFile, envValues, keys, port });
    const answer = ok({ managed: true });
    warnAboutMissingLogin(output, { file, envValues, keys });
    noticeSeedChange(project, output);
    return answer;
  }
  if (await reachable(host, port)) {
    const borrowed = borrowedDatabase(project, { file, envValues, keys, host, port });
    if (borrowed) throw new CliError(borrowed);
    return ok();
  }
  if (database.start && fs.existsSync(database.start)) {
    output.info(
      t('database {host}:{port} does not answer; running {script}', {
        host,
        port,
        script: database.start,
      }),
    );
    await runStartScript(database.start, output);
    if (await waitReachable(host, port, { timeoutMs: 30000 })) return ok();
    throw new CliError(
      t('database {host}:{port} still does not answer after {script}', {
        host,
        port,
        script: path.basename(database.start),
      }),
    );
  }
  const hint = whyNoDatabase(database, managed, { file, keys });
  throw new CliError(t('database {host}:{port} does not answer: {hint}', { host, port, hint }));
}

function whyNoDatabase(database, managed, { file, keys }) {
  if (database.start)
    return t('the start script {script} is not on this computer', { script: database.start });
  if (!database.managed || process.platform !== 'win32')
    return t('varion.toml has no [database] start');
  if (managed) {
    return t(
      '{file} names another database than the one of the project, 127.0.0.1:{port}. Correct {hostKey} and {portKey} there or start your own database',
      { file, port: managed.port, hostKey: keys.host, portKey: keys.port },
    );
  }
  return t(
    '.varion/db has no project database. Put a copy of this folder back, or, without a copy, rename {file} and run varion dev: it makes a new empty database and a new {file}, and you move your own lines into it',
    { file },
  );
}

function runStartScript(script, output) {
  const ext = path.extname(script).toLowerCase();
  let file = script;
  let args = [];
  if (ext === '.ps1') {
    file = 'powershell.exe';
    args = ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', script];
  } else if (ext === '.cmd' || ext === '.bat') {
    file = process.env.ComSpec || 'cmd.exe';
    args = ['/d', '/c', script];
  } else if (['.js', '.mjs', '.cjs'].includes(ext)) {
    file = process.execPath;
    args = [script];
  }
  return new Promise((resolve) => {
    const child = spawn(file, args, {
      stdio: output.json ? 'ignore' : 'inherit',
      windowsHide: true,
    });
    child.on('error', () => resolve());
    child.on('close', () => resolve());
  });
}

export async function stopManagedDb(project, output) {
  const managed = managedState(project);
  if (!managed) throw new CliError(t('the project has no database of its own in .varion/db'));
  const port = await runningPort(project);
  if (!port) {
    output.info(
      t('the project database (127.0.0.1:{port}) is already stopped', { port: managed.port }),
    );
    return false;
  }
  const login = clientArgs(managed.rootCnf, [`--port=${port}`]);
  const pidFile = serverPath('pid_file', login);
  const pid = pidFile ? Number(readText(pidFile)) : 0;
  const admin = path.join(installedMariaDb(), 'mariadb-admin.exe');
  const result = runProgram(admin, [...login, 'shutdown']);
  if (result.code !== 0) throw new CliError(`mariadb-admin shutdown: ${result.stderr.trim()}`);
  // it still writes its files for a while: a copy of the folder made now would be a broken one
  const until = Date.now() + 60_000;
  while (isAlive(pid) && Date.now() < until) await sleep(100);
  const text = t('project database stopped (127.0.0.1:{port})', { port });
  output.event('database', { managed: true, stopped: true, port }, `[${output.prefix}] ${text}`);
  return true;
}

export { sqlClient };
