import { getLocale, t } from '../i18n/index.mjs';

const COLUMN = 26;

// The forms of each command with what they do, in the order of the general help.
const commandForms = () => ({
  new: [
    [
      'varion new <name> [--db] [--csharp] [--dir <dir>] [--title "<title>"] [--start] [--play] [--no-install]',
      t('create a TypeScript project or use --csharp for C# server and client scripts'),
    ],
  ],
  dev: [
    [
      'varion dev [--env <name>] [--no-build] [--no-watch] [--play] [--verbose] [--dotenv <file>]',
      t('run engine, database and server; rebuild and restart on every edit'),
    ],
  ],
  build: [
    [
      'varion build [--env <name>] [--release] [--out <dir>]',
      t('type check and build the game mode resource'),
    ],
  ],
  check: [
    ['varion check', t('check the code (server, client, page) and the packs, without a start')],
  ],
  deploy: [
    [
      'varion deploy test|prod|preview-<branch> [--pack-only] [--no-validate] [--trust-host]',
      t('pack a release, upload it and send a signed deploy request'),
    ],
    [
      'varion deploy <env> --rollback',
      t('go back to the release that was active before the current one'),
    ],
  ],
  login: [
    [
      'varion login [--cabinet <url>] [--name <name>] [--no-browser]',
      t('sign this computer in to the cabinet and add its developer key'),
    ],
  ],
  logout: [['varion logout', t('forget the sign-in of this computer')]],
  whoami: [['varion whoami', t('the signed-in account and its servers')]],
  keys: [
    ['varion keys init|show', t('create or show the developer key that signs deploy requests')],
  ],
  host: [
    [
      'varion host [run|pair|install|uninstall|trust|status|stop]',
      t('on a server: apply deploys from the cabinet (see varion host --help)'),
    ],
  ],
  link: [
    [
      'varion link',
      t('on a server started by hand: connect it to the cabinet so that it joins the list'),
    ],
  ],
  engine: [['varion engine [--verify]', t('download and check the engine of varion.toml')]],
  db: [
    ['varion db status|start|stop|shell', t('manage the project database (MariaDB in .varion/db)')],
  ],
  assets: [
    [
      'varion assets status|fetch|lock',
      t('check, fetch and lock the big files of the project (DLC packs)'),
    ],
  ],
  types: [['varion types', t('refresh types/ for the engine pinned in the project')]],
  upgrade: [
    [
      'varion upgrade [--no-check]',
      t('move the project to the newest SDK and engine, and show what no longer fits'),
    ],
  ],
  pack: [
    [
      'varion pack [<dir>] [--out <file>] [--version <x.y.z>]',
      t('pack a resource for sale: the code sealed, the config left open'),
    ],
  ],
  publish: [
    [
      'varion publish [<dir> | --file <package>] [--version <x.y.z>] [--beta] [--notes "<text>"]',
      t('pack a resource and publish it as a new version'),
    ],
  ],
  install: [
    [
      'varion install <name> [--dir <dir>] [--version <x.y.z>] [--force]',
      t('put a bought resource into the resources folder of a server'),
    ],
  ],
});

const FOR_SALE = ['pack', 'publish', 'install'];

