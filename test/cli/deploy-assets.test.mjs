import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import test, { after } from 'node:test';
import { overridesFor } from '../../src/cli/commands/deploy.mjs';
import { serverPartSha256, writeBundle } from '../../src/cli/deploy-bundle.mjs';
import {
  buildDeployRequest,
  DeployError,
  initKeys,
  showKey,
  signDeployRequest,
  verifyDeployRequest,
} from '../../src/deploy/client.mjs';
import { openZip, ZipWriter } from '../../src/shared/zip.mjs';
import {
  ensureAssets,
  findAssets,
  lockAssets,
  obtainAsset,
  placeAsset,
  readAssetsLock,
} from '../../src/cli/assets.mjs';
import { loadProject } from '../../src/cli/config.mjs';
import { createMemoryOutput } from '../../src/cli/output.mjs';
import { buildZip } from '../host/fixtures/zip-writer.mjs';
import { CLI_DIR, cleanupTempDirs, serve, sha256, tempDir, writeFiles } from './helpers.mjs';

after(cleanupTempDirs);

async function writeZip(file, entries) {
  const zip = new ZipWriter(file);
  for (const [name, data] of Object.entries(entries)) await zip.addBuffer(name, Buffer.from(data));
  await zip.close();
}

const TOML =
  '[project]\nname = "demo"\n[engine]\nversion = "1.0.75"\n[env.test]\nname = "T"\n[env.preview]\nname = "P"\n';

test('deploy bundle: release.json format 1, sorted files, no secrets, packs by hash only', async () => {
  const root = tempDir();
  writeFiles(root, { 'varion.toml': TOML });
  const project = loadProject(root);
  const staging = path.join(root, 'staging');
  writeFiles(staging, {
    'server.toml': 'name = "T"\n',
    '.env': 'DB_PASSWORD=secret\n',
    'server.pid': '{}',
    'logs/server.log': 'log',
    'resources/demo/resource.toml': 'type = "js"\n',
    'resources/demo/server/index.js': 'x',
    'resources/demo/client/index.js': 'y',
    'resources/rp_cars/resource.toml': 'type = "rpf"\n',
    'resources/rp_cars/__stream.cfg': '{}',
    'resources/rp_cars/dlc.rpf': 'BIG',
    'resources/rp_cars/.varion-asset.json': '{}',
  });
  const assets = [
    {
      name: 'rp_cars',
      sha256: sha256(Buffer.from('BIG')),
      size: 3,
      url: 'https://cdn.example/x',
      file: 'resources/rp_cars/dlc.rpf',
    },
  ];
  const createdAt = new Date('2026-10-28T19:05:07Z');
  const bundle = await writeBundle({
    project,
    env: 'test',
    staging,
    engine: { version: '1.0.75', channel: 'rc' },
    outDir: path.join(root, 'out'),
    createdAt,
    assets,
  });
  assert.match(bundle.releaseId, /^20261028-190507-[0-9a-f]{8}$/);
  const bytes = fs.readFileSync(bundle.zip);
  assert.equal(bundle.sha256, sha256(bytes));
  assert.equal(bundle.size, bytes.length);
  const zip = await openZip(bundle.zip);
  try {
    const { entries } = zip;
    assert.equal(entries[0].name, 'release.json');
    const manifest = JSON.parse((await zip.readBuffer(entries[0], 1 << 20)).toString('utf8'));
    assert.deepEqual(Object.keys(manifest), [
      'format',
      'project',
      'releaseId',
      'env',
      'createdAt',
      'engine',
      'files',
      'assets',
    ]);
    assert.equal(manifest.format, 1);
    assert.equal(manifest.project, 'demo');
    assert.equal(manifest.env, 'test');
    assert.equal(manifest.releaseId, bundle.releaseId);
    assert.deepEqual(manifest.engine, { version: '1.0.75', channel: 'rc' });
    const paths = manifest.files.map((file) => file.path);
    assert.deepEqual(paths, [
      'resources/demo/client/index.js',
      'resources/demo/resource.toml',
      'resources/demo/server/index.js',
      'resources/rp_cars/__stream.cfg',
      'resources/rp_cars/resource.toml',
      'server.toml',
    ]);
    assert.deepEqual(
      manifest.files.map((file) => Object.keys(file)),
      paths.map(() => ['path', 'size', 'sha256']),
    );
    assert.deepEqual(
      entries.slice(1).map((entry) => entry.name),
      paths,
      'the bundle holds the files in the order of release.json',
    );
    for (const file of manifest.files) {
      const entry = entries.find((item) => item.name === file.path);
      const content = await zip.readBuffer(entry, 1 << 20);
      assert.equal(content.length, file.size);
      assert.equal(sha256(content), file.sha256);
    }
    assert.deepEqual(manifest.assets, assets);
    assert.equal(bundle.releaseId.slice(-8), serverPartSha256(manifest.files).slice(0, 8));
  } finally {
    await zip.close();
  }
  assert.equal(overridesFor(project.config, 'test'), 'test');
  assert.equal(overridesFor(project.config, 'preview-feat-x'), 'preview');
  assert.equal(overridesFor(project.config, 'prod'), null);
});

