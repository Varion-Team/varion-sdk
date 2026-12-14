import { getAccount } from '../../deploy/client.mjs';
import { t } from '../../i18n/index.mjs';
import { cabinetOption, requireLogin, signInError } from '../account.mjs';
import { parseArgs } from '../args.mjs';

function rightsText({ deployTest, deployProd }) {
  if (deployTest && deployProd) return t('deploys to test, previews and prod');
  if (deployTest) return t('deploys to test and previews');
  if (deployProd) return t('deploys to prod');
  return t('no deploys');
}

export async function run(argv, { output: root }) {
  const { options } = parseArgs(argv, {
    command: 'whoami',
    maxPositionals: 0,
    options: { cabinet: 'string', json: 'boolean' },
  });
  const output = root.child('whoami');
  const cabinet = cabinetOption(options);
  const login = await requireLogin(cabinet);
  let me;
  try {
    me = await getAccount({ cabinetUrl: cabinet, token: login.token });
  } catch (error) {
    throw signInError(error, cabinet);
  }
  const { account, servers } = me;
  output.event(
    'account',
    { cabinet, account, servers },
    `[whoami] ${t('{name} (account {id}) at {cabinet}', {
      name: account.name || '-',
      id: account.id || '-',
      cabinet,
    })}`,
  );
  if (!servers.length) {
    output.line(`  ${t('no servers yet: create one in the cabinet or accept an invite')}`);
  }
  for (const server of servers) {
    output.line(`  ${server.name || server.id} (${server.id}): ${rightsText(server)}`);
  }
  return 0;
}
