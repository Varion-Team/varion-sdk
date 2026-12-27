import fs from 'node:fs';
import { isBuiltin } from 'node:module';
import path from 'node:path';
import { t } from '../i18n/index.mjs';
import {
  removeTree,
  sha256,
  sha256File,
  utcStamp,
  walkFiles,
  writeJsonAtomic,
} from '../shared/fs.mjs';
import { ZipWriter } from '../shared/zip.mjs';
import { assetsActive, obtainAsset, readAssetsLock } from './assets.mjs';
import { createBuilder } from './build.mjs';
import { serverSettings } from './config.mjs';
import { CliError } from './output.mjs';
import { populateServerFolder } from './prepare.mjs';
import { runProgram } from './proc.mjs';
import { resourceDirOf } from './resource.mjs';
import { parseServerLine } from './server.mjs';

export async function prepareRelease(project, output, { engine, env, overrides, validate }) {
  const work = path.join(project.paths.deploy, env);
  const staging = path.join(work, 'server');
  removeTree(work);
  await buildRelease(project, output, { work, staging, overrides });
  warnAboutExternals(project, output, staging);
  if (validate) validateWithServer(engine, output, { work, staging, project, overrides });

  const { assets, packs } = await releasePacks(project, output);
  const bundle = await writeBundle({
    project,
    env,
    staging,
    engine,
    outDir: path.join(project.paths.releases, env),
    assets,
  });
  writeJsonAtomic(path.join(project.paths.releases, env, `${bundle.releaseId}.json`), {
    ...bundle.manifest,
    zipSha256: bundle.sha256,
    zipSize: bundle.size,
  });
  return { bundle, packs };
}

async function buildRelease(project, output, { work, staging, overrides }) {
  const settings = serverSettings(project.config, { envName: overrides, release: true });
  const builder = createBuilder(project, output, {
    outDir: staging,
    mapsDir: path.join(work, 'maps'),
    mode: 'release',
    envName: overrides,
  });
  try {
    const built = await builder.build();
    if (!built.ok)
      throw new CliError(t('the release build failed (errors above)'), { code: 'build_failed' });
    await populateServerFolder(project, output, { serverDir: staging, settings, writeEnv: false });
  } finally {
    await builder.dispose();
  }
}

