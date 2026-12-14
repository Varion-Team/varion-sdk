import { forgetLogin } from '../../deploy/client.mjs';
import { t } from '../../i18n/index.mjs';
import { cabinetOption } from '../account.mjs';
import { parseArgs } from '../args.mjs';

export async function run(argv, { output: root }) {
  const { options } = parseArgs(argv, {
    command: 'logout',
    maxPositionals: 0,
    options: { cabinet: 'string', json: 'boolean' },
  });
  const output = root.child('logout');
  const cabinet = cabinetOption(options);
  const forgotten = forgetLogin(cabinet);
  output.event(
    'logout',
    { cabinet, forgotten },
    `[logout] ${
      forgotten
        ? t(
            'this computer forgot the sign-in to {cabinet}; to revoke the token itself, remove this device in the cabinet',
            { cabinet },
          )
        : t('this computer is not signed in to {cabinet}', { cabinet })
    }`,
  );
  return 0;
}
