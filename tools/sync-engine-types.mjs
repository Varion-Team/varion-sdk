import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { sha256, writeFileAtomic } from '../src/shared/fs.mjs';
import { serverIndexClient } from '../src/shared/server-index.mjs';
import { SDK_TYPE_FILES as TYPE_FILES } from '../src/shared/type-files.mjs';
import { syncCSharpApi } from './generate-csharp-api.mjs';

export { TYPE_FILES, sha256 };

// Read every source before changing the SDK. An incomplete engine checkout must
// not replace only part of its declarations.
export function syncEngineTypes({ engineRoot, sdkRoot, check = false }) {
  const version = JSON.parse(fs.readFileSync(path.join(engineRoot, 'version.json'), 'utf8'));
  if (
    !version.version ||
    typeof version.version !== 'string' ||
    (version.channel !== undefined && !/^[a-z0-9-]+$/.test(version.channel)) ||
    !Number.isSafeInteger(version.protocol) ||
    !Number.isSafeInteger(version.gtaBuild)
  )
    throw new Error('Invalid engine version.json');
  const sources = TYPE_FILES.map((name) => {
    const bytes = fs.readFileSync(path.join(engineRoot, 'sdk', 'types', name));
    if (!bytes.length) throw new Error(`Empty engine declaration: ${name}`);
    return { name, bytes };
  });
  const manifest = {
    schemaVersion: 1,
    engineVersion: version.version,
    channel: version.channel ?? 'rc',
    protocol: version.protocol,
    gtaBuild: version.gtaBuild,
    files: Object.fromEntries(sources.map(({ name, bytes }) => [name, sha256(bytes)])),
  };
  const entries = [
    ...sources,
    {
      name: 'engine.json',
      bytes: Buffer.from(`${JSON.stringify(manifest, null, 2)}\n`),
    },
  ];
  if (check) {
    const stale = entries
      .filter(({ name, bytes }) => {
        const target = path.join(sdkRoot, 'types', name);
        return !fs.existsSync(target) || !fs.readFileSync(target).equals(bytes);
      })
      .map(({ name }) => name);
    if (stale.length) throw new Error(`SDK types differ from the engine: ${stale.join(', ')}`);
  } else {
    fs.mkdirSync(path.join(sdkRoot, 'types'), { recursive: true });
    for (const { name, bytes } of entries) {
      const file = path.join(sdkRoot, 'types', name);
      if (!fs.existsSync(file) || !bytes.equals(fs.readFileSync(file)))
        writeFileAtomic(file, bytes);
    }
  }
  return manifest;
}

export function verifySnapshot(sdkRoot) {
  const dir = path.join(sdkRoot, 'types');
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'engine.json'), 'utf8'));
  if (
    manifest.schemaVersion !== 1 ||
    !manifest.engineVersion ||
    !manifest.channel ||
    !Number.isSafeInteger(manifest.protocol) ||
    !Number.isSafeInteger(manifest.gtaBuild)
  )
    throw new Error('Invalid types/engine.json');
  for (const name of TYPE_FILES) {
    const bytes = fs.readFileSync(path.join(dir, name));
    if (!bytes.length || sha256(bytes) !== manifest.files?.[name]) {
      throw new Error(`SDK declaration does not match types/engine.json: ${name}`);
    }
  }
  return manifest;
}

// The public SDK checkout has no private engine sources. A release must also
// match the signed, version-specific index, never just the current channel head.
export async function verifyPublished(manifest, client = serverIndexClient()) {
  const { channel, engineVersion, protocol } = manifest;
  const index = await client.index(channel, engineVersion);
  if (!index || index.protocol !== protocol) {
    throw new Error(
      `No matching signed server index for ${channel}/${engineVersion}, protocol ${protocol}`,
    );
  }
  const stale = TYPE_FILES.filter(
    (name) => index.files?.[`types/${name}`]?.sha256 !== manifest.files[name],
  );
  if (stale.length) {
    throw new Error(`SDK types differ from ${channel}/${engineVersion}: ${stale.join(', ')}`);
  }
}

async function main() {
  const {
    values: { engine, check, published },
  } = parseArgs({
    options: {
      engine: { type: 'string' },
      check: { type: 'boolean' },
      published: { type: 'boolean' },
    },
  });
  if (published && !check) throw new Error('--published requires --check');
  const sdkRoot = fileURLToPath(new URL('../', import.meta.url));
  const engineRoot = engine ? path.resolve(engine) : path.resolve(sdkRoot, '../varion-engine');
  const hasEngine = engine !== undefined || fs.existsSync(engineRoot);
  if (!check && !hasEngine) throw new Error('Pass --engine <engine-root> to sync SDK declarations');
  if (hasEngine) syncEngineTypes({ engineRoot, sdkRoot, check });
  const manifest = verifySnapshot(sdkRoot);
  syncCSharpApi(sdkRoot, check);
  if (published) await verifyPublished(manifest);
  const target = [hasEngine ? 'engine sources' : 'bundled snapshot', published && 'signed index']
    .filter(Boolean)
    .join(' + ');
  console.log(
    `SDK types (${target}): ${manifest.engineVersion}, protocol ${manifest.protocol}, GTA ${manifest.gtaBuild}: OK`,
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
  });
}
