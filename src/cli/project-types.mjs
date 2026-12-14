import fs from 'node:fs';
import path from 'node:path';
import snapshot from '../../types/engine.json' with { type: 'json' };
import { t } from '../i18n/index.mjs';
import { sha256, writeFileAtomic } from '../shared/fs.mjs';
import { isAlive } from '../shared/process.mjs';
import { SDK_TYPE_FILES } from '../shared/type-files.mjs';
import { CliError } from './output.mjs';

export const DEFAULT_ENGINE = { version: snapshot.engineVersion, channel: snapshot.channel };

function readDeclarations(source, hashes) {
  const files = new Map();
  for (const name of SDK_TYPE_FILES) {
    const file = path.join(source, name);
    if (!fs.statSync(file, { throwIfNoEntry: false })?.isFile()) {
      throw new CliError(t('missing declaration: {file}', { file }), { code: 'types-incomplete' });
    }
    const bytes = fs.readFileSync(file);
    if (!bytes.length || (hashes && sha256(bytes) !== hashes[name])) {
      throw new CliError(t('invalid declaration: {file}', { file }), { code: 'types-invalid' });
    }
    files.set(name, bytes);
  }
  return { source, files };
}

export function bundledDeclarations(sdkDir) {
  return readDeclarations(path.join(sdkDir, 'types'), snapshot.files);
}

// A local build may have the same version as a published one but different APIs.
// Never substitute bundled declarations for a missing local file.
export async function resolveDeclarations({ engine, index, serverIndex, cliDir }) {
  if (engine.path) {
    for (const dir of ['types', 'sdk/types']) {
      const source = path.join(engine.path, dir);
      if (fs.existsSync(source)) return readDeclarations(source);
    }
    return null;
  }
  if (index) return serverIndex.types(index);
  if (engine.channel === DEFAULT_ENGINE.channel && engine.version === DEFAULT_ENGINE.version) {
    return bundledDeclarations(cliDir);
  }
  return null;
}

export function missingDeclarations(engine) {
  return new CliError(
    engine.path
      ? t('local build at {path} needs declarations in types/ or sdk/types/', engine)
      : t('no matching types for engine {version} in {channel}', engine),
    { code: 'types-unavailable' },
  );
}

export function reportTypes(output, { source, written }) {
  const text = written.length
    ? t('updated {count} type files from {source}', { count: written.length, source })
    : t('types are already up to date');
  output.event('types', { source, files: written }, `[${output.prefix}] ${text}`);
}

function lockTypeUpdate(projectDir) {
  const directory = path.join(projectDir, '.varion');
  fs.mkdirSync(directory, { recursive: true });
  const file = path.join(directory, 'types.lock');
  const create = () => fs.writeFileSync(file, String(process.pid), { flag: 'wx' });
  try {
    create();
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    const pid = Number(fs.readFileSync(file, 'utf8'));
    if (pid ? isAlive(pid) : Date.now() - fs.statSync(file).mtimeMs < 60_000) {
      throw new CliError(t('another command is updating the project types; try again'));
    }
    fs.rmSync(file, { force: true });
    create();
  }
  return () => fs.unlinkSync(file);
}

export function writeProjectTypes(projectDir, { source, files: declarations }, config) {
  const files = SDK_TYPE_FILES.map((name) => ({
    file: path.join(projectDir, 'types', name),
    bytes: declarations.get(name),
    relative: `types/${name}`,
  }));
  const written = [];
  const unlock = lockTypeUpdate(projectDir);
  const changed = [];
  try {
    if (config) {
      const file = path.join(projectDir, 'varion.toml');
      if (fs.readFileSync(file, 'utf8') !== config.before) {
        throw new CliError(t('varion.toml changed during the download; try again'));
      }
      if (config.after !== undefined) files.push({ file, bytes: Buffer.from(config.after) });
    }
    for (const { file, bytes, relative } of files) {
      const before = fs.existsSync(file) ? fs.readFileSync(file) : null;
      if (before?.equals(bytes)) continue;
      writeFileAtomic(file, bytes);
      changed.push({ file, before });
      if (relative) written.push(relative);
    }
  } catch (error) {
    for (const { file, before } of changed.reverse()) {
      if (before === null) fs.unlinkSync(file);
      else writeFileAtomic(file, before);
    }
    throw error;
  } finally {
    unlock();
  }
  return { source, written };
}