// What an option takes and does. Which options a command has is not kept here: its own parser
// says so (HelpRequest). A key with a command is for a name that means something else there.
const optionWords = () => ({
  json: ['', t('events as JSON lines, for tools and CI')],
  cwd: ['<dir>', t('the folder to run the command in')],
  env: ['<name>', t('use the settings of [env.<name>], for example test')],
  dotenv: ['<file>', t('read this file instead of .env')],
  cabinet: ['<url>', t('another address of the cabinet')],
  'no-browser': ['', t('print the link and do not open the browser')],
  version: ['<x.y.z>', t('this version instead of the one in [market]')],

  dir: ['<dir>', t('another folder for the project')],
  title: ['"<title>"', t('the title of the game mode')],
  db: ['', t('a project with a database (MariaDB)')],
  csharp: ['', t('a project in C#')],
  port: ['<port>', t('the game port; HTTP takes the next one')],
  'db-port': ['<port>', t('the port of the project database')],
  'engine-version': ['<version>', t('pin this engine version')],
  'engine-channel': ['<channel>', t('the engine channel (rc, beta, ...)')],
  'engine-path': ['<dir>', t('your own server build instead of a downloaded one')],
  pm: ['<manager>', t('the package manager: npm, pnpm or yarn')],
  'no-install': ['', t('do not install the dependencies and do not start')],
  'no-git': ['', t('no Git repository and no first commit')],
  sdk: ['<source>', t('where to take the package @varion/sdk from')],
  start: ['', t('run varion dev in the new project')],
  'new --play': ['', t('run varion dev in the new project and open the game')],

  'no-build': ['', t('start what is already built')],
  'no-watch': ['', t('do not follow the edits')],
  play: ['', t('open the game once the game mode runs')],
  'ui-live': ['', t('update the page in the game without a rebuild')],
  verbose: ['', t('show the whole start log of the server')],
  yes: ['', t('answer yes to questions, for example about VARION_DEV_UI')],

  release: ['', t('a build for a release')],
  out: ['<dir>', t('the server folder to build into; the resource goes to resources/<name>')],

  'pack-only': ['', t('pack the release and send nothing')],
  'no-validate': ['', t('do not check the resources with the server')],
  rollback: ['', t('go back to the previous release')],
  'trust-host': ['', t('accept the new key of the host after you have compared it')],

  verify: ['', t('check every file of the engine against its hash')],
  name: ['<name>', t('the name of this computer in the cabinet')],
  config: ['<file>', t('another file instead of server.toml')],
  'upgrade --no-install': ['', t('update the engine and the types, not the SDK')],
  'no-check': ['', t('do not check the types afterwards')],

  'pack --out': ['<file>', t('where to write the package')],
  beta: ['', t('publish it as a beta')],
  notes: ['"<text>"', t('a note to the version')],
  file: ['<package>', t('publish this .vpack file')],
  'install --dir': ['<dir>', t('another folder instead of resources/<name>')],
  'install --version': ['<x.y.z>', t('this version, not the newest one')],
  force: ['', t('replace the files that you have changed too')],
});

// The text beside what it explains, or under it when that is too long.
const row = ([left, text], column = COLUMN) =>
  left.length + 2 < column
    ? `  ${left.padEnd(column - 2)}${text}`
    : `  ${left}\n${' '.repeat(column)}${text}`;

const allOptions = () =>
  t('All options: {url}', { url: `https://docs.varionmp.net/${getLocale()}/cli` });

function optionRow(command, name, { aliases = {} } = {}) {
  const words = optionWords();
  const [value, text] = words[`${command} --${name}`] ?? words[name] ?? ['', ''];
  const letter = Object.keys(aliases).find((key) => aliases[key] === name);
  return [`${letter ? `-${letter}, ` : ''}--${name}${value && ` ${value}`}`, text];
}

export function generalHelp() {
  const forms = Object.entries(commandForms());
  const rows = (sale) =>
    forms
      .filter(([command]) => FOR_SALE.includes(command) === sale)
      .flatMap(([, list]) => list.map((form) => row(form)));
  return [
    `varion: ${t('game modes on Varion: one folder, one varion.toml, one command')}`,
    '',
    ...rows(false),
    '',
    `${t('resources for sale')}:`,
    ...rows(true),
    '',
    `${t('common options')}:`,
    row(optionRow('', 'json')),
    row(optionRow('', 'cwd', { aliases: { C: 'cwd' } })),
    row(['--help', t('this help; after a command, its options')]),
    row(['--version', t('the version of the SDK')]),
    '',
    allOptions(),
  ].join('\n');
}

export function commandHelp(command, spec) {
  const options = Object.keys(spec.options).map((name) => optionRow(command, name, spec));
  const column = Math.max(...options.map(([left]) => left.length)) + 4;
  return [
    ...commandForms()[command].map((form) => row(form)),
    '',
    ...options.map((option) => row(option, column)),
    '',
    allOptions(),
  ].join('\n');
}
