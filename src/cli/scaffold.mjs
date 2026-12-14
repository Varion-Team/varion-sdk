import fs from 'node:fs';
import path from 'node:path';
import { getLocale, t } from '../i18n/index.mjs';
import { walkFiles } from '../shared/fs.mjs';
import { bundledDeclarations, writeProjectTypes } from './project-types.mjs';
import { DEFAULT_CABINET, RESOURCE_NAME } from './config.mjs';
import { CliError } from './output.mjs';
import { sdkSpec } from './sdk-dependency.mjs';
import { tomlString } from './toml.mjs';

export { DEFAULT_ENGINE } from './project-types.mjs';

// what the template is tested with
const TEMPLATE_VERSIONS = {
  esbuild: '^0.28.2',
  vite: '^8.3.5',
  typescript: '^5.9.3',
  '@types/node': '^24.19.2',
  mysql2: '^3.24.6',
};

const RENAMES = { _gitignore: '.gitignore', _github: '.github' };

export { sdkSpec };

const escapeHtml = (text) =>
  text.replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char],
  );
const escapeSingleQuoted = (text) =>
  text.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r?\n/g, '\\n');

export function fillPlaceholders(text, { name, title, db, port = 7788 }) {
  // Resolve template directives before inserting any user text.
  const template = text.replace(/\n?<!-- if db -->([\s\S]*?)<!-- end db -->/g, (_, inner) =>
    db ? inner.replace(/\n$/, '') : '',
  );
  const values = {
    TITLE_HTML: escapeHtml(title),
    TITLE_TS: escapeSingleQuoted(title),
    TITLE: title,
    NAME: name,
    PORT: String(port),
  };
  return template.replace(/__(TITLE_HTML|TITLE_TS|TITLE|NAME|PORT)__/g, (_, key) => values[key]);
}

const comment = (text) => `# ${text}`;

function varionTomlText({ name, title, engine, port, db, dbPort }) {
  const httpPort = port + 1;
  const lines = [
    comment(t('{title}: a Varion game mode. The only settings file of the project.', { title })),
    comment(t('Everything varion makes goes to .varion (not in git, safe to delete).')),
    comment(t('Secrets go to .env, not here (.env.example lists them).')),
    '',
    '[project]',
    comment(t('Resource name and event prefix: lowercase letters, digits, _ and -.')),
    `name = ${tomlString(name)}`,
    `title = ${tomlString(title)}`,
    '',
    '[engine]',
  ];
  if (engine.path) {
    lines.push(
      comment(t('A server folder of your own build instead of the CDN package.')),
      `path = ${tomlString(engine.path.split(path.sep).join('/'))}`,
    );
  } else {
    lines.push(
      comment(t('varion dev downloads this version from the CDN and checks its signature.')),
      `version = ${tomlString(engine.version)}`,
      `channel = ${tomlString(engine.channel)}`,
    );
  }
  lines.push(
    '',
    '[server]',
    `name = ${tomlString(`${title} (local)`)}`,
    comment(
      t(
        '"127.0.0.1": this computer only; "0.0.0.0": let players in (open UDP {port} and TCP {httpPort}).',
        {
          port,
          httpPort,
        },
      ),
    ),
    'host = "127.0.0.1"',
    `port = ${port}`,
    `httpPort = ${httpPort}`,
    'maxPlayers = 32',
    `language = ${tomlString(getLocale())}`,
    comment(t('true: list the server in the launcher.')),
    'announce = false',
    comment(t('Where a player waits to join (x, y, z); the mode spawns them with player.spawn.')),
    'spawn = [211.0, -816.3, 30.7]',
    '',
    '[build]',
    'server = "src/server/index.ts"',
    'client = "src/client/index.ts"',
    'ui = "src/ui"',
    '',
    '[config]',
    comment(t('Read by the server with varion.getResourceConfig().')),
    'messagesPerSecond = 3',
    'spawnX = 211.0',
    'spawnY = -816.3',
    'spawnZ = 30.7',
    'spawnHeading = 157.0',
    'spawnModel = "mp_m_freemode_01"',
  );
  if (db) {
    lines.push(
      '',
      '[database]',
      comment(
        t(
          'Without .env, varion dev sets up MariaDB in .varion/db (127.0.0.1 only) and loads the seed.',
        ),
      ),
      `port = ${dbPort}`,
      `name = ${tomlString(name.replace(/-/g, '_'))}`,
      `user = ${tomlString(name.replace(/-/g, '_').slice(0, 32))}`,
      'seed = "db/seed.sql"',
    );
  }
  lines.push(
    '',
    '[dev]',
    comment(t('true: start the game and join the server once it is up.')),
    'play = false',
    '',
    comment(t('Deployment environments, applied over [server] and [config].')),
    '[env.test]',
    `name = ${tomlString(`${title} (test)`)}`,
    'host = "0.0.0.0"',
    '',
    '[env.prod]',
    `name = ${tomlString(title)}`,
    'host = "0.0.0.0"',
    'maxPlayers = 128',
    '',
    comment(
      t(
        'Branch previews (preview-<branch>): the host picks the port, the launcher does not list them.',
      ),
    ),
    '[env.preview]',
    `name = ${tomlString(`${title} (preview)`)}`,
    'host = "0.0.0.0"',
    '',
    '[deploy]',
    `cabinet = ${tomlString(DEFAULT_CABINET)}`,
    '',
    '[deploy.test]',
    comment(t('Server id from the cabinet; sign in with varion login (CI: VARION_DEPLOY_TOKEN).')),
    '# server = "<server id>"',
  );
  return `${lines.join('\n')}\n`;
}

