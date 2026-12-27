// The variables of one game server: the .env in its folder.
import { isUtf8 } from 'node:buffer';
import fs from 'node:fs';
import { parseDotenv } from '../cli/config.mjs';
import { t } from '../i18n/index.mjs';
import { errorMessage } from '../shared/errors.mjs';
import { HostError } from './errors.mjs';
import { hasTrustedOwner, restrictToOwner } from './secrets.mjs';

// Null when there is no such file. `restricted` is false when others may still read it.
export function readEnvFile(file, hostFolder) {
  let trusted;
  let restricted;
  let bytes;
  try {
    fs.accessSync(file);
    trusted = hasTrustedOwner(file, hostFolder);
    // read last: what was checked and limited cannot be changed by others any more
    restricted = trusted && restrictToOwner(file);
    bytes = trusted && fs.readFileSync(file);
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    const params = { file, reason: errorMessage(error) };
    throw new HostError(t('cannot read {file}: {reason}', params), 'bad-env');
  }
  if (!trusted) {
    throw new HostError(
      t(
        '{file} was not made by an administrator, and any user of this computer could have put it there. Delete it and make it again in a window opened as administrator',
        { file },
      ),
      'bad-env',
    );
  }
  // PowerShell writes UTF-16 with ">"
  if (!isUtf8(bytes) || bytes.includes(0)) {
    throw new HostError(t('{file} is not in UTF-8: save it in that encoding', { file }), 'bad-env');
  }
  const text = bytes.toString('utf8');
  return { text, values: parseDotenv(text), restricted };
}
