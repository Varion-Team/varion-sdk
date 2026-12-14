import fs from 'node:fs';
import path from 'node:path';
import { t } from '../../i18n/index.mjs';
import { publishVersion } from '../../market/client.mjs';
import { packResource, readPacked } from '../../market/pack.mjs';
import { formatBytes } from '../../shared/format.mjs';
import { cabinetOption, requireLogin, signInError } from '../account.mjs';
import { parseArgs, usageError } from '../args.mjs';
import { reportPacked, resourceDir } from '../market.mjs';

export async function run(argv, { output: root }) {
  const { options, positionals } = parseArgs(argv, {
    command: 'publish',
    maxPositionals: 1,
    options: {
      version: 'string',
      beta: 'boolean',
      notes: 'string',
      file: 'string',
      cabinet: 'string',
      cwd: 'string',
      json: 'boolean',
    },
    aliases: { C: 'cwd' },
  });
  if (options.file !== undefined) {
    if (!options.file.trim()) {
      throw usageError(
        t('{command}: {option} needs a value', { command: 'varion publish', option: '--file' }),
      );
    }
    if (positionals.length) {
      throw usageError(t('varion publish: choose a resource folder or --file'));
    }
  }
  const output = root.child('publish');
  const cabinet = cabinetOption(options);
  const login = await requireLogin(cabinet, { interactiveOutput: root });

  let name;
  let version;
  let bundle;
  if (options.file) {
    // a file made earlier by varion pack goes up as it is
    const file = path.resolve(options.cwd || process.cwd(), options.file);
    bundle = fs.readFileSync(file);
    ({ name, version } = readPacked(bundle));
    if (options.version) version = options.version;
  } else {
    const packed = packResource(resourceDir(positionals, options), {
      version: options.version,
    });
    ({ name, version, bundle } = packed);
    output.event(
      'packed',
      { name, version, bytes: bundle.length, files: packed.files, skipped: packed.skipped },
      `[publish] ${t('{name} {version} packed ({size})', { name, version, size: formatBytes(bundle.length) })}`,
    );
    if (!output.json) reportPacked(output, packed);
  }

  let published;
  try {
    published = await publishVersion({
      cabinetUrl: cabinet,
      token: login.token,
      name,
      version,
      bundle,
      beta: options.beta === true,
      notes: options.notes || '',
    });
  } catch (error) {
    throw signInError(error, cabinet);
  }
  output.event(
    'published',
    { cabinet, name, version, channel: options.beta ? 'beta' : 'stable', id: published.id || '' },
    `[publish] ${
      options.beta
        ? t(
            '{name} {version} is published as a beta: servers of buyers let into betas load it at their next start',
            { name, version },
          )
        : t("{name} {version} is published: buyers' servers load it at their next start", {
            name,
            version,
          })
    }`,
  );
  return 0;
}
