import path from 'node:path';
import { t } from '../../i18n/index.mjs';
import { DEPLOY_ENV } from '../../shared/deploy-format.mjs';
import { formatBytes } from '../../shared/format.mjs';
import { canAskToSignIn, ensureSignedIn, loginCommand } from '../account.mjs';
import { parseArgs, usageError } from '../args.mjs';
import { DEFAULT_CABINET, loadDotenv } from '../config.mjs';
import { prepareRelease } from '../deploy-bundle.mjs';
import { findDeployServer } from '../deploy-server.mjs';
import { rollback, upload } from '../deploy-transfer.mjs';
import { resolveEngine } from '../engine.mjs';
import { CliError } from '../output.mjs';
import { openProject } from '../prepare.mjs';

const OPTIONS = {
  'pack-only': 'boolean',
  'no-validate': 'boolean',
  rollback: 'boolean',
  'trust-host': 'boolean',
  json: 'boolean',
  cwd: 'string',
};

function checkArguments(env, options) {
  if (!env) throw usageError(t('name the environment: varion deploy test|prod|preview-<branch>'));
  if (!DEPLOY_ENV.test(env)) {
    throw usageError(
      t(
        'deploy environment "{env}" is not test, prod or preview-<branch> (lowercase Latin letters, digits, . _ -)',
        { env },
      ),
    );
  }
  if (options.rollback && options.packOnly) {
    throw usageError(t('--rollback sends no release, so it does not go with --pack-only'));
  }
}

export async function run(argv, { output: root }) {
  const { options, positionals } = parseArgs(argv, {
    command: 'deploy',
    maxPositionals: 1,
    options: OPTIONS,
    aliases: { C: 'cwd' },
  });
  const output = root.child('deploy');
  const [env] = positionals;
  checkArguments(env, options);
  const project = openProject(options, output);
  // Resolve the destination before building. Packing offline needs no account.
  const target = options.packOnly ? null : await deployTarget(project, env, root);
  if (options.rollback) return rollback({ project, env, output, target });
  const overrides = overridesFor(project.config, env);
  if (overrides) {
    output.info(t('environment {env}: [env.{overrides}] over [server]', { env, overrides }));
  }

  const engine = await resolveEngine(project, output);
  if (!engine.version) {
    throw new CliError(
      t(
        'a release needs the engine version. With [engine] path, put the matching version.json next to the server executable.',
      ),
      { code: 'no_engine_version' },
    );
  }
  const { bundle, packs } = await prepareRelease(project, output, {
    engine,
    env,
    overrides,
    validate: !options.noValidate,
  });
  announceRelease(project, output, bundle);
  if (options.packOnly) return 0;
  return upload({ project, env, bundle, packs, output, target, trustHost: !!options.trustHost });
}

export function overridesFor(config, env) {
  if (config.env[env]) return env;
  if (env.startsWith('preview-') && config.env.preview) return 'preview';
  return null;
}

export async function deployTarget(project, env, root, vars = process.env) {
  const { config } = project;
  const target = config.deploy.envs[env] || {};
  const cabinetUrl =
    target.cabinet || config.deploy.cabinet || vars.VARION_CABINET_URL || DEFAULT_CABINET;
  const given = vars.VARION_DEPLOY_TOKEN || loadDotenv(project.root).values.VARION_DEPLOY_TOKEN;
  const login = given ? null : await ensureSignedIn(cabinetUrl, root, { env: vars });
  if (!given && !login) {
    throw new CliError(
      t(
        'no developer token: sign in with {command}, or set VARION_DEPLOY_TOKEN (for CI; in .env or in the environment)',
        { command: loginCommand(cabinetUrl) },
      ),
      { code: 'not_signed_in' },
    );
  }
  const preview = env.startsWith('preview-');
  // "preview" names the server of a developer token; a signed-in account may have several
  let serverId =
    target.server || (preview ? (login ? config.deploy.envs.test?.server : 'preview') : null);
  if (!serverId && login && !preview) {
    serverId = await findDeployServer({
      project,
      env,
      login,
      cabinetUrl,
      output: root.child('deploy'),
      interactive: !root.json && canAskToSignIn(vars),
    });
  }
  if (!serverId) {
    throw new CliError(
      preview
        ? t(
            '{env} has no server: previews of a signed-in computer go to [deploy.test] server, which is not set (or set [deploy.{env}] server)',
            { env },
          )
        : t('[deploy.{env}] server is missing: the number of the cabinet server to deploy to', {
            env,
          }),
      { code: 'no_server' },
    );
  }
  return { cabinetUrl, serverId, token: given || login.token, signedIn: !!login };
}

function announceRelease(project, output, bundle) {
  const { releaseId, manifest, size } = bundle;
  const { env, assets } = manifest;
  const assetCount = assets.length;
  const described = {
    releaseId,
    env,
    files: manifest.files.length,
    size: formatBytes(size),
    zip: path.relative(project.root, bundle.zip),
    assets: assetCount,
  };
  const text = assetCount
    ? t(
        'release {releaseId} ({env}): {files} files, {size}, in {zip}; packs by hash: {assets}',
        described,
      )
    : t('release {releaseId} ({env}): {files} files, {size}, in {zip}', described);
  output.event(
    'release',
    {
      releaseId,
      env,
      zip: bundle.zip,
      sha256: bundle.sha256,
      size,
      files: manifest.files.length,
      assets: assetCount,
      engine: manifest.engine,
    },
    output.paint('green', `[deploy] ${text}`),
  );
}
