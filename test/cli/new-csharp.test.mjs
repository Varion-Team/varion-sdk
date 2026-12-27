import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test, { after } from 'node:test';
import { main } from '../../src/cli/cli.mjs';
import { normalizeConfig } from '../../src/cli/config.mjs';
import { parseToml } from '../../src/cli/toml.mjs';
import { getLocale, setLocale } from '../../src/i18n/index.mjs';
import { CLI_DIR, cleanupTempDirs, tempDir } from './helpers.mjs';

after(cleanupTempDirs);

async function create(...args) {
  const parent = tempDir();
  const lines = [];
  const sink = { write: (chunk) => lines.push(String(chunk)), isTTY: false };
  const code = await main(
    ['new', 'drive', '--csharp', '--cwd', parent, '--no-install', '--no-git', ...args],
    {
      stdout: sink,
      stderr: sink,
      serverIndex: { index: async () => ({ version: '1.0.119' }) },
    },
  );
  return { dir: path.join(parent, 'drive'), code, text: lines.join('') };
}

test('new --csharp generates two C# entry points and no TypeScript or UI project', async () => {
  const { dir, code, text } = await create('--json', '--port', '19811');
  assert.equal(code, 0, text);
  const event = text
    .trim()
    .split('\n')
    .map((line) => JSON.parse(line))
    .find((e) => e.type === 'new');
  assert.equal(event.csharp, true);
  assert.deepEqual(event.files, [
    '.env.example',
    '.gitignore',
    '.npmrc',
    'drive.slnx',
    'package.json',
    'src/client/Main.cs',
    'src/server/Main.cs',
    'varion.toml',
  ]);
  const read = (file) => fs.readFileSync(path.join(dir, file), 'utf8');
  const { config, warnings } = normalizeConfig(parseToml(read('varion.toml')), { root: dir });
  assert.deepEqual(warnings, []);
  assert.equal(config.build.ui, null);
  assert.equal(config.engine.version, '1.0.119');
  assert.equal(config.server.port, 19811);
  for (const side of ['server', 'client']) {
    assert.equal(config.build[side], `src/${side}/Main.cs`);
    assert.equal(
      read(config.build[side]),
      fs.readFileSync(path.join(CLI_DIR, 'templates', 'csharp', `${side}.cs`), 'utf8'),
    );
    // Both projects are named VarionScript: outside of folders a solution refuses the second one.
    assert.match(
      read('drive.slnx'),
      new RegExp(
        `<Folder Name="/${side}/">\\s*<Project Path="\\.varion/csharp/${side}/VarionScript\\.csproj" />\\s*</Folder>`,
      ),
    );
  }
  const pkg = JSON.parse(read('package.json'));
  assert.deepEqual(Object.keys(pkg.devDependencies), ['@varion/sdk']);
  assert.deepEqual(pkg.scripts, {
    dev: 'varion dev',
    check: 'varion check',
    build: 'varion build --release',
  });
  assert.equal(fs.existsSync(path.join(dir, 'node_modules')), false);
  assert.equal(fs.existsSync(path.join(dir, '.git')), false);
});

test('new --csharp accepts a local engine without TypeScript declarations and gives C# instructions', async () => {
  const previous = getLocale();
  try {
    for (const lang of ['en', 'ru']) {
      setLocale(lang);
      const engine = tempDir();
      const { dir, code, text } = await create('--engine-path', engine);
      assert.equal(code, 0, text);
      assert.match(text, /\.NET 10 SDK/);
      assert.match(text, /src\/server\/Main\.cs/);
      assert.match(text, /src\/client\/Main\.cs/);
      assert.match(text, / check\b.* drive\.slnx\./);
      assert.doesNotMatch(text, /events\.ts|README\.md/);
      const config = parseToml(fs.readFileSync(path.join(dir, 'varion.toml'), 'utf8'));
      assert.equal(path.resolve(config.engine.path), engine);
      assert.equal(config.server.language, lang);
    }
  } finally {
    setLocale(previous);
  }
});

test('new --csharp --db includes the same seed and isolated server storage', async () => {
  const { dir, code, text } = await create('--db', '--db-port', '3399', '--json');
  assert.equal(code, 0, text);
  const event = text
    .trim()
    .split('\n')
    .map((line) => JSON.parse(line))
    .find((e) => e.type === 'new');
  assert.ok(event.csharp && event.db);
  assert.deepEqual(
    event.files.filter((file) => file.endsWith('.cs')),
    ['src/client/Main.cs', 'src/server/Main.cs', 'src/server/Storage.cs'],
  );
  assert.ok(!event.files.some((file) => file.endsWith('.ts')));
  const read = (file) => fs.readFileSync(path.join(dir, file), 'utf8');
  const { config, warnings } = normalizeConfig(parseToml(read('varion.toml')), { root: dir });
  assert.deepEqual(warnings, []);
  assert.equal(config.database.managed, true);
  assert.equal(config.database.port, 3399);
  assert.equal(config.database.seed, path.join(dir, 'db', 'seed.sql'));
  assert.equal(
    read('db/seed.sql'),
    fs.readFileSync(path.join(CLI_DIR, 'templates/mode-db/db/seed.sql'), 'utf8'),
  );
  assert.match(read('.env.example'), /^DB_PORT=3399$/m);
  assert.match(read('src/server/Storage.cs'), /mysql2\/promise/);
  assert.doesNotMatch(read('src/client/Main.cs'), /mysql2|DB_PASSWORD/);
  const pkg = JSON.parse(read('package.json'));
  assert.ok(pkg.dependencies.mysql2 && pkg.devDependencies.esbuild);
  assert.equal(pkg.devDependencies.typescript, undefined);
});

test('new --csharp --db rejects the resource HTTP port before writing files', async () => {
  const { dir, code, text } = await create('--db', '--db-port', '7789');
  assert.notEqual(code, 0);
  assert.match(text, /--db-port/);
  assert.equal(fs.existsSync(dir), false);
});