const ed25519Pem = () =>
  crypto.generateKeyPairSync('ed25519').privateKey.export({ format: 'pem', type: 'pkcs8' });

test('deploy key: VARION_DEPLOY_KEY wins over the keys folder and signs requests', () => {
  const dir = tempDir('varion-cli-keys-');
  const folderKey = initKeys({ env: {}, dir });
  assert.equal(folderKey.created, true);
  assert.equal(folderKey.source, 'file');
  const pem = ed25519Pem();
  const env = { VARION_DEPLOY_KEY: pem };
  const shown = showKey({ env, dir });
  assert.equal(shown.source, 'env');
  assert.notEqual(shown.publicKey, folderKey.publicKey);
  assert.equal(shown.privateKeyPath, undefined);
  const oneLine = { VARION_DEPLOY_KEY: pem.trim().replaceAll('\n', '\\n') };
  assert.equal(showKey({ env: oneLine, dir }).publicKey, shown.publicKey);

  const request = buildDeployRequest({
    env: 'test',
    project: 'demo',
    releaseId: '20261028-190507-0123abcd',
    serverId: '42',
    sha256: 'a'.repeat(64),
  });
  const signed = signDeployRequest(request, { env, dir });
  assert.equal(signed.publicKey, shown.publicKey);
  assert.ok(verifyDeployRequest(signed));

  assert.deepEqual(initKeys({ env, dir }), { ...shown, created: false });
  assert.throws(
    () => initKeys({ env, dir, force: true }),
    (error) => error instanceof DeployError && error.code === 'env_key',
  );
  assert.equal(showKey({ env: {}, dir }).publicKey, folderKey.publicKey, 'the folder key stays');
});

test('deploy key: a wrong VARION_DEPLOY_KEY is refused, a missing key names both places', () => {
  const dir = tempDir('varion-cli-keys-');
  assert.throws(
    () => showKey({ env: { VARION_DEPLOY_KEY: 'not a key' }, dir }),
    (error) =>
      error instanceof DeployError &&
      error.code === 'bad_key' &&
      /VARION_DEPLOY_KEY is not a PEM private key/.test(error.message),
  );
  const ec = crypto
    .generateKeyPairSync('ec', { namedCurve: 'P-256' })
    .privateKey.export({ format: 'pem', type: 'pkcs8' });
  assert.throws(() => showKey({ env: { VARION_DEPLOY_KEY: ec }, dir }), /key type is ec/);
  assert.throws(
    () => showKey({ env: {}, dir }),
    (error) => error.code === 'no_key' && /varion keys init.*VARION_DEPLOY_KEY/.test(error.message),
  );
});

test('varion keys show says when the key comes from VARION_DEPLOY_KEY', () => {
  const result = spawnSync(
    process.execPath,
    [path.join(CLI_DIR, 'bin', 'varion.mjs'), 'keys', 'show', '--json'],
    {
      encoding: 'utf8',
      env: {
        ...process.env,
        VARION_KEYS_DIR: tempDir('varion-cli-keys-'),
        VARION_DEPLOY_KEY: ed25519Pem(),
      },
    },
  );
  assert.equal(result.status, 0, result.stderr);
  const events = result.stdout
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => JSON.parse(line));
  assert.equal(events.find((event) => event.type === 'key')?.source, 'env');
  assert.ok(
    events.some((event) => event.type === 'info' && /VARION_DEPLOY_KEY/.test(event.text)),
    result.stdout,
  );
});

