import { execFile, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

// by full path: Git for Windows puts its own whoami and friends first in PATH
export function windowsTool(name, env = process.env) {
  return path.join(env.SystemRoot || env.windir || 'C:\\Windows', 'System32', name);
}

// The state of a Linux process and the pid of its parent.
function linuxStat(pid) {
  const stat = fs.readFileSync(`/proc/${pid}/stat`, 'utf8');
  const [state, parent] = stat.slice(stat.lastIndexOf(')') + 2).split(' ');
  return { state, parent: Number(parent) };
}

export function isAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    // one that has ended keeps its pid until its parent, which may itself be asleep, takes note
    return process.platform !== 'linux' || linuxStat(pid).state !== 'Z';
  } catch (error) {
    return error.code === 'EPERM';
  }
}

// Asks a VARION server to stop as Ctrl+C does, so that its resources save what they hold. Windows
// has no signal for that: since 1.0.124 the server takes a taskkill without /F as one, an older one
// refuses it. False: the server was not asked.
export function askServerToStop(pid, platform = process.platform) {
  if (platform === 'win32') {
    const asked = spawnSync(windowsTool('taskkill.exe'), ['/PID', String(pid)], {
      stdio: 'ignore',
      windowsHide: true,
    });
    return asked.status === 0;
  }
  try {
    process.kill(pid, 'SIGTERM');
    // one that Ctrl+Z has put to sleep takes the signal once it goes on
    process.kill(pid, 'SIGCONT');
    return true;
  } catch {
    return false;
  }
}

export function killTree(pid) {
  if (!isAlive(pid)) return;
  if (process.platform === 'win32') {
    spawnSync('taskkill', ['/PID', String(pid), '/T', '/F'], {
      stdio: 'ignore',
      windowsHide: true,
    });
    return;
  }
  try {
    process.kill(-pid, 'SIGKILL');
  } catch {
    try {
      process.kill(pid, 'SIGKILL');
    } catch {
      // already gone
    }
  }
}

function powershell(command, timeoutMs = 20_000) {
  // else a path with Russian letters comes in the code page of the console
  const utf8 = '[Console]::OutputEncoding = [Text.Encoding]::UTF8';
  return new Promise((resolve) => {
    execFile(
      'powershell.exe',
      ['-NoProfile', '-NonInteractive', '-Command', `${utf8}; ${command}`],
      { timeout: timeoutMs, windowsHide: true, maxBuffer: 1 << 20 },
      (error, stdout) => resolve(error ? null : String(stdout)),
    );
  });
}

export async function commandLineOf(pid) {
  if (!isAlive(pid)) return null;
  if (process.platform === 'win32') {
    const out = await powershell(
      `(Get-CimInstance Win32_Process -Filter "ProcessId=${Number(pid)}").CommandLine`,
    );
    return out?.trim() || null;
  }
  try {
    return fs.readFileSync(`/proc/${pid}/cmdline`, 'utf8').split('\0').join(' ').trim() || null;
  } catch {
    return null;
  }
}

export async function childPids(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return [];
  if (process.platform === 'win32') {
    const out = await powershell(
      `Get-CimInstance Win32_Process -Filter "ParentProcessId=${pid}" | ForEach-Object { $_.ProcessId }`,
    );
    return (out || '')
      .split(/\s+/)
      .filter((item) => /^\d+$/.test(item))
      .map(Number);
  }
  if (process.platform === 'linux') {
    const children = [];
    for (const name of fs.readdirSync('/proc').filter((entry) => /^\d+$/.test(entry))) {
      try {
        if (linuxStat(name).parent === pid) children.push(Number(name));
      } catch {
        // the process ended while /proc was read
      }
    }
    return children;
  }
  return [];
}
