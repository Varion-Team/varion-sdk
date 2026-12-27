import fs from 'node:fs';
import path from 'node:path';
import { t } from '../i18n/index.mjs';
import { formatBytes } from '../shared/format.mjs';
import {
  ensureDir,
  linkOrCopy,
  readJson,
  removeTree,
  renameWithRetry,
  sha256File,
  toPosix,
  tryReadJson,
  walkFiles,
  writeJsonAtomic,
} from '../shared/fs.mjs';
import { download } from '../shared/http.mjs';
import { extractZip, openZip } from '../shared/zip.mjs';
import { CliError, downloadProgress } from './output.mjs';
import { assetCacheDir } from './paths.mjs';

const NAME = /^[a-z0-9][a-z0-9_.-]{0,63}$/;
const KINDS = ['dlc', 'resource'];
const PLACED = '.varion-asset.json';
// notes, pictures and system files next to the packs need no word about them
const NOTE = /^(thumbs\.db|desktop\.ini)$|\.(txt|md|pdf|url|png|jpe?g)$/i;
export const RPF7 = 0x52504637;

export function assetsActive(project) {
  const { declared, lock, source } = project.config.assets;
  return declared || fs.existsSync(lock) || Boolean(source && fs.existsSync(source));
}

export function readAssetsLock(file) {
  if (!fs.existsSync(file)) return { schemaVersion: 1, assets: [] };
  const lockName = path.basename(file);
  const lock = readJson(file);
  if (lock?.schemaVersion !== 1 || !Array.isArray(lock.assets)) {
    throw new CliError(
      t('{file}: expected { "schemaVersion": 1, "assets": [...] }', { file: lockName }),
    );
  }
  const names = new Set();
  for (const asset of lock.assets) {
    const where = `${lockName}: ${asset?.name || t('(no name)')}`;
    const fail = (message) => {
      throw new CliError(`${where}: ${message}`);
    };
    if (!NAME.test(String(asset?.name))) {
      fail(
        t(
          'the name must be lowercase a-z, digits, _ . - and start with a letter or a digit. Delete this entry: varion records the pack again',
        ),
      );
    }
    if (names.has(asset.name)) fail(t('the name is used twice'));
    names.add(asset.name);
    if (!KINDS.includes(asset.kind)) fail(t('kind must be "dlc" or "resource"'));
    if (!/^[0-9a-f]{64}$/.test(String(asset.sha256))) fail(t('sha256 must be 64 hex digits'));
    if (!Number.isSafeInteger(asset.size) || asset.size < 0) {
      fail(t('size must be the size in bytes'));
    }
    if (
      asset.url !== undefined &&
      asset.url !== null &&
      !/^https:\/\//.test(asset.url) &&
      !/^http:\/\/(127\.0\.0\.1|localhost)[:/]/.test(asset.url)
    ) {
      fail(t('url must be an https:// address'));
    }
    if (
      asset.kind === 'dlc' &&
      asset.mount !== undefined &&
      !/^[a-z0-9_]{1,90}$/.test(asset.mount)
    ) {
      fail(t('mount must be lowercase a-z, digits and _'));
    }
  }
  return lock;
}

function writeAssetsLock(file, lock) {
  writeJsonAtomic(file, { schemaVersion: 1, assets: lock.assets });
}

function localSource(project, asset) {
  const root = project.config.assets.source;
  if (!root) return null;
  const candidates = asset.source
    ? [asset.source]
    : asset.kind === 'dlc'
      ? [`${asset.name}.rpf`, `${asset.name}/dlc.rpf`]
      : [`${asset.name}.zip`];
  for (const candidate of candidates) {
    const full = path.resolve(root, candidate);
    if (fs.existsSync(full) && fs.statSync(full).isFile()) return full;
  }
  return null;
}

