import fs from 'node:fs';
import path from 'node:path';
import { t } from '../../i18n/index.mjs';
import { parseArgs } from '../args.mjs';
import { findAssets } from '../assets.mjs';
import { CliError } from '../output.mjs';
import { findTsconfig, typecheck } from '../typecheck.mjs';
import { esbuildErrors, formatErrors } from '../build.mjs';
import { buildCSharp, isCSharp } from '../csharp.mjs';
import { openProject } from '../prepare.mjs';
import { unconnectedFiles, warnAll } from '../unused-sources.mjs';

export async function run(argv, { output: root }) {
  const { options } = parseArgs(argv, {
    command: 'check',
    maxPositionals: 0,
    options: { json: 'boolean', cwd: 'string' },
    aliases: { C: 'cwd' },
  });
  const output = root.child('check');
  const project = openProject(options, output);
  const { build } = project.config;
  if (build.kind !== 'standard') {
    throw new CliError(
      t(
        'varion check is for the standard build ([build] server/client/ui); this project has its own [build.steps]',
      ),
    );
  }
  const sides = [];
  const scripts = [];
  const entries = {};
  for (const part of ['server', 'client', 'ui']) {
    if (!build[part]) continue;
    const entry = path.resolve(project.root, build[part]);
    if (part === 'server' && (!fs.existsSync(entry) || !fs.statSync(entry).isFile())) {
      throw new CliError(t('server entry is not a file: {file}', { file: build[part] }));
    }
    if (!fs.existsSync(entry) && !isCSharp(entry)) continue;
    entries[part] = entry;
    if (isCSharp(entry)) {
      scripts.push({ part, entry });
      continue;
    }
    const tsconfig = findTsconfig(project.root, part === 'ui' ? entry : path.dirname(entry));
    if (tsconfig) sides.push({ name: part, tsconfig });
  }
  if (!sides.length && !scripts.length) {
    throw new CliError(t('nothing to check: no part of the mode has a tsconfig.json'));
  }
  const result = sides.length
    ? await typecheck(project, sides, { cacheDir: project.paths.tsc })
    : { ok: true, results: [] };
  if (result.skipped) {
    throw new CliError(
      t('cannot check types: {reason} (run npm install)', { reason: result.skipped }),
    );
  }
  for (const { part, entry } of scripts) {
    const started = Date.now();
    const errors = [];
    try {
      await buildCSharp({
        root: project.root,
        part,
        entry,
        entries,
        external: build.external,
      });
    } catch (error) {
      errors.push(
        ...esbuildErrors(error, project.root).map((item) => ({
          ...item,
          file: item.file ?? build[part],
        })),
      );
      result.ok = false;
    }
    result.results.push({ name: part, ok: errors.length === 0, ms: Date.now() - started, errors });
  }
  for (const side of result.results) {
    const seconds = (side.ms / 1000).toFixed(1);
    output.event(
      'typecheck',
      { part: side.name, ok: side.ok, ms: side.ms, errors: side.errors },
      side.ok
        ? `[check] ${t('{part}: no errors ({seconds} s)', { part: side.name, seconds })}`
        : formatErrors(t('type check of {part}', { part: side.name }), side.errors, output),
    );
  }
  warnAll(output, await unconnectedFiles(project, entries));
  await findAssets(project, output);
  return result.ok ? 0 : 1;
}