// The build leaves the packages of [build] external out of the code. At home the mode finds them
// in the node_modules of the project; a server has only what the release brings.
function warnAboutExternals(project, output, staging) {
  const { external } = project.config.build;
  const names = external
    .filter((item) => !/^[./#]|[*:]/.test(item) && !isBuiltin(item))
    .map((item) => item.split('/', item.startsWith('@') ? 2 : 1).join('/'));
  const modules = path.join(resourceDirOf(project, staging), 'node_modules');
  for (const name of new Set(names)) {
    if (fs.existsSync(path.join(modules, name))) continue;
    output.warn(
      t(
        '[build] external: the release has no package {name}, and the game mode will not find it on the server. Add it and the packages it needs to [build] in varion.toml: copy = ["node_modules/{name}"]',
        { name },
      ),
    );
  }
}

// What the server says about the files of a resource without refusing them.
export function resourceWarnings(log) {
  return log
    .split(/\r?\n/)
    .map(parseServerLine)
    .filter(({ level, component }) => level === 'warn' && component === 'res')
    .map(({ text }) => text.replace(/^WARNING:?\s*/, ''));
}

// The settings that the server does not know, such as a misspelled `password`, by their place in
// varion.toml: the server counts the lines of the server.toml made from it.
export function unknownSettings(log, config, envName) {
  const own = envName ? config.env[envName].server : {};
  return [...log.matchAll(/\[config\] WARNING unrecognised key at line \d+: '([^']+)'/g)].map(
    ([, key]) => `${key in own ? `[env.${envName}]` : '[server]'}.${key}`,
  );
}

// The server packs the resources of the release as it would at its start, and says what is wrong.
function validateWithServer(engine, output, { work, staging, project, overrides }) {
  const packOut = path.join(work, 'pack-check');
  const check = runProgram(
    engine.exe,
    ['--config', path.join(staging, 'server.toml'), '--pack-resources', '--pack-output', packOut],
    { cwd: staging, env: { ...process.env, VARION_LOG_STYLE: 'plain' } },
  );
  removeTree(packOut);
  if (check.code !== 0) {
    const tail = `${check.stdout}${check.stderr}`.trim().split(/\r?\n/).slice(-15).join('\n');
    const refused = t(
      'the server refused the release resources (--pack-resources, exit code {code})',
      { code: check.code },
    );
    throw new CliError(`${refused}:\n${tail}`, { code: 'pack_failed' });
  }
  const log = `${check.stdout}\n${check.stderr}`;
  for (const key of unknownSettings(log, project.config, overrides))
    output.warn(`varion.toml: ${t('unknown key {key}, ignored', { key })}`);
  for (const warning of resourceWarnings(log)) output.warn(warning);
  output.info(
    t(
      'the server read the release resources and their settings; the code of the game mode was not run',
    ),
  );
}

// A DLC pack with an address is fetched by the host from there. One without goes from this
// computer along with the release, if the host does not have it yet. A resource archive is
// already in the bundle.
async function releasePacks(project, output) {
  const assets = [];
  const packs = [];
  if (!assetsActive(project)) return { assets, packs };
  for (const asset of readAssetsLock(project.config.assets.lock).assets) {
    if (asset.kind !== 'dlc') continue;
    const { name, sha256, size, url } = asset;
    if (!url) {
      // not having it here is no trouble while the server has it already
      const file = await obtainAsset(project, asset, output, { offline: true }).then(
        (found) => found.file,
        () => null,
      );
      packs.push({ name, sha256, size, file });
    }
    assets.push({ name, sha256, size, ...(url && { url }), file: `resources/${name}/dlc.rpf` });
  }
  return { assets, packs };
}

export function serverPartSha256(files) {
  return sha256(files.map((file) => `${file.path}\0${file.size}\0${file.sha256}\n`).join(''));
}

export async function writeBundle({
  project,
  env,
  staging,
  engine,
  outDir,
  createdAt = new Date(),
  assets = [],
}) {
  // packs go by hash, and .env stays on each server
  const byHash = new Set(assets.map((asset) => asset.file));
  const files = [];
  const relatives = walkFiles(staging, {
    // the server's own logs, not a folder of that name inside a resource
    skip: (name, isDirectory) => isDirectory && name === 'logs',
  });
  for (const relative of relatives) {
    if (
      relative === 'server.pid' ||
      relative === '.env' ||
      relative === 'release.json' ||
      byHash.has(relative) ||
      relative.endsWith('/.varion-asset.json')
    ) {
      continue;
    }
    if (relative !== 'server.toml' && !relative.startsWith('resources/')) continue;
    const { sha256: digest, size } = await sha256File(path.join(staging, ...relative.split('/')));
    files.push({ path: relative, size, sha256: digest });
  }
  files.sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
  const releaseId = `${utcStamp(createdAt)}-${serverPartSha256(files).slice(0, 8)}`;
  const manifest = {
    format: 1,
    project: project.config.project.name,
    releaseId,
    env,
    createdAt: createdAt.toISOString(),
    engine: { version: engine.version, channel: engine.channel },
    files,
    assets,
  };
  const zipFile = path.join(outDir, `${releaseId}.zip`);
  const partial = `${zipFile}.partial`;
  try {
    const zip = new ZipWriter(partial, { date: createdAt });
    zip.addBuffer('release.json', Buffer.from(`${JSON.stringify(manifest, null, 2)}\n`, 'utf8'));
    for (const file of files) zip.addFile(file.path, path.join(staging, ...file.path.split('/')));
    zip.close();
    fs.renameSync(partial, zipFile);
  } catch (error) {
    fs.rmSync(partial, { force: true });
    throw new CliError(t('cannot write the release bundle: {reason}', { reason: error.message }), {
      code: 'bundle_failed',
      cause: error,
    });
  }
  const zipped = await sha256File(zipFile);
  return { releaseId, zip: zipFile, manifest, sha256: zipped.sha256, size: zipped.size };
}
