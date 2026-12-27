import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test, { after } from 'node:test';
import ts from 'typescript';
import { setLocale } from '../../src/i18n/index.mjs';
import { main } from '../../src/cli/cli.mjs';
import { normalizeConfig, serverSettings } from '../../src/cli/config.mjs';
import {
  DEFAULT_ENGINE,
  fillPlaceholders,
  generateProject,
  packageJsonText,
  sdkSpec,
} from '../../src/cli/scaffold.mjs';
import { parseToml } from '../../src/cli/toml.mjs';
import { walkFiles } from '../../src/shared/fs.mjs';
import { CLI_DIR, cleanupTempDirs, tempDir, writeFiles } from './helpers.mjs';

after(cleanupTempDirs);

const ENGINE = { version: '1.0.76', channel: 'rc' };

const read = (dir, relative) => fs.readFileSync(path.join(dir, relative), 'utf8');

test('the fallback server matches the type snapshot shipped in this SDK', () => {
  const manifest = JSON.parse(read(CLI_DIR, 'types/engine.json'));
  assert.equal(DEFAULT_ENGINE.version, manifest.engineVersion);
  assert.equal(DEFAULT_ENGINE.channel, 'rc');
});

test('database projects reject invalid ports and HTTP conflicts before writing', () => {
  const dir = path.join(tempDir(), 'db-mode');
  for (const dbPort of [-1, 0, 1.2, 65536, 7941]) {
    assert.throws(
      () =>
        generateProject({
          dir,
          name: 'db-mode',
          title: 'db',
          engine: ENGINE,
          port: 7940,
          db: true,
          dbPort,
          sdkDir: CLI_DIR,
        }),
      /--db-port/,
    );
    assert.equal(fs.existsSync(dir), false);
  }
});

