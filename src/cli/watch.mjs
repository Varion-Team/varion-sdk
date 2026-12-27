import fs from 'node:fs';
import path from 'node:path';
import { toPosix, walkFiles } from '../shared/fs.mjs';

const IGNORED = /(^|\/)(node_modules|\.git|\.varion|dist|\.cache)(\/|$)|~$|\.swp$|\.tmp$/;

// A folder that was deleted and made again, or replaced by another one, keeps its name only. Linux
// also gives the new one the number of the old, and the time of birth tells them apart.
function identity(dir) {
  try {
    const { ino, birthtimeNs } = fs.statSync(dir, { bigint: true });
    return `${ino} ${birthtimeNs}`;
  } catch {
    return null;
  }
}

export function watchProject(root, dirs, onBatch, { debounceMs = 300 } = {}) {
  const pending = new Set();
  let timer = null;
  const queue = (absolute) => {
    const relative = toPosix(path.relative(root, absolute));
    if (!relative || relative.startsWith('..') || IGNORED.test(relative)) return;
    pending.add(relative);
    clearTimeout(timer);
    timer = setTimeout(() => {
      const batch = [...pending];
      pending.clear();
      onBatch(batch);
    }, debounceMs);
  };
  const followed = new Map();
  const polled = new Set();
  const watch = (dir) => {
    try {
      const isFile = fs.statSync(dir).isFile();
      const watcher = fs.watch(dir, { recursive: !isFile }, (_event, file) => {
        queue(isFile || !file ? dir : path.join(dir, file.toString()));
        look(dir);
      });
      return watcher.on('error', () => {});
    } catch {
      // no recursive fs.watch on this system: poll instead
      polled.add(dir);
      return null;
    }
  };
  const follow = (dir) => {
    const id = identity(dir);
    followed.get(dir)?.watcher?.close();
    polled.delete(dir);
    followed.set(dir, { id, watcher: id && watch(dir) });
  };
  // A watcher stays with its folder and says nothing of the one that took its place. On Windows it
  // also reports a deleted folder without end, and no batch would ever be finished.
  const look = (dir) => {
    if (identity(dir) === followed.get(dir).id) return;
    queue(dir);
    follow(dir);
  };
  for (const dir of dirs) follow(dir);

  const snapshot = () => {
    const state = new Map();
    for (const dir of polled) {
      for (const relative of walkFiles(dir, { skip: (name) => IGNORED.test(name) })) {
        const full = path.join(dir, relative);
        try {
          state.set(full, fs.statSync(full).mtimeMs);
        } catch {
          // the file went away while the folder was read
        }
      }
    }
    return state;
  };
  let last = snapshot();
  const looking = setInterval(() => {
    for (const dir of dirs) look(dir);
    let next;
    try {
      next = snapshot();
    } catch {
      // a folder went away while it was read: look again on the next tick
      return;
    }
    for (const [file, mtime] of next) if (last.get(file) !== mtime) queue(file);
    for (const file of last.keys()) if (!next.has(file)) queue(file);
    last = next;
  }, 1000);
  return {
    close() {
      clearTimeout(timer);
      clearInterval(looking);
      for (const { watcher } of followed.values()) watcher?.close();
    },
  };
}
