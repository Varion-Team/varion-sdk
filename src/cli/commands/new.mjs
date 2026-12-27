import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { t } from '../../i18n/index.mjs';
import { serverIndexClient } from '../../shared/server-index.mjs';
import { parseArgs, usageError } from '../args.mjs';
import { CliError } from '../output.mjs';
import { DEFAULT_ENGINE, resolveDeclarations, missingDeclarations } from '../project-types.mjs';
import { generateProject, sdkSpec } from '../scaffold.mjs';
import { detectPackageManager, runPackageManager } from '../tools.mjs';

function git(args, cwd) {
  const result = spawnSync('git', args, { cwd, encoding: 'utf8', windowsHide: true });
  return {
    ok: result.status === 0,
    missing: result.error?.code === 'ENOENT',
    out: (result.stdout || '').trim(),
  };
}

// a repository with one commit; skipped inside an existing work tree or without git
function initRepository(dir, output) {
  const parent = git(['rev-parse', '--is-inside-work-tree'], path.dirname(dir));
  if (parent.missing) {
    output.info(t('git is not installed: the project is not a repository yet'));
    return { initialized: false, committed: false };
  }
  if (parent.ok && parent.out === 'true') {
    output.info(t('the project is inside a git repository already: no new one'));
    return { initialized: false, committed: false };
  }
  if (!git(['init', '-b', 'main'], dir).ok) {
    output.warn(t('git init failed: run it yourself in {dir}', { dir }));
    return { initialized: false, committed: false };
  }
  const named = git(['config', 'user.name'], dir).ok && git(['config', 'user.email'], dir).ok;
  if (!named) {
    output.info(t('git has no user.name or user.email: make the first commit yourself'));
    return { initialized: true, committed: false };
  }
  const committed =
    git(['add', '-A'], dir).ok && git(['commit', '-q', '-m', 'Initial commit'], dir).ok;
  if (!committed) output.warn(t('the first commit failed: make it yourself in {dir}', { dir }));
  return { initialized: true, committed };
}

// Undefined when the package manager is not here to say it.
async function majorVersion(pm, cwd) {
  const { output } = await runPackageManager(pm, ['--version'], { cwd, stdio: 'pipe' });
  const [major] = /^\d+(?=\.\d+\.\d+)/m.exec(output) ?? [];
  return major && Number(major);
}

const OPTIONS = {
  dir: 'string',
  title: 'string',
  db: 'boolean',
  csharp: 'boolean',
  port: 'number',
  'db-port': 'number',
  'engine-version': 'string',
  'engine-channel': 'string',
  'engine-path': 'string',
  pm: 'string',
  'no-install': 'boolean',
  'no-git': 'boolean',
  sdk: 'string',
  start: 'boolean',
  play: 'boolean',
  json: 'boolean',
  cwd: 'string',
};