export function packageJsonText({ name, spec, db }) {
  const pkg = {
    name,
    version: '0.1.0',
    private: true,
    type: 'module',
    scripts: {
      dev: 'varion dev',
      check: 'varion check',
      build: 'varion build --release',
      ui: 'vite src/ui',
    },
    ...(db ? { dependencies: { mysql2: TEMPLATE_VERSIONS.mysql2 } } : {}),
    devDependencies: {
      '@types/node': TEMPLATE_VERSIONS['@types/node'],
      '@varion/sdk': spec,
      esbuild: TEMPLATE_VERSIONS.esbuild,
      typescript: TEMPLATE_VERSIONS.typescript,
      vite: TEMPLATE_VERSIONS.vite,
    },
    engines: { node: '>=22.12' },
  };
  return `${JSON.stringify(pkg, null, 2)}\n`;
}

function envExampleText({ name, db, dbPort }) {
  const lines = [comment(t('Secrets of the mode. Copy to .env; .env stays out of git.'))];
  if (db) {
    lines.push(
      comment(t('varion dev fills these in when it sets up the project database.')),
      'DB_HOST=127.0.0.1',
      `DB_PORT=${dbPort}`,
      `DB_NAME=${name.replace(/-/g, '_')}`,
      `DB_USER=${name.replace(/-/g, '_').slice(0, 32)}`,
      'DB_PASSWORD=',
    );
  }
  lines.push(
    comment(t('Developer token from the Varion cabinet, for varion deploy:')),
    '# VARION_DEPLOY_TOKEN=',
  );
  return `${lines.join('\n')}\n`;
}

// README.ru.md wins over README.md for Russian, and is dropped otherwise
function localized(files) {
  const locale = getLocale();
  for (const relative of [...files.keys()]) {
    const match = /^(.*)\.([a-z]{2})\.md$/.exec(relative);
    if (!match) continue;
    const [, base, lang] = match;
    if (lang === locale) files.set(`${base}.md`, files.get(relative));
    files.delete(relative);
  }
  return files;
}

export function generateProject({
  dir,
  name,
  title,
  engine,
  port,
  db = false,
  dbPort = 3317,
  sdkDir,
  spec,
  types,
}) {
  if (!RESOURCE_NAME.test(name)) {
    throw new CliError(
      t(
        'name "{name}": lowercase letters, digits, _ and -, starting with a letter, up to 64 characters',
        {
          name,
        },
      ),
    );
  }
  if (!Number.isInteger(port) || port < 1 || port > 65534) {
    throw new CliError(
      t('--port {port}: use a port from 1 to 65534 (the next one is for HTTP)', { port }),
    );
  }
  if (db && (!Number.isInteger(dbPort) || dbPort < 1 || dbPort > 65535 || dbPort === port + 1)) {
    throw new CliError(
      t('--db-port {port}: choose a port from 1 to 65535 other than HTTP port {httpPort}', {
        port: dbPort,
        httpPort: port + 1,
      }),
    );
  }
  if (fs.existsSync(dir) && fs.readdirSync(dir).length) {
    throw new CliError(t('{dir} already exists and is not empty', { dir }));
  }
  fs.mkdirSync(dir, { recursive: true });

  const written = [];
  const write = (relative, content) => {
    const target = path.join(dir, ...relative.split('/'));
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
    written.push(relative);
  };

  const templates = [path.join(sdkDir, 'templates', 'mode')];
  if (db) templates.push(path.join(sdkDir, 'templates', 'mode-db'));
  const files = new Map();
  for (const template of templates) {
    for (const relative of walkFiles(template)) files.set(relative, path.join(template, relative));
  }
  for (const [relative, source] of localized(files)) {
    const target = relative
      .split('/')
      .map((part) => RENAMES[part] || part)
      .join('/');
    // A font or a picture is not text: it goes into the project byte for byte.
    const bytes = fs.readFileSync(source);
    const text = bytes.toString('utf8');
    const isText = Buffer.from(text, 'utf8').equals(bytes);
    write(target, isText ? fillPlaceholders(text, { name, title, db, port }) : bytes);
  }
  write('varion.toml', varionTomlText({ name, title, engine, port, db, dbPort }));
  write('package.json', packageJsonText({ name, spec: spec || sdkSpec(sdkDir), db }));
  write('.env.example', envExampleText({ name, db, dbPort }));
  written.push(...writeProjectTypes(dir, types ?? bundledDeclarations(sdkDir)).written);
  return written.sort();
}
