import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { ensureDir, randomTag, renameWithRetry } from '../shared/fs.mjs';
import { windowsTool } from '../shared/process.mjs';

const SYSTEM_SID = 'S-1-5-18';
const ADMINISTRATORS_SID = 'S-1-5-32-544';

// ProgramData is readable by every user: a secret stays with its owner, SYSTEM and Administrators
export function restrictToOwner(file, platform = process.platform) {
  if (platform !== 'win32') {
    try {
      fs.chmodSync(file, 0o600);
      return true;
    } catch {
      return false;
    }
  }
  const user = spawnSync(windowsTool('whoami.exe'), ['/user', '/fo', 'csv', '/nh'], {
    encoding: 'utf8',
    windowsHide: true,
    timeout: 20_000,
  });
  const sid = /"(S-1-[0-9-]+)"\s*$/m.exec(user.stdout || '')?.[1];
  if (!sid) return false;
  const grants = [...new Set([sid, SYSTEM_SID, ADMINISTRATORS_SID])].map((id) => `*${id}:F`);
  const result = spawnSync(
    windowsTool('icacls.exe'),
    [file, '/inheritance:r', '/grant:r', ...grants],
    {
      windowsHide: true,
      stdio: 'ignore',
      timeout: 20_000,
    },
  );
  return result.status === 0;
}

// Resolves false when the file is written but others on this machine may still read it.
export async function writeSecret(file, data) {
  ensureDir(path.dirname(file));
  const temp = `${file}.${process.pid}.${randomTag()}.tmp`;
  try {
    fs.writeFileSync(temp, '', { mode: 0o600 });
    const restricted = restrictToOwner(temp);
    fs.writeFileSync(temp, data);
    await renameWithRetry(temp, file);
    return restricted;
  } catch (error) {
    fs.rmSync(temp, { force: true });
    throw error;
  }
}