export async function run(argv, { output: root, cliDir, serverIndex = serverIndexClient() }) {
  const { options, positionals } = parseArgs(argv, {
    command: 'new',
    maxPositionals: 1,
    options: OPTIONS,
    aliases: { C: 'cwd' },
  });
  const output = root.child('new');
  const name = positionals[0];
  if (!name) throw usageError(t('usage: varion new <name>, for example varion new my-mode'));
  const csharp = Boolean(options.csharp);

  for (const [option, value] of [
    ['--engine-path', options.enginePath],
    ['--engine-version', options.engineVersion],
    ['--engine-channel', options.engineChannel],
    ['--sdk', options.sdk],
  ]) {
    if (value !== undefined && !value.trim()) {
      throw usageError(t('{command}: {option} needs a value', { command: 'varion new', option }));
    }
  }
  if (options.enginePath && (options.engineVersion || options.engineChannel)) {
    throw usageError(t('use --engine-path without --engine-version or --engine-channel'));
  }
  const base = options.cwd ? path.resolve(options.cwd) : process.cwd();
  const dir = path.resolve(base, options.dir || name);
  const port = options.port ?? 7788;
  const channel = options.engineChannel || DEFAULT_ENGINE.channel;
  const index = options.enginePath ? null : await serverIndex.index(channel, options.engineVersion);
  if (
    !index &&
    !options.enginePath &&
    !options.engineVersion &&
    channel !== DEFAULT_ENGINE.channel
  ) {
    throw new CliError(
      t(
        'no server index in {channel}. For a local build with types, use --engine-path instead of --engine-channel',
        { channel },
      ),
      { code: 'types-unavailable' },
    );
  }
  if (!index && !options.enginePath && !options.engineVersion) {
    output.warn(
      t('no server index in {channel}; using the bundled version {version}', DEFAULT_ENGINE),
    );
  }
  const engine = options.enginePath
    ? { path: path.resolve(base, options.enginePath) }
    : {
        version: options.engineVersion || index?.version || DEFAULT_ENGINE.version,
        channel,
      };
  const types = csharp ? null : await resolveDeclarations({ engine, index, serverIndex, cliDir });
  if (!csharp && !types) throw missingDeclarations(engine);
  const pm = detectPackageManager(options.pm);

  const files = generateProject({
    dir,
    name,
    title: options.title || name,
    engine,
    port,
    db: Boolean(options.db),
    csharp,
    dbPort: options.dbPort ?? 3317,
    sdkDir: cliDir,
    spec: options.sdk || sdkSpec(cliDir),
    types,
    pm,
    pnpmMajor: pm === 'pnpm' ? await majorVersion(pm, base) : undefined,
  });
  output.event(
    'new',
    { dir, name, files, engine, db: Boolean(options.db), ...(csharp && { csharp }) },
    output.paint(
      'green',
      `[new] ${t('created {name} in {dir} ({count} files)', { name, dir, count: files.length })}`,
    ),
  );

  if (!options.noInstall) await installDependencies(dir, pm, output);

  const repository = options.noGit
    ? { initialized: false, committed: false }
    : initRepository(dir, output);
  output.event('git', repository);

  // --start (or --play, which also opens the game) goes straight on to the running server
  if ((options.start || options.play) && !options.noInstall) {
    const dev = await import('./dev.mjs');
    return dev.run(['--cwd', dir, ...(options.play ? ['--play'] : [])], { output: root, cliDir });
  }

  output.line(nextSteps({ dir, name, pm, port, installLater: options.noInstall, csharp }));
  return 0;
}

async function installDependencies(dir, pm, output) {
  output.info(t('installing dependencies ({pm} install)', { pm }));
  // Inside a workspace npm reads only the .npmrc of its root, not the one of the new project.
  const permission = pm === 'npm' && (await majorVersion(pm, dir)) > 11 ? ['--allow-git=root'] : [];
  const installed = await runPackageManager(pm, ['install', ...permission], {
    cwd: dir,
    stdio: output.json ? 'pipe' : 'inherit',
  });
  output.event('install', { pm, ok: installed.code === 0, code: installed.code });
  if (installed.code !== 0) {
    throw new CliError(
      t('{pm} install failed (exit code {code}); run it again in {dir}', {
        pm,
        code: installed.code,
        dir,
      }),
    );
  }
}

function nextSteps({ dir, name, pm, port, installLater, csharp }) {
  const relative = path.relative(process.cwd(), dir) || '.';
  const runScript = pm === 'npm' ? 'npm run' : pm;
  return [
    '',
    t('Next:'),
    `  cd ${relative}`,
    ...(installLater ? [`  ${pm} install`] : []),
    `  ${runScript} dev      # ${t('server on 127.0.0.1:{port}, restarts on save', { port })}`,
    '',
    ...(csharp
      ? [
          t('Build with the .NET 10 SDK. Edit src/server/Main.cs and src/client/Main.cs.'),
          t('For an editor: run {command} once, then open {file}.', {
            command: `${runScript} check`,
            file: `${name}.slnx`,
          }),
        ]
      : [t('Events live in src/shared/events.ts, settings in varion.toml, details in README.md')]),
  ].join('\n');
}
