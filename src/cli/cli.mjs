import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { t } from '../i18n/index.mjs';
import { VarionError } from '../shared/errors.mjs';
import { commandFlags, HelpRequest } from './args.mjs';
import { commandHelp, generalHelp } from './help.mjs';
import { CliError, createOutput } from './output.mjs';

export const CLI_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

function cliVersion() {
  return JSON.parse(fs.readFileSync(path.join(CLI_DIR, 'package.json'), 'utf8')).version;
}

const COMMANDS = {
  new: () => import('./commands/new.mjs'),
  dev: () => import('./commands/dev.mjs'),
  build: () => import('./commands/build.mjs'),
  check: () => import('./commands/check.mjs'),
  deploy: () => import('./commands/deploy.mjs'),
  engine: () => import('./commands/engine.mjs'),
  db: () => import('./commands/db.mjs'),
  assets: () => import('./commands/assets.mjs'),
  keys: () => import('./commands/keys.mjs'),
  login: () => import('./commands/login.mjs'),
  link: () => import('./commands/link.mjs'),
  logout: () => import('./commands/logout.mjs'),
  whoami: () => import('./commands/whoami.mjs'),
  types: () => import('./commands/types.mjs'),
  upgrade: () => import('./commands/upgrade.mjs'),
  host: () => import('./commands/host.mjs'),
  pack: () => import('./commands/pack.mjs'),
  publish: () => import('./commands/publish.mjs'),
  install: () => import('./commands/install.mjs'),
};

export async function main(
  argv,
  { stdout = process.stdout, stderr = process.stderr, serverIndex } = {},
) {
  const [command, ...rest] = argv;
  const { json } = commandFlags(rest);
  const output = createOutput({ json, stdout, stderr });
  if (!command || command === '--help' || command === '-h' || command === 'help') {
    if (!json) stdout.write(`${generalHelp()}\n`);
    return command ? 0 : 1;
  }
  if (command === '--version' || command === '-v') {
    const version = cliVersion();
    output.event('version', { version }, version);
    return 0;
  }
  const load = Object.hasOwn(COMMANDS, command) ? COMMANDS[command] : null;
  if (!load) {
    output.error(t('"{command}" is not a varion command (see varion --help)', { command }), {
      code: 'usage',
    });
    return 1;
  }
  try {
    const module = await load();
    return await module.run(rest, { output, cliDir: CLI_DIR, serverIndex });
  } catch (error) {
    if (error instanceof HelpRequest) {
      if (!json) stdout.write(`${commandHelp(command, error.spec)}\n`);
      return 0;
    }
    if (error instanceof VarionError) {
      if (json) {
        output.event('fatal', {
          text: error.message,
          code: error.code,
          ...(error.status !== undefined && { status: error.status }),
          ...(error instanceof CliError && error.data),
        });
      } else {
        output.child(command).error(error.message);
      }
      return error instanceof CliError ? error.exitCode : 1;
    }
    if (json) output.event('fatal', { text: error?.stack || String(error) });
    else stderr.write(`[${command}] ${t('internal error in varion')}:\n${error?.stack || error}\n`);
    return 70;
  }
}
