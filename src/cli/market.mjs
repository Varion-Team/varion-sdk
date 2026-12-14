import path from 'node:path';
import { t } from '../i18n/index.mjs';
import { formatBytes } from '../shared/format.mjs';

export function resourceDir(positionals, options) {
  return path.resolve(options.cwd || process.cwd(), positionals[0] || '.');
}

export function reportPacked(output, packed) {
  const count = (side) => packed.files.filter((file) => file.side === side).length;
  const bytes = (side) =>
    packed.files.filter((file) => file.side === side).reduce((sum, file) => sum + file.size, 0);
  output.line(
    `  ${t('server, sealed: {count} files, {size}', { count: count('server'), size: formatBytes(bytes('server')) })}`,
  );
  output.line(
    `  ${t('clients, sealed: {count} files, {size}', { count: count('client'), size: formatBytes(bytes('client')) })}`,
  );
  output.line(
    `  ${t('left open for the buyer: {list}', {
      list: packed.files
        .filter((file) => file.side === 'open')
        .map((file) => file.path)
        .join(', '),
    })}`,
  );
  for (const folder of packed.skipped) {
    output.warn(
      t(
        '{folder} is not packed: build your dependencies into the server script, or name the folder in [market] open',
        { folder },
      ),
    );
  }
}
