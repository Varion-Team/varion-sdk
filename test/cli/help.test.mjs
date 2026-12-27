import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test, { after } from 'node:test';
import { main } from '../../src/cli/cli.mjs';
import { getLocale, setLocale } from '../../src/i18n/index.mjs';
import { cleanupTempDirs, tempDir } from './helpers.mjs';

after(cleanupTempDirs);

async function run(...args) {
  let stdout = '';
  let stderr = '';
  const code = await main(args, {
    stdout: { write: (text) => (stdout += text) },
    stderr: { write: (text) => (stderr += text) },
  });
  return { code, stdout, stderr };
}

test('varion <command> --help has a line for every option the command takes', async () => {
  const general = (await run('--help')).stdout;
  const commands = new Set([...general.matchAll(/^ {2}varion ([a-z]+)/gm)].map(([, name]) => name));
  assert.equal(commands.size, 19);
  // varion host has a parser and a help of its own
  commands.delete('host');
  for (const command of commands) {
    const help = await run(command, '--help');
    assert.equal(help.code, 0, command);
    assert.equal(help.stderr, '', command);
    assert.match(help.stdout, new RegExp(`^ {2}varion ${command}\\b`));
    assert.match(help.stdout, /\n\nAll options: https:\/\/docs\.varionmp\.net\/en\/cli\n$/);
    // the parser names its options itself when it refuses one
    const refused = await run(command, '--nope');
    const known = /known: (.*)\)/.exec(refused.stderr)[1].split(', ');
    const explained = help.stdout.matchAll(/^ {2}(?:-\w, )?(--[a-z-]+)(?: \S+)? {2,}\S/gm);
    assert.deepEqual(
      [...explained].map(([, option]) => option),
      known,
      command,
    );
  }
});

test('--help wins over the rest of the line and starts nothing', async () => {
  const dir = path.join(tempDir(), 'demo');
  const asked = await run('new', 'demo', '--dir', dir, '--nope', '-h');
  assert.equal(asked.code, 0);
  assert.equal(asked.stdout, (await run('new', '--help')).stdout);
  assert.equal(fs.existsSync(dir), false);
  assert.equal((await run('db', 'stop', '--help')).stdout, (await run('db', '--help')).stdout);
  assert.deepEqual(await run('check', '--help', '--json'), { code: 0, stdout: '', stderr: '' });
});

test('the help points to the page in the language of the output', async () => {
  const before = getLocale();
  try {
    setLocale('ru');
    for (const args of [['--help'], ['dev', '--help']]) {
      assert.match(
        (await run(...args)).stdout,
        /\nВсе параметры: https:\/\/docs\.varionmp\.net\/ru\/cli\n$/,
      );
    }
  } finally {
    setLocale(before);
  }
});
