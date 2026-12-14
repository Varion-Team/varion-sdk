import { cabinetOption, signInHere } from '../account.mjs';
import { parseArgs } from '../args.mjs';

export async function run(argv, { output: root }) {
  const { options } = parseArgs(argv, {
    command: 'login',
    maxPositionals: 0,
    options: { cabinet: 'string', name: 'string', 'no-browser': 'boolean', json: 'boolean' },
  });
  const output = root.child('login');
  const cabinet = cabinetOption(options);
  const made = await signInHere({
    cabinet,
    name: options.name,
    noBrowser: options.noBrowser,
    output,
  });
  return made.keyAdded ? 0 : 1;
}
