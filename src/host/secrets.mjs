import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../i18n/index.mjs';
import { ensureDir, randomTag, renameWithRetry } from '../shared/fs.mjs';
import { windowsTool } from '../shared/process.mjs';

const SYSTEM_SID = 'S-1-5-18';
const ADMINISTRATORS_SID = 'S-1-5-32-544';

function accountSid() {
  const user = spawnSync(windowsTool('whoami.exe'), ['/user', '/fo', 'csv', '/nh'], {
    encoding: 'utf8',
    windowsHide: true,
    timeout: 20_000,
  });
  return /"(S-1-[0-9-]+)"\s*$/m.exec(user.stdout || '')?.[1];
}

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
  const sid = accountSid();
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

// .NET itself: the module of Get-Acl does not load in a shell started from PowerShell 7
const PRINT_OWNERS = `$ErrorActionPreference = 'Stop'
$env:VARION_FILE, $env:VARION_FOLDER | ForEach-Object {
  [IO.Directory]::GetAccessControl($_, 'Owner').GetOwner([Security.Principal.SecurityIdentifier]).Value
}`;

// Whether a file the host obeys comes from whoever runs the host: its account, SYSTEM, an
// administrator or the owner of the host folder. In ProgramData every user may create files;
// elsewhere the rights of the folder already decide who writes there.
export function hasTrustedOwner(file, hostFolder, platform = process.platform) {
  if (platform !== 'win32') return true;
  // it would be the owner of the file that the link leads to
  if (fs.lstatSync(file).isSymbolicLink()) return false;
  const result = spawnSync(
    windowsTool('WindowsPowerShell\\v1.0\\powershell.exe'),
    ['-NoProfile', '-NonInteractive', '-Command', PRINT_OWNERS],
    {
      env: { ...process.env, VARION_FILE: file, VARION_FOLDER: hostFolder },
      encoding: 'utf8',
      windowsHide: true,
      timeout: 20_000,
    },
  );
  if (result.status !== 0) throw new Error(t('its owner is not known'));
  const [owner, folderOwner] = result.stdout.trim().split(/\s+/);
  return [SYSTEM_SID, ADMINISTRATORS_SID, folderOwner, accountSid()].includes(owner);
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
