import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../../i18n/index.mjs';
import { writeFileAtomic } from '../../shared/fs.mjs';
import { serverIndexClient } from '../../shared/server-index.mjs';
import { parseArgs } from '../args.mjs';
import { CliError } from '../output.mjs';
import { openProject } from '../prepare.mjs';
import {
  DEFAULT_ENGINE,
  missingDeclarations,
  resolveDeclarations,
  reportTypes,
  writeProjectTypes,
} from '../project-types.mjs';
import { newerThan, projectSdkSpec } from '../sdk-dependency.mjs';
import { projectPackageManager, runPackageManager } from '../tools.mjs';
import { run as check } from './check.mjs';
import { onlyCSharp } from './types.mjs';

export { newerThan };

// varion.toml with another version in [engine]; the rest of the file stays as it was. Null when
// the table has no version to change (an engine by path, or no table).
export function withEngineVersion(text, version) {
  const eol = /\r\n/.test(text) ? '\r\n' : '\n';
  const lines = String(text).split(/\r?\n/);
  const start = lines.findIndex((line) => /^\s*\[engine\]\s*(#.*)?$/.test(line));
  if (start < 0) return null;
  for (let i = start + 1; i < lines.length && !/^\s*\[/.test(lines[i]); i++) {
    const found = /^(\s*version\s*=\s*)(["'])[^"']*\2(.*)$/.exec(lines[i]);
    if (!found) continue;
    lines[i] = `${found[1]}"${version}"${found[3]}`;
    return lines.join(eol);
  }
  return null;
}

// The arguments that make a package manager add a development dependency.
export function addDevDependency(pm, spec) {
  return pm === 'npm' ? ['install', '--save-dev', spec] : ['add', '-D', spec];
}

// npm 12 takes nothing from Git without a permission, and a project made by an older SDK does not
// give it. The "root" in .npmrc of the others is not enough here: while the lock file names another
// version, npm does not see that the project itself asks for the new one.
export async function addSdk(pm, spec, run) {
  const args = addDevDependency(pm, spec);
  const result = await run(args);
  return pm === 'npm' && result.code !== 0 && result.output.includes('EALLOWGIT')
    ? run([...args, '--allow-git=all'])
    : result;
}

// Reload the CLI in a new process even when npm replaced the files in place.
async function updateSdk(root, argv, output) {
  const spec = projectSdkSpec(root);
  if (!spec) return null;
  output.info(t('updating the SDK of the project'));
  const pm = projectPackageManager(root);
  const installed = await addSdk(pm, spec, (args) =>
    runPackageManager(pm, args, { cwd: root, stdio: 'pipe' }),
  );
  if (installed.code !== 0 && installed.output.includes('ERR_PNPM_IGNORED_BUILDS')) {
    // the packages are installed by then: only their install scripts were not run
    output.warn(
      t(
        'pnpm did not run the install scripts of some packages and will report it as an error until you choose with: pnpm approve-builds',
      ),
    );
  } else if (installed.code !== 0) {
    throw new CliError(
      t('{pm} could not update the SDK: {reason}', {
        pm,
        reason: installed.output.trim().split(/\r?\n/).slice(-3).join(' '),
      }),
      { code: 'sdk_update_failed' },
    );
  }
  const fresh = path.join(root, 'node_modules', '@varion', 'sdk', 'bin', 'varion.mjs');
  if (!fs.existsSync(fresh)) return null;
  const rest = argv.filter((arg) => !/^--no-install(?:=|$)/.test(arg));
  const result = spawnSync(process.execPath, [fresh, 'upgrade', '--no-install', ...rest], {
    cwd: process.cwd(),
    stdio: 'inherit',
    windowsHide: true,
  });
  return result.status ?? 1;
}

function writeConfig(root, before, after) {
  const file = path.join(root, 'varion.toml');
  if (fs.readFileSync(file, 'utf8') !== before) {
    throw new CliError(t('varion.toml changed during the download; try again'));
  }
  writeFileAtomic(file, after);
}

// What was done to the typings: null when there are none for the engine, and nothing to report
// ("written" left out) for a mode that has no use for them.
async function refreshEngine(project, cliDir, output, serverIndex, before) {
  const { engine } = project.config;
  const typed = !onlyCSharp(project);
  if (engine.path) {
    output.info(t('the engine is your own build ([engine] path): its version is left alone'));
    if (!typed) return {};
    const types = await resolveDeclarations({ engine });
    return types && writeProjectTypes(project.root, types, { before });
  }
  const latest = await serverIndex.index(engine.channel);
  const candidate =
    latest?.version ??
    (engine.channel === DEFAULT_ENGINE.channel ? DEFAULT_ENGINE.version : engine.version);
  const newest = newerThan(candidate, engine.version) ? candidate : engine.version;
  let types;
  if (typed) {
    const index =
      latest?.version === newest ? latest : await serverIndex.index(engine.channel, newest);
    const target = { ...engine, version: newest };
    types = await resolveDeclarations({ engine: target, index, serverIndex, cliDir });
    if (!types) return null;
  }
  const moving = newest !== engine.version;
  let text;
  if (moving) {
    text = withEngineVersion(before, newest);
    if (!text) {
      throw new CliError(t('varion.toml has no version in [engine] to change'), {
        code: 'no_engine_version',
      });
    }
  }
  let result = {};
  if (typed) result = writeProjectTypes(project.root, types, { before, after: text });
  else if (moving) writeConfig(project.root, before, text);
  output.event(
    'engine-version',
    { from: engine.version, to: newest },
    moving
      ? `[upgrade] ${t('engine {from} -> {to} in varion.toml', { from: engine.version, to: newest })}`
      : `[upgrade] ${t('engine {version}: already the newest this SDK knows', { version: newest })}`,
  );
  return result;
}

// `varion upgrade`: the newest SDK, the engine it is made for, fresh typings, and a type check
// that shows what in the mode no longer fits.
export async function run(argv, context) {
  const { output: root, cliDir, serverIndex = serverIndexClient() } = context;
  const { options } = parseArgs(argv, {
    command: 'upgrade',
    maxPositionals: 0,
    options: { 'no-install': 'boolean', 'no-check': 'boolean', json: 'boolean', cwd: 'string' },
    aliases: { C: 'cwd' },
  });
  const output = root.child('upgrade');
  const project = openProject(options, output);
  const before = fs.readFileSync(path.join(project.root, 'varion.toml'), 'utf8');

  if (!options.noInstall) {
    const handedOver = await updateSdk(project.root, argv, output);
    if (handedOver !== null) return handedOver;
  }
  const result = await refreshEngine(project, cliDir, output, serverIndex, before);
  if (!result) {
    const error = missingDeclarations(project.config.engine);
    if (!project.config.engine.path || !options.noCheck) throw error;
    output.warn(error.message, { code: error.code });
    return 0;
  }
  if (result.written) reportTypes(output, result);
  if (options.noCheck || project.config.build.kind !== 'standard') return 0;
  const passing = options.cwd ? ['--cwd', options.cwd] : [];
  const code = await check(options.json ? [...passing, '--json'] : passing, context);
  output.event(
    'upgrade',
    { ok: code === 0 },
    code === 0
      ? output.paint('green', `[upgrade] ${t('done: the mode fits the new version')}`)
      : `[upgrade] ${t('the lines above no longer fit the new version: fix them and run varion check')}`,
  );
  return code;
}
