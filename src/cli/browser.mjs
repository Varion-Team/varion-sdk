import { spawn } from 'node:child_process';
import { isLoopbackHost } from '../shared/http.mjs';
import { windowsTool } from '../shared/process.mjs';

export function openBrowser(url, platform = process.platform) {
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return false;
  }
  const web =
    parsed.protocol === 'https:' ||
    (parsed.protocol === 'http:' && isLoopbackHost(parsed.hostname));
  if (!web) return false;
  const [command, args] =
    platform === 'win32'
      ? [windowsTool('rundll32.exe'), ['url.dll,FileProtocolHandler', parsed.href]]
      : platform === 'darwin'
        ? ['open', [parsed.href]]
        : ['xdg-open', [parsed.href]];
  try {
    const child = spawn(command, args, { detached: true, stdio: 'ignore', windowsHide: true });
    child.on('error', () => {});
    child.unref();
    return true;
  } catch {
    return false;
  }
}