async function hashCached(project, file) {
  const cacheFile = path.join(project.paths.work, 'assets-hashes.json');
  const cache = tryReadJson(cacheFile, {});
  const stat = fs.statSync(file);
  const known = cache[file];
  if (known && known.size === stat.size && known.mtimeMs === stat.mtimeMs) return known.sha256;
  const { sha256 } = await sha256File(file);
  cache[file] = { size: stat.size, mtimeMs: stat.mtimeMs, sha256 };
  writeJsonAtomic(cacheFile, cache);
  return sha256;
}

export async function obtainAsset(
  project,
  asset,
  output,
  { env = process.env, offline = false } = {},
) {
  const local = localSource(project, asset);
  if (local) {
    const hash = await hashCached(project, local);
    if (hash !== asset.sha256 || fs.statSync(local).size !== asset.size) {
      output.warn(
        t(
          '{name}: {file} does not match {lock}, using it as it is (update the lock: varion assets lock)',
          {
            name: asset.name,
            file: local,
            lock: path.basename(project.config.assets.lock),
          },
        ),
      );
    }
    return { file: local, from: 'source' };
  }
  const cacheDir = assetCacheDir(env);
  const cached = path.join(cacheDir, asset.sha256);
  if (fs.existsSync(cached) && fs.statSync(cached).size === asset.size)
    return { file: cached, from: 'cache' };
  if (offline) {
    throw new CliError(t('{name}: not in the cache {dir}', { name: asset.name, dir: cacheDir }));
  }
  if (!asset.url) {
    throw new CliError(
      t(
        '{name}: not in the cache or in [assets] source, and {lock} has no url for it. Put the pack back or delete its entry from {lock}',
        { name: asset.name, lock: path.basename(project.config.assets.lock) },
      ),
    );
  }
  const partial = `${cached}.download-${process.pid}`;
  output.info(
    t('{name}: downloading {size} from {url}', {
      name: asset.name,
      size: formatBytes(asset.size),
      url: asset.url,
    }),
  );
  ensureDir(cacheDir);
  fs.rmSync(partial, { force: true });
  try {
    const { sha256 } = await download(asset.url, partial, {
      what: asset.name,
      expectedSize: asset.size,
      onProgress: downloadProgress(output, asset.url, asset.name),
    });
    if (sha256 !== asset.sha256) {
      throw new CliError(
        t('{name}: the SHA-256 of the download ({sha256}) does not match the lock, file refused', {
          name: asset.name,
          sha256,
        }),
      );
    }
    await renameWithRetry(partial, cached);
  } catch (error) {
    fs.rmSync(partial, { force: true });
    throw error;
  }
  const text = t('{name}: downloaded and checked (SHA-256)', { name: asset.name });
  output.event(
    'asset',
    { name: asset.name, sha256: asset.sha256, downloaded: true },
    `[${output.prefix}] ${text}`,
  );
  return { file: cached, from: 'download' };
}

export async function placeAsset(serverDir, asset, file) {
  const dir = path.join(serverDir, 'resources', asset.name);
  const marker = path.join(dir, PLACED);
  const placed = tryReadJson(marker, null);
  if (placed && placed.sha256 === asset.sha256 && placed.kind === asset.kind) {
    const main = asset.kind === 'dlc' ? path.join(dir, 'dlc.rpf') : null;
    if (!main || (fs.existsSync(main) && fs.statSync(main).size === asset.size)) return 'kept';
  }
  removeTree(dir);
  ensureDir(dir);
  let how = 'unpacked';
  if (asset.kind === 'dlc') {
    how = linkOrCopy(file, path.join(dir, 'dlc.rpf'), { replace: true });
    const mount = asset.mount || asset.name.replace(/[^a-z0-9_]/g, '_');
    const comment = t('Pack {name} ({sha256}) from assets.lock.json, placed by varion.', {
      name: asset.name,
      sha256: asset.sha256.slice(0, 12),
    });
    fs.writeFileSync(path.join(dir, '__stream.cfg'), '{"files":["dlc.rpf"]}', 'utf8');
    fs.writeFileSync(
      path.join(dir, 'resource.toml'),
      `# ${comment}\ntype = "rpf"\nmain = "__stream.cfg"\ndlc-mount = "${mount}"\ndeps = []\n`,
      'utf8',
    );
  } else {
    await extractZip(file, dir, { windowsSeparators: true });
    if (!fs.existsSync(path.join(dir, 'resource.toml'))) {
      throw new CliError(
        t(
          '{name}: the archive has no resource.toml (kind "resource" is a ZIP of a ready resource folder)',
          {
            name: asset.name,
          },
        ),
      );
    }
  }
  writeJsonAtomic(marker, { name: asset.name, kind: asset.kind, sha256: asset.sha256 });
  return how;
}