test('assets: downloaded by URL into the per-PC cache, checked, placed; wrong bytes are refused', async () => {
  const home = tempDir();
  const previousHome = process.env.VARION_HOME;
  process.env.VARION_HOME = home;
  const pack = crypto.randomBytes(4096);
  const http = await serve({
    '/packs/cars.rpf': pack,
    '/packs/bad.rpf': Buffer.from('not the pack'),
  });
  try {
    const root = tempDir();
    const lock = {
      schemaVersion: 1,
      assets: [
        {
          name: 'rp_cars',
          kind: 'dlc',
          sha256: sha256(pack),
          size: pack.length,
          url: `${http.base}/packs/cars.rpf`,
          mount: 'cars',
        },
      ],
    };
    writeFiles(root, {
      'varion.toml': `${TOML}[assets]\n`,
      'assets.lock.json': JSON.stringify(lock),
    });
    const project = loadProject(root);
    const output = createMemoryOutput();
    const serverDir = path.join(root, '.varion', 'server');
    assert.deepEqual(await ensureAssets(project, output, { serverDir }), ['rp_cars']);
    const cached = path.join(home, 'cache', 'assets', sha256(pack));
    assert.ok(fs.readFileSync(cached).equals(pack));
    const placed = path.join(serverDir, 'resources', 'rp_cars');
    assert.ok(fs.readFileSync(path.join(placed, 'dlc.rpf')).equals(pack));
    assert.match(
      fs.readFileSync(path.join(placed, 'resource.toml'), 'utf8'),
      /type = "rpf"[\s\S]*dlc-mount = "cars"/,
    );
    assert.equal(
      fs.readFileSync(path.join(placed, '__stream.cfg'), 'utf8'),
      '{"files":["dlc.rpf"]}',
    );
    const hits = http.hits.length;
    assert.equal(await placeAsset(serverDir, lock.assets[0], cached), 'kept');
    await ensureAssets(project, output, { serverDir });
    assert.equal(http.hits.length, hits, 'cached: no second download');

    const bad = {
      name: 'rp_bad',
      kind: 'dlc',
      sha256: sha256(pack),
      size: 12,
      url: `${http.base}/packs/bad.rpf`,
    };
    await assert.rejects(obtainAsset(project, bad, output), /SHA-256 of the download/);
    assert.deepEqual(
      fs.readdirSync(path.join(home, 'cache', 'assets')),
      [sha256(pack)],
      'nothing else in the cache',
    );
    assert.deepEqual(readAssetsLock(path.join(root, 'nope.json')).assets, []);
    fs.writeFileSync(
      path.join(root, 'broken.json'),
      JSON.stringify({
        schemaVersion: 1,
        assets: [{ name: 'X Y', kind: 'dlc', sha256: 'z', size: 1 }],
      }),
    );
    assert.throws(() => readAssetsLock(path.join(root, 'broken.json')), /name must be lowercase/);
  } finally {
    if (previousHome === undefined) delete process.env.VARION_HOME;
    else process.env.VARION_HOME = previousHome;
    await http.close();
  }
});

test('assets: an author locks the files of the source folder and uses them directly', async () => {
  const home = tempDir();
  const previousHome = process.env.VARION_HOME;
  process.env.VARION_HOME = home;
  try {
    const root = tempDir();
    writeFiles(root, {
      'varion.toml': `${TOML}[assets]\nsource = "packs"\nurl = "https://cdn.example/demo/{sha256}"\n`,
      'packs/rp_maps.rpf': '7FPR MAPS',
      'packs/rp_peds/dlc.rpf': '7FPR PEDS',
      'packs/notes.txt': 'skip',
    });
    const project = loadProject(root);
    const output = createMemoryOutput();
    const lock = await lockAssets(project, output);
    assert.deepEqual(
      lock.assets.map((asset) => [asset.name, asset.kind, asset.size, asset.source]).sort(),
      [
        ['rp_maps', 'dlc', 9, 'rp_maps.rpf'],
        ['rp_peds', 'dlc', 9, 'rp_peds/dlc.rpf'],
      ],
    );
    const maps = lock.assets.find((asset) => asset.name === 'rp_maps');
    assert.equal(maps.url, `https://cdn.example/demo/${sha256(Buffer.from('7FPR MAPS'))}`);
    assert.deepEqual(
      readAssetsLock(project.config.assets.lock),
      JSON.parse(fs.readFileSync(project.config.assets.lock, 'utf8')),
    );
    const serverDir = path.join(root, '.varion', 'server');
    assert.deepEqual((await ensureAssets(project, output, { serverDir })).sort(), [
      'rp_maps',
      'rp_peds',
    ]);
    assert.equal(
      fs.readFileSync(path.join(serverDir, 'resources', 'rp_peds', 'dlc.rpf'), 'utf8'),
      '7FPR PEDS',
    );
    assert.equal(
      fs.existsSync(path.join(home, 'cache', 'assets')),
      false,
      "the author's own files are not copied into the cache",
    );
    // an edited pack is recorded again by itself, with no word to say about it
    fs.writeFileSync(path.join(root, 'packs', 'rp_maps.rpf'), '7FPR MAPS v2');
    await ensureAssets(project, output, { serverDir });
    const again = readAssetsLock(project.config.assets.lock).assets.find(
      (asset) => asset.name === 'rp_maps',
    );
    assert.equal(again.sha256, sha256(Buffer.from('7FPR MAPS v2')));
    assert.equal(again.url, `https://cdn.example/demo/${again.sha256}`);
    assert.ok(!output.events().some((event) => event.type === 'warn'));
    assert.equal(
      fs.readFileSync(path.join(serverDir, 'resources', 'rp_maps', 'dlc.rpf'), 'utf8'),
      '7FPR MAPS v2',
    );
  } finally {
    if (previousHome === undefined) delete process.env.VARION_HOME;
    else process.env.VARION_HOME = previousHome;
  }
});

