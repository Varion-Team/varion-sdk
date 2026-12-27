import assert from 'node:assert/strict';
import path from 'node:path';
import test, { after } from 'node:test';
import { main } from '../../src/cli/cli.mjs';
import { resourceWarnings, unknownSettings } from '../../src/cli/deploy-bundle.mjs';
import { serverExecutableName } from '../../src/shared/engine.mjs';
import { cleanupTempDirs, FAKE_TOOLS, tempDir, writeFiles } from './helpers.mjs';

after(cleanupTempDirs);

test('a release without a package of [build] external is packed with a warning that names it', async () => {
  const engine = path.join(tempDir(), 'engine');
  writeFiles(engine, {
    [serverExecutableName()]: 'not a program',
    'version.json': JSON.stringify({ version: '1.0.97', channel: 'rc', protocol: 26 }),
  });
  const root = tempDir();
  writeFiles(root, {
    'varion.toml': `
[project]
name = "city"

[engine]
path = ${JSON.stringify(engine)}

[build]
typecheck = false
external = ["better-sqlite3", "@scope/images/fast", "@scope/images", "brought", "node:fs", "crypto", "./local.js", "D:/local.js", "#alias", "*.node"]
copy = ["node_modules/brought"]
`,
    'src/server/index.ts': 'export const side = "server";\n',
    'node_modules/better-sqlite3/index.js': '',
    'node_modules/brought/index.js': '',
    ...FAKE_TOOLS,
  });
  let text = '';
  const write = (chunk) => (text += chunk);
  const argv = ['deploy', 'test', '--pack-only', '--no-validate', '-C', root];
  assert.equal(await main(argv, { stdout: { write }, stderr: { write } }), 0, text);
  const named = [...text.matchAll(/the release has no package (\S+),.*copy = \["([^"]+)"\]/g)];
  assert.deepEqual(
    named.map(([, name, copy]) => [name, copy]),
    [
      ['better-sqlite3', 'node_modules/better-sqlite3'],
      ['@scope/images', 'node_modules/@scope/images'],
    ],
  );
});

test('what the server warns about in the files of a release is told, and nothing else of its log', () => {
  const log = [
    '== Varion Engine 1.0.125 ("Genesis") — protocol v26 ==',
    '[2026-12-26 09:34:40.342] [info] [config] resources=2 modules=0',
    "[2026-12-26 09:34:40.345] [warn] [res] WARNING unrecognised key 'client-mian' in resources\\boxes\\resource.toml — ignored",
    "[2026-12-26 09:34:40.346] [info] [res] WARNING: pre-boot stream 'boxes/a.ytyp' is plaintext",
    "[2026-12-26 09:34:40.356] [ok] [res] loaded 'boxes' (type=dlc, 1 client file(s), 1 read)",
    '',
  ].join('\r\n');
  assert.deepEqual(resourceWarnings(log), [
    "unrecognised key 'client-mian' in resources\\boxes\\resource.toml — ignored",
    "pre-boot stream 'boxes/a.ytyp' is plaintext",
  ]);
});

test('a misspelled setting of a release is named by its place in varion.toml', () => {
  const log = [
    "[2026-12-26 13:20:11.101] [warn] [config] WARNING unrecognised key at line 3: 'maxPlayer' — ignored",
    "[2026-12-26 13:20:11.101] [warn] [config] WARNING unrecognised key at line 9: 'pasword' — ignored",
    '[2026-12-26 13:20:11.102] [info] [config] resources=1 modules=0',
  ].join('\r\n');
  const config = {
    server: { maxPlayer: 64 },
    env: { prod: { server: { pasword: 'closed-test' } } },
  };
  assert.deepEqual(unknownSettings(log, config, 'prod'), [
    '[server].maxPlayer',
    '[env.prod].pasword',
  ]);
  assert.deepEqual(unknownSettings(log, config, null), ['[server].maxPlayer', '[server].pasword']);
  assert.deepEqual(unknownSettings('', config, 'prod'), []);
});
