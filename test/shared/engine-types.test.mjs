import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import {
  sha256,
  syncEngineTypes,
  TYPE_FILES,
  verifySnapshot,
  verifyPublished,
} from '../../tools/sync-engine-types.mjs';

test('published declarations match their recorded engine hashes', () => {
  const types = new URL('../../types/', import.meta.url);
  const manifest = JSON.parse(fs.readFileSync(new URL('engine.json', types), 'utf8'));
  assert.equal(manifest.schemaVersion, 1);
  assert.deepEqual(Object.keys(manifest.files), TYPE_FILES);
  for (const name of TYPE_FILES) {
    assert.equal(sha256(fs.readFileSync(new URL(name, types))), manifest.files[name], name);
  }
});

test('engine type sync detects drift and refuses an incomplete source before writing', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'varion-type-sync-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const engineRoot = path.join(root, 'engine');
  const sdkRoot = path.join(root, 'sdk');
  fs.mkdirSync(path.join(engineRoot, 'sdk', 'types'), { recursive: true });
  fs.writeFileSync(
    path.join(engineRoot, 'version.json'),
    JSON.stringify({
      version: '1.0.76',
      protocol: 25,
      gtaBuild: 3889,
    }),
  );
  for (const name of TYPE_FILES)
    fs.writeFileSync(path.join(engineRoot, 'sdk', 'types', name), 'original');
  syncEngineTypes({ engineRoot, sdkRoot });
  syncEngineTypes({ engineRoot, sdkRoot, check: true });
  fs.writeFileSync(path.join(engineRoot, 'sdk', 'types', TYPE_FILES[0]), 'changed');
  assert.throws(
    () => syncEngineTypes({ engineRoot, sdkRoot, check: true }),
    /differ from the engine/,
  );
  fs.unlinkSync(path.join(engineRoot, 'sdk', 'types', TYPE_FILES[2]));
  assert.throws(() => syncEngineTypes({ engineRoot, sdkRoot }), /ENOENT/);
  assert.equal(fs.readFileSync(path.join(sdkRoot, 'types', TYPE_FILES[0]), 'utf8'), 'original');
});

test('SDK validation separates local declarations from the signed version in the release channel', async () => {
  const snapshot = verifySnapshot(fileURLToPath(new URL('../../', import.meta.url)));
  const published = {
    protocol: snapshot.protocol,
    files: Object.fromEntries(
      TYPE_FILES.map((name) => [`types/${name}`, { sha256: snapshot.files[name] }]),
    ),
  };
  const client = {
    async index(channel, version) {
      assert.equal(channel, snapshot.channel);
      assert.equal(version, snapshot.engineVersion);
      return published;
    },
  };
  await verifyPublished(snapshot, client);
  await assert.rejects(verifyPublished(snapshot, { index: async () => null }), /No matching/);
  await assert.rejects(
    verifyPublished({ ...snapshot, protocol: snapshot.protocol + 1 }, client),
    /protocol/,
  );
  delete published.files[`types/${TYPE_FILES[0]}`];
  await assert.rejects(verifyPublished(snapshot, client), /varion-server\.d\.ts/);
});
