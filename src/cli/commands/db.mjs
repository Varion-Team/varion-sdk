import path from 'node:path';
import { spawn } from 'node:child_process';
import { t } from '../../i18n/index.mjs';
import { parseArgs } from '../args.mjs';
import { loadDotenv } from '../config.mjs';
import {
  borrowedDatabase,
  chosenDatabase,
  ensureDatabaseRunning,
  ensureMariaDb,
  foreignServer,
  managedState,
  runningPort,
  stopManagedDb,
} from '../database.mjs';
import { reachable } from '../net.mjs';
import { CliError } from '../output.mjs';
import { openProject, prepareDotenv } from '../prepare.mjs';

async function status(project, output, options) {
  const { database } = project.config;
  const dotenv = loadDotenv(project.root, { dotenvFile: options.dotenv });
  const { keys, host, port, managed, own } = await chosenDatabase(project, dotenv.values);
  const up = await reachable(host, port);
  const state = up
    ? t('database {host}:{port} is up', { host, port })
    : t('database {host}:{port} does not answer', { host, port });
  let kind;
  if (managed) {
    kind = t('project database: {dir} (MariaDB {version}), database {database}', {
      dir: path.relative(project.root, managed.dataDir),
      version: managed.mariadb,
      database: managed.database,
    });
  } else if (database.managed) {
    kind = t(
      'the project database is not set up yet (varion dev sets it up when there is no .env)',
    );
  } else {
    kind = t('your own database');
  }
  output.event(
    'database',
    {
      host,
      port,
      running: up,
      managed: Boolean(managed),
      database: dotenv.values[keys.name] || database.name,
      envFile: dotenv.baseExists ? dotenv.baseFile : null,
    },
    `[${output.prefix}] ${state}\n[${output.prefix}] ${kind}`,
  );
  const file = path.relative(project.root, dotenv.baseFile);
  const foreign = own
    ? await foreignServer(project, port)
    : up && borrowedDatabase(project, { file, envValues: dotenv.values, keys, host, port });
  if (foreign) output.warn(foreign);
  return 0;
}

async function start(project, output, options) {
  const dotenv = await prepareDotenv(project, output, { dotenvFile: options.dotenv });
  await ensureDatabaseRunning(project, dotenv.values, output, dotenv.baseFile);
  return 0;
}

async function stop(project, output) {
  await stopManagedDb(project, output);
  return 0;
}

async function shell(project, output) {
  const managed = managedState(project);
  if (!managed) throw new CliError(t('the project has no database of its own in .varion/db'));
  const bin = await ensureMariaDb(output);
  const port = await runningPort(project);
  if (!port)
    throw new CliError(t('the project database is stopped: start it with varion db start'));
  const child = spawn(
    path.join(bin, 'mariadb.exe'),
    [`--defaults-extra-file=${managed.rootCnf}`, `--port=${port}`, managed.database],
    { stdio: 'inherit' },
  );
  return new Promise((resolve) => child.on('close', (code) => resolve(code ?? 1)));
}

const ACTIONS = { status, start, stop, shell };

export async function run(argv, { output: root }) {
  const { options, positionals } = parseArgs(argv, {
    command: 'db',
    maxPositionals: 1,
    subcommands: Object.keys(ACTIONS),
    options: { json: 'boolean', cwd: 'string', dotenv: 'string' },
    aliases: { C: 'cwd' },
  });
  const output = root.child('db');
  const project = openProject(options, output);
  if (!project.config.database) throw new CliError(t('varion.toml has no [database]'));
  const name = positionals[0] || 'status';
  return ACTIONS[name](project, output, options);
}
