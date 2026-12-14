import fs from 'node:fs';
import path from 'node:path';
import { t } from '../../i18n/index.mjs';
import { packResource } from '../../market/pack.mjs';
import { formatBytes } from '../../shared/format.mjs';
import { writeFileAtomic } from '../../shared/fs.mjs';
import { parseArgs } from '../args.mjs';
import { reportPacked, resourceDir } from '../market.mjs';

export async function run(argv, { output: root }) {
  const { options, positionals } = parseArgs(argv, {
    command: 'pack',
    maxPositionals: 1,
    options: { out: 'string', version: 'string', cwd: 'string', json: 'boolean' },
    aliases: { C: 'cwd' },
  });
  const output = root.child('pack');
  const dir = resourceDir(positionals, options);
  const packed = packResource(dir, { version: options.version });
  const file = path.resolve(
    options.out || path.join(dir, `${packed.name}-${packed.version}.vpack`),
  );
  fs.mkdirSync(path.dirname(file), { recursive: true });
  writeFileAtomic(file, packed.bundle);
  output.event(
    'packed',
    {
      name: packed.name,
      version: packed.version,
      file,
      bytes: packed.bundle.length,
      files: packed.files,
      skipped: packed.skipped,
    },
    `[pack] ${t('{name} {version} packed: {file} ({size})', {
      name: packed.name,
      version: packed.version,
      file,
      size: formatBytes(packed.bundle.length),
    })}`,
  );
  if (!output.json) reportPacked(output, packed);
  return 0;
}
