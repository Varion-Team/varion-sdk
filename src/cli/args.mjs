import { t } from '../i18n/index.mjs';
import { CliError } from './output.mjs';

export function usageError(message) {
  return new CliError(message, { code: 'usage' });
}

// Decide where to print even a command's first parse error. Values after -- are data.
export function commandFlags(argv) {
  let json = false;
  let help = false;
  for (const arg of argv) {
    if (arg === '--') break;
    if (arg === '--json' || arg === '--json=true') json = true;
    if (arg === '--json=false') json = false;
    if (arg === '-h' || arg === '--help') help = true;
  }
  return { json, help };
}

// Thrown in place of parsed arguments when help is asked for: every command parses its
// arguments before anything else, and what it takes is known only there.
export class HelpRequest extends Error {
  constructor(spec) {
    super('help');
    this.spec = spec;
  }
}

export function parseArgs(argv, spec = {}) {
  if (commandFlags(argv).help) throw new HelpRequest(spec);
  const options = {};
  const positionals = [];
  const known = spec.options || {};
  const aliases = spec.aliases || {};
  const command = spec.command ? `varion ${spec.command}` : 'varion';
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--') {
      positionals.push(...argv.slice(i + 1));
      break;
    }
    let name;
    let inline;
    if (arg.startsWith('--')) {
      const eq = arg.indexOf('=');
      name = eq >= 0 ? arg.slice(2, eq) : arg.slice(2);
      inline = eq >= 0 ? arg.slice(eq + 1) : undefined;
    } else if (/^-[A-Za-z]$/.test(arg)) {
      name = aliases[arg.slice(1)];
      if (!name)
        throw usageError(t('{command}: unknown option {option}', { command, option: arg }));
    } else {
      positionals.push(arg);
      continue;
    }
    const option = `--${name}`;
    const type = Object.hasOwn(known, name) ? known[name] : null;
    if (!type) {
      const list = Object.keys(known)
        .map((key) => `--${key}`)
        .join(', ');
      throw usageError(
        list
          ? t('{command}: unknown option {option} (known: {list})', { command, option, list })
          : t('{command}: unknown option {option}', { command, option }),
      );
    }
    const key = camel(name);
    if (type === 'boolean') {
      if (inline !== undefined && inline !== 'true' && inline !== 'false') {
        throw usageError(t('{command}: {option} expects true or false', { command, option }));
      }
      options[key] = inline === undefined ? true : inline === 'true';
      continue;
    }
    let value = inline;
    if (value === undefined) {
      value = argv[i + 1];
      if (value === undefined || (value.startsWith('--') && value.length > 2)) {
        throw usageError(t('{command}: {option} needs a value', { command, option }));
      }
      i++;
    }
    if (type === 'number') {
      const number = Number(value);
      if (!Number.isFinite(number)) {
        throw usageError(
          t('{command}: {option} needs a number, not "{value}"', { command, option, value }),
        );
      }
      options[key] = number;
    } else {
      options[key] = value;
    }
  }
  if (spec.maxPositionals !== undefined && positionals.length > spec.maxPositionals) {
    throw usageError(
      t('{command}: unexpected arguments: {args}', {
        command,
        args: positionals.slice(spec.maxPositionals).join(' '),
      }),
    );
  }
  if (spec.subcommands && positionals.length && !spec.subcommands.includes(positionals[0])) {
    throw usageError(
      t('{command}: unknown subcommand "{name}" (there are {list})', {
        command,
        name: positionals[0],
        list: spec.subcommands.join(', '),
      }),
    );
  }
  return { options, positionals };
}

function camel(name) {
  return name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
}