test('assets: moving an unchanged pack updates its path and preserves other locked packs', async () => {
  const root = tempDir();
  writeFiles(root, {
    'varion.toml': TOML,
    'assets-source/urus.rpf': '7FPR URUS',
    'assets-source/shared.rpf': '7FPR shared',
  });
  const project = loadProject(root);
  const output = createMemoryOutput();
  const first = await lockAssets(project, output);
  const file = (name) => path.join(root, 'assets-source', name);
  fs.renameSync(file('shared.rpf'), path.join(root, 'shared.rpf'));
  fs.mkdirSync(file('urus'));
  fs.renameSync(file('urus.rpf'), file('urus/dlc.rpf'));
  await lockAssets(project, output, { quiet: true });
  const moved = readAssetsLock(project.config.assets.lock);
  assert.equal(moved.assets.length, 2);
  const original = first.assets.find((a) => a.name === 'urus');
  assert.deepEqual(
    moved.assets.find((a) => a.name === 'urus'),
    {
      ...original,
      source: 'urus/dlc.rpf',
    },
  );
  await writeZip(file('urus.zip'), { 'resource.toml': 'type = "js"\n' });
  await assert.rejects(lockAssets(project, output), /the name is used twice/);
  assert.deepEqual(readAssetsLock(project.config.assets.lock), moved);
  fs.renameSync(file('urus/dlc.rpf'), path.join(root, 'dlc.rpf'));
  const updated = await lockAssets(project, output);
  assert.equal(updated.assets.find((a) => a.name === 'urus').kind, 'resource');
});

test('assets: a pack dropped into assets-source needs no line in varion.toml and no command', async () => {
  const root = tempDir();
  writeFiles(root, { 'varion.toml': TOML, 'assets-source/urus.rpf': '7FPR URUS' });
  const project = loadProject(root);
  const output = createMemoryOutput();
  const serverDir = path.join(root, '.varion', 'server');
  assert.deepEqual(await ensureAssets(project, output, { serverDir }), ['urus']);
  assert.equal(
    fs.readFileSync(path.join(serverDir, 'resources', 'urus', 'dlc.rpf'), 'utf8'),
    '7FPR URUS',
  );
  assert.deepEqual(
    readAssetsLock(path.join(root, 'assets.lock.json')).assets.map((asset) => asset.name),
    ['urus'],
  );
  // an address added to varion.toml later reaches the pack that is already recorded
  writeFiles(root, {
    'varion.toml': `${TOML}[assets]
url = "https://cdn.example/{file}"
`,
  });
  await ensureAssets(loadProject(root), output, { serverDir });
  assert.equal(
    readAssetsLock(path.join(root, 'assets.lock.json')).assets[0].url,
    'https://cdn.example/urus.rpf',
  );
  // a project without the folder has no assets at all
  const bare = tempDir();
  writeFiles(bare, { 'varion.toml': TOML });
  assert.deepEqual(await ensureAssets(loadProject(bare), output, { serverDir }), []);
  assert.equal(fs.existsSync(path.join(bare, 'assets.lock.json')), false);
});

