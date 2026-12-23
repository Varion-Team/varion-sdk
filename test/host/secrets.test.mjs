import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { after, describe, it } from 'node:test';
import { Cabinet } from '../../src/host/cabinet.mjs';
import { Instance } from '../../src/host/instance.mjs';
import { saveHostToken } from '../../src/host/pairing.mjs';
import { windowsTool } from '../../src/shared/process.mjs';
import { removeDir, tempDir } from './fixtures/fixtures.mjs';
import { hostFolder } from './fixtures/running-host.mjs';

const TOKEN = `varion_srv_${'a'.repeat(64)}`;
const work = tempDir('varion-host-secrets-');
after(() => removeDir(work));
const windows = process.platform === 'win32';

// ProgramData lets every user read what is made in it
function shareWithUsers(dir) {
  if (!windows) return;
  const grant = [dir, '/grant', '*S-1-5-32-545:(OI)(CI)(RX)'];
  assert.equal(spawnSync(windowsTool('icacls.exe'), grant, { windowsHide: true }).status, 0);
}

function readableByOthers(file) {
  if (!windows) return (fs.statSync(file).mode & 0o077) !== 0;
  const saved = path.join(work, 'acl.txt');
  const save = [file, '/save', saved];
  assert.equal(spawnSync(windowsTool('icacls.exe'), save, { windowsHide: true }).status, 0);
  return /;BU\)/.test(fs.readFileSync(saved, 'utf16le'));
}

describe('what only the host may read', { timeout: 60_000 }, () => {
  it('its token, also where the game server takes it from', async () => {
    shareWithUsers(work);
    const open = path.join(work, 'open.txt');
    fs.writeFileSync(open, '');
    assert.equal(readableByOthers(open), true, 'the folder is one others can read');

    const hostToken = path.join(work, 'host-token.json');
    assert.equal(await saveHostToken(hostToken, { cabinet: 'https://c.test', token: TOKEN }), true);
    assert.equal(readableByOthers(hostToken), false);

    const cabinet = new Cabinet({ url: 'https://c.test', token: TOKEN, hostId: 'host-1' });
    const prod = new Instance({ root: work, cabinet }, 'demo-prod', { env: 'prod' });
    const file = path.join(prod.paths.dir, 'data', 'masterlist-token.txt');
    // one an older host left there
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, 'old');
    await prod.writeListingToken();
    assert.equal(fs.readFileSync(file, 'utf8'), TOKEN);
    assert.equal(readableByOthers(file), false);
  });

  it('the key releases are opened with, new or from an older host', async () => {
    const folder = await hostFolder({ ports: 42_120 });
    try {
      shareWithUsers(folder.root);
      const first = folder.create();
      await first.init();
      const { boxFile } = first.layout;
      assert.equal(readableByOthers(boxFile), false);
      const key = JSON.parse(fs.readFileSync(boxFile, 'utf8'));

      fs.rmSync(boxFile);
      fs.writeFileSync(boxFile, JSON.stringify(key));
      const second = folder.create();
      await second.init();
      assert.equal(second.box.publicKey, key.publicKey, 'the machine keeps its key');
      assert.equal(readableByOthers(boxFile), false);
    } finally {
      await folder.close();
    }
  });
});