export async function ensureAssets(
  project,
  output,
  { serverDir, env = process.env, offline = false } = {},
) {
  if (!assetsActive(project)) return [];
  // a pack put into the source folder, or replaced there, is recorded by itself
  const { source } = project.config.assets;
  if (source && fs.existsSync(source)) await lockAssets(project, output, { quiet: true });
  const lock = readAssetsLock(project.config.assets.lock);
  const names = [];
  for (const asset of lock.assets) {
    const { file, from } = await obtainAsset(project, asset, output, { env, offline });
    const how = await placeAsset(serverDir, asset, file);
    if (how !== 'kept') {
      const notes = [from === 'source' ? t('from [assets] source') : t('from the cache')];
      if (how === 'link') notes.push(t('hard link'));
      const text = t('{name}: placed in resources/ ({how})', {
        name: asset.name,
        how: notes.join(', '),
      });
      output.event('asset', { name: asset.name, from, placed: how }, `[${output.prefix}] ${text}`);
    }
    names.push(asset.name);
  }
  return names;
}

function isRpf7(file) {
  const fd = fs.openSync(file, 'r');
  try {
    const magic = Buffer.alloc(4);
    return fs.readSync(fd, magic) === 4 && magic.readUInt32LE() === RPF7;
  } finally {
    fs.closeSync(fd);
  }
}

// Why a ZIP is not a ready resource, null when it is one. resource.toml lies where extractZip
// takes it from: in the root or in the only folder there.
async function resourceZipFault(file) {
  let zip;
  try {
    zip = await openZip(file);
  } catch (error) {
    return error.message;
  }
  await zip.close();
  const names = zip.entries
    .filter((entry) => !entry.isDirectory)
    .map((entry) => entry.name.replaceAll('\\', '/').toLowerCase());
  const folder = `${names[0]?.split('/')[0]}/`;
  const single = names.every((name) => name.startsWith(folder));
  return names.includes(single ? `${folder}resource.toml` : 'resource.toml')
    ? null
    : t('the archive has no resource.toml');
}