test('assets: files that are not packs are named, with the place a pack goes to', async () => {
  const root = tempDir();
  writeFiles(root, {
    'varion.toml': TOML,
    'assets-source/good.rpf': '7FPR',
    'assets-source/mod.rar': 'Rar!',
    'assets-source/mod.oiv': 'PK',
    'assets-source/car.yft': 'RSC7',
    'assets-source/loose/car.ytd': 'RSC7',
    'assets-source/urus/dlcpacks/urus/dlc.rpf': '7FPR',
    'assets-source/README.txt': 'how to install',
    'assets-source/._good.rpf': 'macOS',
    'assets-source/.cache/x.bin': '',
  });
  const output = createMemoryOutput();
  const serverDir = path.join(root, '.varion', 'server');
  assert.deepEqual(await ensureAssets(loadProject(root), output, { serverDir }), ['good']);
  const warnings = output.events().filter((event) => event.type === 'warn');
  assert.equal(warnings.length, 1);
  assert.match(
    warnings[0].text,
    /^skipped in assets-source: car\.yft, loose\/, mod\.oiv, mod\.rar, urus\/dlcpacks\/urus\/dlc\.rpf\. Put packs here as <name>\.rpf or <name>\/dlc\.rpf/,
  );
  for (let i = 0; i < 9; i++) fs.writeFileSync(path.join(root, 'assets-source', `${i}.ydr`), '');
  const long = createMemoryOutput();
  await findAssets(loadProject(root), long);
  assert.match(long.events()[0].text, /0\.ydr, .*8\.ydr, car\.yft, \.\.\. and 4 more\. Put/);
});

test('assets: a pack that cannot be used stops the command before the lock is written', async () => {
  const cases = [
    ['[Add-On] Urus.rpf', '7FPR', /assets-source\/\[Add-On\] Urus\.rpf: the name of a pack must/],
    ['Машина.rpf', '7FPR', /assets-source\/Машина\.rpf: the name of a pack must start with a/],
    ['[cars]/dlc.rpf', '7FPR', /assets-source\/\[cars\]: the name of a pack must start with a/],
    ['page.rpf', '<!DOCTYPE html>', /assets-source\/page\.rpf: this is not an RPF7 archive/],
    ['cut/dlc.rpf', '7F', /assets-source\/cut\/dlc\.rpf: this is not an RPF7 archive/],
    ['text.zip', 'no zip', /assets-source\/text\.zip: not a ZIP archive\. Only a ZIP of a ready/],
  ];
  for (const [name, content, message] of cases) {
    const root = tempDir();
    writeFiles(root, {
      'varion.toml': TOML,
      'assets-source/0.rpf': '7FPR',
      [`assets-source/${name}`]: content,
    });
    const project = loadProject(root);
    const output = createMemoryOutput();
    await assert.rejects(lockAssets(project, output, { quiet: true }), message);
    assert.equal(fs.existsSync(path.join(root, 'assets.lock.json')), false, name);
    // once the file is renamed or replaced, nothing of the failure is left
    fs.rmSync(path.join(root, 'assets-source', name.split('/')[0]), { recursive: true });
    writeFiles(root, { 'assets-source/Urus (1).rpf': '7FPR' });
    const lock = await lockAssets(project, output, { quiet: true });
    assert.deepEqual(
      lock.assets.map((asset) => asset.name),
      ['0', 'urus__1_'],
    );
  }
});

test('assets: only a ZIP of a ready resource is taken, a mod archive is not', async () => {
  const root = tempDir();
  writeFiles(root, { 'varion.toml': TOML });
  const file = (name) => path.join(root, 'assets-source', name);
  await writeZip(file('hud.zip'), { 'resource.toml': 'type = "js"\n', 'client/index.js': '1' });
  await writeZip(file('boxed.zip'), { 'boxed/resource.toml': 'type = "js"\n', 'boxed/a.js': '1' });
  const project = loadProject(root);
  const output = createMemoryOutput();
  const serverDir = path.join(root, '.varion', 'server');
  assert.deepEqual(await ensureAssets(project, output, { serverDir }), ['boxed', 'hud']);
  const before = fs.readFileSync(path.join(root, 'assets.lock.json'), 'utf8');
  await writeZip(file('mod.zip'), { 'urus/dlc.rpf': '7FPR', 'README.txt': 'how to install' });
  await assert.rejects(
    ensureAssets(project, output, { serverDir }),
    /assets-source\/mod\.zip: the archive has no resource\.toml/,
  );
  // the file next to the folder keeps resource.toml out of the root of the resource
  await writeZip(file('mod.zip'), { 'mod/resource.toml': 'type = "js"\n', 'README.txt': '' });
  await assert.rejects(lockAssets(project, output), /mod\.zip: the archive has no resource\.toml/);
  // Windows writes Cyrillic names in the old console encoding
  const zip = buildZip([{ name: 'xx.txt', data: 'x', utf8: false }]);
  const old = zip.toString('latin1').replaceAll('xx.txt', '\x8f\xe0.txt');
  fs.writeFileSync(file('mod.zip'), old, 'latin1');
  await assert.rejects(
    lockAssets(project, output),
    /mod\.zip: a file name in the archive is not UTF-8\. Only a ZIP of a ready resource goes here/,
  );
  assert.equal(fs.readFileSync(path.join(root, 'assets.lock.json'), 'utf8'), before);
});
