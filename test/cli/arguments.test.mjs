import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { after, test } from 'node:test';
import { main } from '../../src/cli/cli.mjs';
import { getLocale, setLocale } from '../../src/i18n/index.mjs';
import { cleanupTempDirs, tempDir } from './helpers.mjs';

after(cleanupTempDirs);
const empty = tempDir();
process.env.VARION_CONFIG_DIR = tempDir();
process.env.VARION_NO_SIGN_IN = '1';
delete process.env.VARION_KEYS_DIR;
delete process.env.VARION_DEPLOY_KEY;

async function run(...args) {
  let stdout = '';
  let stderr = '';
  const code = await main(args, {
    stdout: { write: (text) => (stdout += text) },
    stderr: { write: (text) => (stderr += text) },
    serverIndex: { index: async () => null },
  });
  return { code, stdout, stderr };
}

for (const [command, ...args] of [
  ['build'],
  ['check'],
  ['dev'],
  ['engine'],
  ['types'],
  ['upgrade', '--no-install', '--no-check'],
  ['link'],
  ['db', 'status'],
  ['assets', 'status'],
  ['keys', 'show'],
  ['new', 'demo', '--no-install', '--no-git'],
  ['deploy', 'test', '--pack-only'],
  ['pack', '.'],
  ['publish', '.'],
  ['install', 'demo'],
]) {
  test(`${command} rejects extra arguments before opening a project or signing in`, async () => {
    const result = await run(command, ...args, '-C', empty, 'extra', '--json');
    assert.equal(result.code, 1);
    assert.equal(result.stderr, '');
    const error = JSON.parse(result.stdout);
    assert.equal(error.type, 'fatal');
    assert.equal(error.code, 'usage');
    assert.equal(error.text, `varion ${command}: unexpected arguments: extra`);
    if (command === 'new') assert.equal(fs.existsSync(path.join(empty, 'demo')), false);
  });
}

for (const command of ['login', 'logout', 'whoami']) {
  test(`${command} rejects extra arguments before accessing the account`, async () => {
    const args = command === 'login' ? ['--no-browser'] : [];
    const result = await run(
      command,
      ...args,
      '--cabinet',
      'http://127.0.0.1:1',
      'extra',
      '--json',
    );
    assert.equal(result.code, 1);
    const error = JSON.parse(result.stdout);
    assert.equal(error.code, 'usage');
    assert.equal(error.text, `varion ${command}: unexpected arguments: extra`);
  });
}

for (const command of ['assets', 'db', 'keys']) {
  test(`${command} checks the subcommand before reading project configuration`, async () => {
    const result = await run(command, '-C', empty, 'oops', '--json=true');
    assert.equal(result.code, 1);
    const error = JSON.parse(result.stdout);
    assert.equal(error.code, 'usage');
    assert.ok(error.text.startsWith(`varion ${command}: unknown subcommand "oops"`));
  });
}

test('publish rejects a resource folder combined with --file before signing in', async () => {
  const result = await run('publish', '-C', empty, '.', '--file', 'packed.zip', '--json=true');
  assert.equal(result.code, 1);
  const error = JSON.parse(result.stdout);
  assert.equal(error.code, 'usage');
  assert.equal(error.text, 'varion publish: choose a resource folder or --file');
});

test('publish never treats an empty --file as a request to pack the current directory', async () => {
  for (const args of [['--file='], ['--file', '   ']]) {
    const result = await run('publish', '-C', empty, ...args, '--json');
    assert.equal(result.code, 1);
    const error = JSON.parse(result.stdout);
    assert.equal(error.code, 'usage');
    assert.equal(error.text, 'varion publish: --file needs a value');
  }
});

test('JSON output follows the last boolean option, including inline values', async () => {
  const text = await run('--version', '--json=false');
  assert.equal((await run('--version', '--json', '--json=false')).stdout, text.stdout);
  const enabled = await run('--version', '--json=false', '--json=true');
  assert.equal(JSON.parse(enabled.stdout).version, text.stdout.trim());
  const failed = await run('build', '--invalid', '--json=true');
  assert.equal(failed.stderr, '');
  assert.equal(JSON.parse(failed.stdout).code, 'usage');
});

test('after --, help and JSON flags are ordinary positional arguments', async () => {
  const result = await run('check', '-C', empty, '--', '--json', '--help');
  assert.equal(result.code, 1);
  assert.equal(result.stdout, '');
  assert.match(result.stderr, /unexpected arguments: --json --help/);
});

test('invalid options have the same error code in both languages', async () => {
  const previous = getLocale();
  try {
    for (const [locale, message, booleanError] of [
      ['en', 'unexpected arguments', '--release expects true or false'],
      ['ru', 'лишние аргументы', 'для --release укажите true или false'],
    ]) {
      setLocale(locale);
      const { stdout } = await run('check', '-C', empty, 'extra', '--json=true');
      const error = JSON.parse(stdout);
      assert.equal(error.code, 'usage');
      assert.equal(error.text, `varion check: ${message}: extra`);
      const invalid = await run('build', '-C', empty, '--release=maybe', '--json');
      const flag = JSON.parse(invalid.stdout);
      assert.equal(flag.code, 'usage');
      assert.equal(flag.text, `varion build: ${booleanError}`);
    }
  } finally {
    setLocale(previous);
  }
});