// The packs of the source folder. What cannot be used stops the command before the lock is
// written: a wrong entry there would break every next start.
export async function findAssets(project, output) {
  const { source } = project.config.assets;
  if (!source || !fs.existsSync(source)) return [];
  const folder = toPosix(path.relative(project.root, source));
  const found = [];
  const skipped = [];
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    // macOS puts ._urus.rpf next to urus.rpf
    if (entry.name.startsWith('.')) continue;
    if (entry.isFile() && /\.rpf$/i.test(entry.name))
      found.push({ kind: 'dlc', file: entry.name, name: entry.name.replace(/\.rpf$/i, '') });
    else if (entry.isFile() && /\.zip$/i.test(entry.name))
      found.push({ kind: 'resource', file: entry.name, name: entry.name.replace(/\.zip$/i, '') });
    else if (entry.isDirectory() && fs.existsSync(path.join(source, entry.name, 'dlc.rpf')))
      found.push({ kind: 'dlc', file: `${entry.name}/dlc.rpf`, name: entry.name });
    else if (entry.isDirectory() && !NOTE.test(entry.name)) {
      const files = walkFiles(path.join(source, entry.name));
      const deeper = files.find((file) => /\/dlc\.rpf$/i.test(file)) ?? '';
      skipped.push(`${entry.name}/${deeper}`);
    } else if (!NOTE.test(entry.name)) skipped.push(entry.name);
  }
  const files = new Map();
  for (const item of found) {
    const { file } = item;
    const name = item.name.toLowerCase().replace(/[^a-z0-9_.-]/g, '_');
    if (!NAME.test(name)) {
      throw new CliError(
        t(
          '{path}: the name of a pack must start with a Latin letter or a digit and have at most 64 characters. Rename the file or the folder.',
          { path: `${folder}/${file.split('/')[0]}` },
        ),
      );
    }
    if (files.has(name)) {
      throw new CliError(`${name} (${files.get(name)}, ${file}): ${t('the name is used twice')}`);
    }
    files.set(name, file);
    item.name = name;
    const shown = `${folder}/${file}`;
    if (item.kind === 'dlc' && !isRpf7(path.join(source, file))) {
      throw new CliError(
        t(
          '{path}: this is not an RPF7 archive. A web page or a ZIP may have been saved instead of the pack: download it again or remove the file.',
          { path: shown },
        ),
      );
    }
    const reason = item.kind === 'resource' && (await resourceZipFault(path.join(source, file)));
    if (reason) {
      throw new CliError(
        t(
          '{path}: {reason}. Only a ZIP of a ready resource goes here. Unpack a mod archive and put its dlc.rpf here as <name>/dlc.rpf',
          { path: shown, reason },
        ),
      );
    }
  }
  if (skipped.length) {
    const names = skipped.slice(0, 10);
    const count = skipped.length - names.length;
    if (count) names.push(t('... and {count} more', { count }));
    output.warn(
      t(
        'skipped in {dir}: {names}. Put packs here as <name>.rpf or <name>/dlc.rpf, and a ready resource as a ZIP with resource.toml. Unpack a mod archive first.',
        { dir: folder, names: names.join(', ') },
      ),
    );
  }
  return found;
}

export async function lockAssets(project, output, { quiet = false } = {}) {
  const { source, url, lock: lockFile } = project.config.assets;
  if (!source) {
    throw new CliError(
      t('nothing to lock: [assets] source (the folder with your packs) is not set'),
    );
  }
  if (!fs.existsSync(source)) {
    throw new CliError(t('[assets] source: no folder {dir}', { dir: source }));
  }
  const lock = readAssetsLock(lockFile);
  const known = new Map(lock.assets.map((asset) => [asset.name, asset]));
  let changed = 0;
  for (const item of await findAssets(project, output)) {
    const { name } = item;
    const asset = known.get(name) || { name, kind: item.kind };
    const file = path.join(source, item.file);
    const sha256 = await hashCached(project, file);
    const { size } = fs.statSync(file);
    // an address set in varion.toml after the pack was recorded reaches the lock too
    const address = url
      ? url
          .replace(/\{sha256\}/g, sha256)
          .replace(/\{name\}/g, name)
          .replace(/\{file\}/g, path.basename(item.file))
      : asset.url;
    if (
      asset.sha256 === sha256 &&
      asset.size === size &&
      asset.url === address &&
      asset.source === item.file &&
      asset.kind === item.kind
    )
      continue;
    Object.assign(asset, { sha256, size, source: item.file, kind: item.kind });
    if (item.kind !== 'dlc') delete asset.mount;
    if (address) asset.url = address;
    if (!known.has(name)) {
      known.set(name, asset);
      lock.assets.push(asset);
    }
    changed++;
    output.event(
      'asset',
      { name, sha256, size, locked: true },
      `[${output.prefix}] ${name}: ${sha256.slice(0, 12)}…, ${formatBytes(size)}`,
    );
  }
  if (quiet) {
    if (changed) writeAssetsLock(lockFile, lock);
    return lock;
  }
  writeAssetsLock(lockFile, lock);
  output.success(
    t('{file}: {count} assets, {changed} changed', {
      file: path.basename(lockFile),
      count: lock.assets.length,
      changed,
    }),
  );
  return lock;
}