test('a new project: every file, no placeholder left, a varion.toml the CLI accepts', () => {
  const dir = path.join(tempDir(), 'my-mode');
  const files = generateProject({
    dir,
    name: 'my-mode',
    title: 'My "mode" <1>',
    engine: ENGINE,
    port: 7940,
    sdkDir: CLI_DIR,
    spec: 'file:../sdk',
  });
  for (const expected of [
    '.env.example',
    '.gitignore',
    '.github/workflows/deploy.yml',
    'README.md',
    'package.json',
    'varion.toml',
    'tsconfig.base.json',
    'src/shared/events.ts',
    'src/server/account.ts',
    'src/server/index.ts',
    'src/server/net.ts',
    'src/server/storage.ts',
    'src/client/index.ts',
    'src/client/net.ts',
    'src/ui/index.html',
    'src/ui/main.ts',
    'src/ui/net.ts',
    'types/varion-server.d.ts',
    'types/varion-client.d.ts',
    'types/varion-natives.d.ts',
  ]) {
    assert.ok(files.includes(expected), expected);
  }
  assert.ok(!files.includes('db/seed.sql'));
  assert.ok(!files.some((file) => file.startsWith('tests/')));
  assert.ok(!files.includes('README.ru.md'));
  assert.ok(!files.some((file) => file.startsWith('_')));

  for (const relative of walkFiles(dir)) {
    const text = read(dir, relative);
    assert.ok(!/__[A-Z]+(_[A-Z]+)*__/.test(text), `${relative}: placeholder left`);
    assert.ok(!/<!-- (if|end) db -->/.test(text), `${relative}: db marker left`);
  }
  assert.match(read(dir, 'src/shared/events.ts'), /'my-mode:welcome': \[\]/);
  // a font is not text: the project gets the template's bytes
  for (const font of ['onest-latin.woff2', 'onest-cyrillic.woff2']) {
    const relative = `src/ui/assets/${font}`;
    assert.ok(
      fs
        .readFileSync(path.join(dir, relative))
        .equals(fs.readFileSync(path.join(CLI_DIR, 'templates', 'mode', relative))),
      relative,
    );
  }
  assert.match(read(dir, 'src/ui/index.html'), /<title>My &quot;mode&quot; &lt;1&gt;<\/title>/);
  assert.match(read(dir, 'src/server/index.ts'), /const TITLE = 'My "mode" <1>';/);
  assert.match(read(dir, 'README.md'), /^# My "mode" <1>$/m);
  assert.match(read(dir, '.github/workflows/deploy.yml'), /npx varion deploy/);

  const { config, warnings } = normalizeConfig(parseToml(read(dir, 'varion.toml')), { root: dir });
  assert.deepEqual(warnings, []);
  assert.equal(config.project.name, 'my-mode');
  assert.equal(config.project.title, 'My "mode" <1>');
  assert.equal(config.engine.version, '1.0.76');
  assert.deepEqual([config.server.port, config.server.httpPort], [7940, 7941]);
  assert.equal(config.server.host, '127.0.0.1');
  assert.equal(config.database, null);
  assert.deepEqual(Object.keys(config.env), ['test', 'prod', 'preview']);
  // test, prod and previews run on a server for other people, not on loopback
  for (const env of ['test', 'prod', 'preview']) {
    assert.equal(serverSettings(config, { envName: env, release: true }).host, '0.0.0.0', env);
  }

  const pkg = JSON.parse(read(dir, 'package.json'));
  assert.equal(pkg.scripts.dev, 'varion dev');
  assert.equal(pkg.devDependencies['@varion/sdk'], 'file:../sdk');
  for (const tool of ['esbuild', 'vite', 'typescript']) assert.ok(pkg.devDependencies[tool], tool);
  assert.equal(pkg.dependencies, undefined);
  assert.match(read(dir, '.gitignore'), /^\.varion\/$/m);
  assert.match(read(dir, '.gitignore'), /^assets-source\/$/m);
  assert.ok(read(dir, 'types/varion-server.d.ts').includes('declare global'));
});

test('the commented setting of a new project works as it is once uncommented', () => {
  const { dir } = projectFor({ db: true });
  const text = read(dir, 'varion.toml').replace('# entityLockdown = ', 'entityLockdown = ');
  const { config, warnings } = normalizeConfig(parseToml(text), { root: dir });
  assert.deepEqual(warnings, []);
  const local = serverSettings(config);
  const prod = serverSettings(config, { envName: 'prod', release: true });
  assert.deepEqual([local.entityLockdown, prod.entityLockdown], ['relaxed', 'relaxed']);
});

test('only the main server of a new project checks accounts', () => {
  // the others are joined by address, and the platform vouches for nobody there
  for (const options of [{}, { db: true }, { csharp: true }, { csharp: true, db: true }]) {
    const { dir } = projectFor(options);
    const { config, warnings } = normalizeConfig(parseToml(read(dir, 'varion.toml')), {
      root: dir,
    });
    const label = JSON.stringify(options);
    assert.deepEqual(warnings, [], label);
    assert.equal(serverSettings(config).useCloudAuth, undefined, `${label}: varion dev`);
    for (const envName of ['test', 'preview', 'prod']) {
      const { useCloudAuth } = serverSettings(config, { envName, release: true });
      assert.equal(useCloudAuth, envName === 'prod' ? true : undefined, `${label}: ${envName}`);
    }
  }
});

test('the type check sees pages in .tsx and keeps equal names of two files apart', () => {
  const { dir } = projectFor({});
  const sides = ['server', 'client', 'ui'];
  for (const part of [...sides, 'shared']) {
    writeFiles(dir, {
      [`src/${part}/one.ts`]: 'const shop = 1;\nvoid shop;\n',
      [`src/${part}/two.ts`]: 'const shop = 2;\nvoid shop;\n',
    });
  }
  writeFiles(dir, { 'src/ui/page.tsx': "const total: number = 'text';\nvoid total;\n" });
  const errors = sides.flatMap((side) => {
    const file = path.join(dir, 'src', side, 'tsconfig.json');
    const { config } = ts.readConfigFile(file, ts.sys.readFile);
    const { fileNames, options } = ts.parseJsonConfigFileContent(
      config,
      ts.sys,
      path.dirname(file),
    );
    // the packages of the project are not installed here
    return ts
      .getPreEmitDiagnostics(ts.createProgram(fileNames, { ...options, types: [], noEmit: true }))
      .filter((found) => /[\\/](one|two|page)\.tsx?$/.test(found.file?.fileName ?? ''))
      .map((found) => `${path.basename(found.file.fileName)}: ${found.messageText}`);
  });
  assert.deepEqual(errors, ["page.tsx: Type 'string' is not assignable to type 'number'."]);
});

test('--db: the managed database, its seed, the MariaDB storage and mysql2', () => {
  const dir = path.join(tempDir(), 'city');
  const files = generateProject({
    dir,
    name: 'city',
    title: 'City',
    engine: ENGINE,
    port: 7788,
    db: true,
    dbPort: 3399,
    sdkDir: CLI_DIR,
    spec: 'file:../sdk',
  });
  assert.ok(files.includes('db/seed.sql'));
  const { config } = normalizeConfig(parseToml(read(dir, 'varion.toml')), { root: dir });
  assert.equal(config.database.managed, true);
  assert.equal(config.database.port, 3399);
  assert.equal(config.database.seed, path.join(dir, 'db', 'seed.sql'));
  assert.match(read(dir, 'src/server/storage.ts'), /mysql2\/promise/);
  assert.match(read(dir, '.env.example'), /^DB_PORT=3399$/m);
  assert.match(read(dir, 'README.md'), /MariaDB/);
  // the whole .varion is safe to delete only without a database in it
  assert.match(read(dir, 'varion.toml'), /^# .*Do not delete \.varion\/db/m);
  assert.doesNotMatch(read(dir, 'varion.toml'), /safe to delete/);
  assert.ok(JSON.parse(read(dir, 'package.json')).dependencies.mysql2.startsWith('^3'));
});

test('Russian: the README, the comments of varion.toml and of the code follow the language', () => {
  setLocale('ru');
  try {
    const dir = path.join(tempDir(), 'ru-mode');
    generateProject({
      dir,
      name: 'ru-mode',
      title: 'Режим',
      engine: ENGINE,
      port: 7788,
      db: true,
      sdkDir: CLI_DIR,
      spec: 'x',
    });
    assert.match(read(dir, 'README.md'), /## Локальный запуск/);
    assert.match(read(dir, 'varion.toml'), /^# Режим: режим для Varion/m);
    assert.match(read(dir, 'varion.toml'), /^language = "ru"$/m);
    assert.match(
      read(dir, 'src/server/account.ts'),
      /^\/\/ Сохраняй данные игрока под этим ключом/m,
    );
    assert.match(
      read(dir, 'src/server/storage.ts'),
      /база недоступна, данные игроков не сохраняются/,
    );
  } finally {
    setLocale('en');
  }
});

const DEPLOY = '.github/workflows/deploy.yml';

// The deploy workflow and the other files of a project kept with this package manager.
function projectFor(options) {
  const dir = path.join(tempDir(), 'city');
  const files = generateProject({
    dir,
    name: 'city',
    title: 'City',
    engine: ENGINE,
    port: 7788,
    sdkDir: CLI_DIR,
    spec: 'x',
    ...options,
  });
  const workflow = files.includes(DEPLOY) && read(dir, DEPLOY);
  return { dir, files, workflow };
}

test('npm: the workflow is the one of the template, and there are no pnpm settings', () => {
  const npm = projectFor({ pm: 'npm' });
  assert.equal(npm.workflow, read(CLI_DIR, 'templates/mode/_github/workflows/deploy.yml'));
  assert.equal(npm.files.includes('pnpm-workspace.yaml'), false);
  assert.match(read(npm.dir, 'README.md'), /`npm run dev`/);
  // npm 12 stops at the SDK, which comes from Git, unless the project allows it
  assert.match(read(npm.dir, '.npmrc'), /^allow-git=root$/m);
  assert.deepEqual(projectFor({}).files, npm.files);
});

test('pnpm: the workflow installs pnpm first, and esbuild may run its install script', () => {
  const pnpm = projectFor({ pm: 'pnpm', pnpmMajor: 11 });
  const at = (text) => {
    const index = pnpm.workflow.indexOf(text);
    assert.notEqual(index, -1, text);
    return index;
  };
  // setup-node looks for pnpm to find its cache
  assert.ok(at('- uses: pnpm/action-setup@') < at('- uses: actions/setup-node@'));
  assert.match(
    pnpm.workflow,
    /^ {6}- uses: pnpm\/action-setup@v\d+\r?\n {8}if: .+\r?\n {8}with:\r?\n {10}version: 11\r?$/m,
  );
  assert.ok(at('cache: pnpm') < at('run: pnpm install --frozen-lockfile'));
  assert.ok(at('npx varion deploy') > 0);
  assert.doesNotMatch(pnpm.workflow, /npm ci|cache: npm/);
  assert.equal(read(pnpm.dir, 'pnpm-workspace.yaml'), 'allowBuilds:\n  esbuild: true\n');
  assert.match(read(pnpm.dir, 'README.md'), /`pnpm run dev`/);
  assert.doesNotMatch(read(pnpm.dir, 'README.md'), /\bnpm (run|install)/);

  // older ones do not need the settings, and a C# mode has no esbuild
  for (const options of [{ pnpmMajor: 10 }, { pnpmMajor: 12, csharp: true }]) {
    const { files } = projectFor({ pm: 'pnpm', ...options });
    assert.equal(files.includes('pnpm-workspace.yaml'), false);
  }
  assert.equal(projectFor({ pm: 'pnpm' }).files.includes('pnpm-workspace.yaml'), true);
  assert.equal(pnpm.files.includes('.npmrc'), false);
});

test('yarn: the workflow installs from yarn.lock', () => {
  const yarn = projectFor({ pm: 'yarn' });
  assert.match(yarn.workflow, /cache: yarn\b/);
  assert.match(yarn.workflow, /run: yarn install --frozen-lockfile/);
  assert.doesNotMatch(yarn.workflow, /npm ci|cache: npm|pnpm/);
  assert.equal(yarn.files.includes('pnpm-workspace.yaml'), false);
});

test('names, folders and placeholders', () => {
  const generate = (dir, name) =>
    generateProject({
      dir,
      name,
      title: 'x',
      engine: ENGINE,
      port: 7788,
      sdkDir: CLI_DIR,
      spec: 'x',
    });
  assert.throws(() => generate(path.join(tempDir(), 'x'), 'Bad Name'), /name "Bad Name"/);
  const busy = tempDir();
  fs.writeFileSync(path.join(busy, 'file.txt'), 'x');
  assert.throws(() => generate(busy, 'ok'), /is not empty/);
  assert.equal(
    fillPlaceholders("t('__TITLE_TS__')", { name: 'a', title: "it's \\ ok", db: false }),
    "t('it\\'s \\\\ ok')",
  );
  const marked = 'a\n<!-- if db -->\nB\n<!-- end db -->\nc';
  assert.equal(fillPlaceholders(marked, { name: 'a', title: '', db: false }), 'a\nc');
  assert.equal(fillPlaceholders(marked, { name: 'a', title: '', db: true }), 'a\nB\nc');
  assert.equal(
    JSON.parse(packageJsonText({ name: 'n', spec: 's', db: false })).engines.node,
    '>=22.12',
  );
  assert.match(DEFAULT_ENGINE.version, /^\d+\.\d+\.\d+$/);
});

test('the SDK dependency: the repository when installed, the folder in a checkout', () => {
  assert.equal(sdkSpec(CLI_DIR), `file:${CLI_DIR.split(path.sep).join('/')}`);
  const installed = path.join(tempDir(), 'node_modules', '@varion', 'sdk');
  fs.mkdirSync(installed, { recursive: true });
  fs.copyFileSync(path.join(CLI_DIR, 'package.json'), path.join(installed, 'package.json'));
  const pkg = JSON.parse(read(installed, 'package.json'));
  assert.equal(sdkSpec(installed), `${pkg.repository.url}#v${pkg.version}`);
});

test('varion new: files, then a git repository with the first commit', async () => {
  const parent = tempDir();
  const lines = [];
  const sink = { write: (chunk) => lines.push(String(chunk)), isTTY: false };
  const code = await main(
    ['new', 'cmd-demo', '--cwd', parent, '--no-install', '--json', '--port', '7800'],
    {
      stdout: sink,
      stderr: sink,
      serverIndex: { index: async () => null },
    },
  );
  assert.equal(code, 0);
  const events = lines
    .join('')
    .split('\n')
    .filter(Boolean)
    .map((line) => JSON.parse(line));
  const created = events.find((event) => event.type === 'new');
  assert.equal(created.name, 'cmd-demo');
  const dir = path.join(parent, 'cmd-demo');
  assert.ok(fs.existsSync(path.join(dir, 'varion.toml')));

  const gitEvent = events.find((event) => event.type === 'git');
  const hasGit = spawnSync('git', ['--version']).status === 0;
  assert.equal(gitEvent.initialized, hasGit);
  if (gitEvent.committed) {
    const log = spawnSync('git', ['log', '--format=%s'], { cwd: dir, encoding: 'utf8' });
    assert.equal(log.stdout.trim(), 'Initial commit');
    const status = spawnSync('git', ['status', '--porcelain'], { cwd: dir, encoding: 'utf8' });
    assert.equal(status.stdout.trim(), '', 'everything is committed');
  }
});

test('varion new --no-git leaves git alone', async () => {
  const parent = tempDir();
  const sink = { write: () => {}, isTTY: false };
  const code = await main(['new', 'plain', '--cwd', parent, '--no-install', '--no-git', '--json'], {
    stdout: sink,
    stderr: sink,
    serverIndex: { index: async () => null },
  });
  assert.equal(code, 0);
  assert.equal(fs.existsSync(path.join(parent, 'plain', '.git')), false);
});

test('a project title stays literal even when it contains template markers or replacement text', () => {
  const title = 'Club __NAME__ __PORT__ $$ $& <!-- if db --> Town <!-- end db -->';
  for (const db of [true, false]) {
    const input = '__TITLE__|__TITLE_TS__|__TITLE_HTML__|__NAME__:__PORT__';
    const html = title.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
    assert.equal(
      fillPlaceholders(input, { title, name: 'city', db }),
      [title, title, html, 'city:7788'].join('|'),
    );
  }
});
