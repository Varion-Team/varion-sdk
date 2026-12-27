import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { t } from '../i18n/index.mjs';
import { ensureDir, readText, sha256, toPosix } from '../shared/fs.mjs';
import { findTsc } from './tools.mjs';
import { runProgramAsync } from './proc.mjs';

export function findTsconfig(root, fromDir) {
  let dir = path.resolve(fromDir);
  for (;;) {
    const candidate = path.join(dir, 'tsconfig.json');
    if (fs.existsSync(candidate)) return candidate;
    if (dir === path.resolve(root)) return null;
    const parent = path.dirname(dir);
    if (parent === dir) return null;
    dir = parent;
  }
}

// file(line,col): error TS1234: text, continued on indented lines
export function parseTscOutput(text, root) {
  const errors = [];
  for (const line of String(text).split(/\r?\n/)) {
    const match = /^(.+?)\((\d+),(\d+)\): (error|warning) (TS\d+): (.*)$/.exec(line);
    const global = /^error (TS\d+): (.*)$/.exec(line);
    if (match) {
      const file = path.isAbsolute(match[1]) ? match[1] : path.resolve(root, match[1]);
      errors.push({
        file: toPosix(path.relative(root, file)),
        line: Number(match[2]),
        column: Number(match[3]),
        code: match[5],
        text: match[6],
      });
    } else if (/^\s+\S/.test(line) && errors.length) {
      errors[errors.length - 1].text += ` ${line.trim()}`;
    } else if (global) {
      errors.push({ file: null, line: 0, column: 0, code: global[1], text: global[2] });
    }
  }
  return errors;
}

// The text of a tsconfig and of every config it extends.
function configText(file, seen = new Set()) {
  if (seen.has(file)) return '';
  seen.add(file);
  const text = readText(file);
  const extended = [...text.matchAll(/"extends"\s*:\s*(\[[^\]]*\]|"[^"]*")/g)]
    .flatMap(([, value]) => [...value.matchAll(/"([^"]+)"/g)])
    .map(([, name]) => extendedConfig(file, name));
  return [text, ...extended.map((next) => (next ? configText(next, seen) : ''))].join('\0');
}

// A path from the config that names it, or a package. One that is not there is tsc's to report.
function extendedConfig(file, name) {
  const { resolve } = createRequire(file);
  for (const id of [`${name}/tsconfig.json`, name]) {
    try {
      return resolve(id);
    } catch {
      // the other form of the name
    }
  }
  return null;
}

// tsc trusts its saved result even after some edits of the tsconfig (moduleDetection is one of
// them), so the result is kept under the config it was made with.
function savedResult(cacheDir, name, tsconfig) {
  const config = sha256(configText(tsconfig)).slice(0, 12);
  const file = path.join(ensureDir(cacheDir), `${name}-${config}.tsbuildinfo`);
  if (!fs.existsSync(file)) {
    for (const old of fs.readdirSync(cacheDir)) {
      if (old.startsWith(name)) fs.rmSync(path.join(cacheDir, old), { force: true });
    }
  }
  return file;
}

// On Linux node sometimes never exits after tsc has done its work. The limit is only for that:
// a check that is merely slow must not reach it.
const TSC_TIMEOUT_MS = 5 * 60_000;

export async function typecheck(project, sides, { cacheDir, timeoutMs = TSC_TIMEOUT_MS } = {}) {
  const tsc = findTsc(project.root);
  if (!tsc) {
    return { ok: true, skipped: t('typescript is not installed in the project'), results: [] };
  }
  const major = Number(String(tsc.version).split('.')[0]);
  const results = await Promise.all(
    sides.map(async ({ name, tsconfig }) => {
      const started = Date.now();
      const args = [tsc.script, '-p', tsconfig, '--noEmit', '--pretty', 'false'];
      if (cacheDir && major < 7) {
        args.push('--incremental', '--tsBuildInfoFile', savedResult(cacheDir, name, tsconfig));
      }
      const run = () => runProgramAsync(tsc.node, args, { cwd: project.root, timeout: timeoutMs });
      let result = await run();
      if (result.timedOut) result = await run();
      const errors = parseTscOutput(`${result.stdout}\n${result.stderr}`, project.root);
      const failure = (text) => errors.push({ file: null, line: 0, column: 0, code: 'tsc', text });
      if (result.timedOut) {
        const seconds = Math.round(timeoutMs / 1000);
        failure(
          t('tsc did not finish in {seconds} s, twice in a row: run the command again', {
            seconds,
          }),
        );
      } else if (result.code !== 0 && !errors.length) {
        const said = (result.stderr || result.stdout).trim().slice(0, 2000);
        failure(said || t('tsc exited with code {code}', { code: result.code }));
      }
      return { name, ok: result.code === 0, ms: Date.now() - started, errors };
    }),
  );
  return { ok: results.every((result) => result.ok), results, tscVersion: tsc.version };
}
