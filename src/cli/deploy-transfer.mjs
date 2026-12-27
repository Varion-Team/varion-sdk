import fs from 'node:fs';
import {
  DeployError,
  deployTarget as askDeployTarget,
  getDeploy,
  knownHost,
  listReleases,
  rememberHost,
  requestDeploy,
  assetWants,
  uploadAsset,
  uploadRelease,
  waitDeploy,
} from '../deploy/client.mjs';
import { boxFingerprint, sealedSize } from '../shared/box.mjs';
import { t } from '../i18n/index.mjs';
import { formatBytes } from '../shared/format.mjs';
import { loginCommand } from './account.mjs';
import { CliError } from './output.mjs';

async function cabinetCall(target, call) {
  try {
    return await call();
  } catch (error) {
    if (target.signedIn && error instanceof DeployError && error.status === 401) {
      const hint = t('the sign-in of this computer is no longer valid: {command}', {
        command: loginCommand(target.cabinetUrl),
      });
      throw new CliError(`${error.message} (${hint})`, { code: 'signed_out', cause: error });
    }
    throw error;
  }
}

// The machine the release is sealed for. Its key arrives through the cabinet, so it is
// pinned on first use: a different key later means a re-paired host or someone in the
// middle, and a person has to decide which.
async function serverMachine({ target, output, trustHost }) {
  const { cabinetUrl, serverId, token } = target;
  const machine = await cabinetCall(target, () => askDeployTarget({ cabinetUrl, serverId, token }));
  if (!machine.online) {
    throw new CliError(
      t(
        'the server {serverId} is offline: varion host is not running on its machine, or is not connected',
        { serverId },
      ),
      { code: 'host_offline' },
    );
  }
  if (!machine.boxKey) {
    throw new CliError(
      t(
        'varion host on the machine of server {serverId} is outdated: update the SDK there and start the host again',
        {
          serverId,
        },
      ),
      { code: 'host_outdated' },
    );
  }
  const known = knownHost(cabinetUrl, serverId);
  const fingerprint = boxFingerprint(machine.boxKey);
  if (!known) {
    rememberHost(cabinetUrl, serverId, machine);
    output.info(
      t(
        'the release is sealed for the machine of the server, key {fingerprint} (varion host status shows the same)',
        {
          fingerprint,
        },
      ),
    );
  } else if (known.boxKey !== machine.boxKey) {
    if (!trustHost) {
      throw new CliError(
        t(
          'the machine of server {serverId} has another key now: {now}, was {was}. If its host was connected again, check the key with varion host status there and deploy with --trust-host',
          { serverId, now: fingerprint, was: boxFingerprint(known.boxKey) },
        ),
        { code: 'host_key_changed' },
      );
    }
    rememberHost(cabinetUrl, serverId, machine);
    output.warn(t('the new key of the server machine is trusted: {fingerprint}', { fingerprint }));
  }
  return machine;
}

// Sends the packs the host asks for while it assembles the release. Returns a function
// that stops it.
function sendPacksAsAsked({ target, releaseId, packs, boxKey, output }) {
  const { cabinetUrl, serverId, token } = target;
  let on = packs.length > 0;
  const work = (async () => {
    while (on) {
      let wants = [];
      try {
        wants = await assetWants({ cabinetUrl, serverId, token, releaseId });
      } catch {
        // errors surface from the wait on the deploy itself
      }
      for (const sha256 of wants) {
        const pack = packs.find((item) => item.sha256 === sha256);
        if (!pack || !on) continue;
        if (!pack.file) {
          if (!pack.told) {
            pack.told = true;
            output.warn(
              t(
                'the server asks for the pack {name}, and it is not on this computer: put it into the packs folder of the project, or onto the server by hand',
                { name: pack.name },
              ),
            );
          }
          continue;
        }
        output.info(
          t('sending the pack {name} ({size}) to the server', {
            name: pack.name,
            size: formatBytes(pack.size),
          }),
        );
        try {
          await uploadAsset({
            cabinetUrl,
            serverId,
            token,
            releaseId,
            sha256,
            file: pack.file,
            boxKey,
          });
          output.event(
            'asset-sent',
            { name: pack.name, sha256, size: pack.size },
            `[deploy] ${t('the pack {name} reached the server', { name: pack.name })}`,
          );
        } catch (error) {
          output.warn(
            t('the pack {name} was not sent: {reason}', { name: pack.name, reason: error.message }),
          );
        }
      }
      if (on) await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  })();
  return async () => {
    on = false;
    await work;
  };
}

export async function upload({ project, env, bundle, packs = [], output, target, trustHost }) {
  const { cabinetUrl, serverId, token } = target;
  const { releaseId } = bundle;
  const machine = await serverMachine({ target, output, trustHost });
  const release = { project: project.config.project.name, releaseId, sha256: bundle.sha256 };
  return sendRequest({
    env,
    output,
    target,
    action: 'activate',
    release,
    relaySize: sealedSize(fs.statSync(bundle.zip).size),
    whileWaiting: () =>
      sendPacksAsAsked({ target, releaseId, packs, boxKey: machine.boxKey, output }),
    // the cabinet keeps nothing: the bundle goes to the host while this command waits
    afterRequest: async (deployId) => {
      output.info(t('sending {releaseId} to server {serverId}', { releaseId, serverId }));
      let sent;
      try {
        sent = await cabinetCall(target, () =>
          uploadRelease({
            cabinetUrl,
            serverId,
            token,
            bundlePath: bundle.zip,
            releaseId,
            boxKey: machine.boxKey,
          }),
        );
      } catch (error) {
        // the host may have refused the request before the bundle: the status of the deploy says why
        if (await hasFailed(target, deployId)) return;
        throw error;
      }
      output.event(
        'upload',
        { env, serverId, ...sent, uploaded: true },
        `[deploy] ${t('{releaseId} reached the server', { releaseId })}`,
      );
    },
  });
}

async function hasFailed({ cabinetUrl, serverId, token }, deployId) {
  try {
    return (await getDeploy({ cabinetUrl, serverId, token, deployId })).status === 'failed';
  } catch {
    return false;
  }
}

export async function rollback({ project, env, output, target }) {
  const { cabinetUrl, serverId, token } = target;
  const listed = await cabinetCall(target, () => listReleases({ cabinetUrl, serverId, token }));
  const releases = Array.isArray(listed.releases) ? listed.releases : [];
  const active = releases.find((release) => release?.env === env && release.active === true);
  if (!active) {
    throw new CliError(
      t('the cabinet knows no active release in {env} on server {serverId}: nothing to roll back', {
        env,
        serverId,
      }),
      { code: 'nothing_active' },
    );
  }
  const { name } = project.config.project;
  if (active.project !== name) {
    throw new CliError(
      t('{env} on server {serverId} runs the project {other}, not {project} of this folder', {
        env,
        serverId,
        other: active.project,
        project: name,
      }),
      { code: 'other_project' },
    );
  }
  output.info(
    t('rolling back {releaseId}, the active release of {env} on server {serverId}', {
      releaseId: active.releaseId,
      env,
      serverId,
    }),
  );
  return sendRequest({ env, output, target, action: 'rollback', release: active });
}

async function sendRequest({
  env,
  output,
  target,
  action,
  release,
  relaySize,
  afterRequest,
  whileWaiting,
}) {
  const { cabinetUrl, serverId, token } = target;
  const { releaseId } = release;
  const { deployId } = await cabinetCall(target, () =>
    requestDeploy({
      cabinetUrl,
      serverId,
      token,
      action,
      env,
      project: release.project,
      releaseId,
      sha256: release.sha256,
      relaySize,
    }),
  );
  output.event(
    'deploy',
    {
      env,
      serverId,
      releaseId,
      deployId,
      action,
      ...(action === 'activate' && { uploaded: false }),
    },
    `[deploy] ${t('deploy request signed and sent ({deployId})', { deployId })}`,
  );
  if (afterRequest) await afterRequest(deployId);
  const stop = whileWaiting ? whileWaiting() : null;
  let final;
  try {
    final = await cabinetCall(target, () =>
      waitDeploy({
        cabinetUrl,
        serverId,
        token,
        deployId,
        onStatus: (status) =>
          output.event('deploy-status', { env, ...status }, `[deploy] ${status.phase}`),
      }),
    );
  } finally {
    if (stop) await stop();
  }
  // the host reports its own successful rollback as rolled-back
  const done = final.phase === 'active' || (action === 'rollback' && final.phase === 'rolled-back');
  const restart = done && restartText(final.mode);
  if (restart) output.info(restart);
  const text = outcomeText(final, { done, action, env, releaseId, serverId });
  output.event(
    'deployed',
    { env, serverId, releaseId, action, ...final },
    output.paint(done ? 'green' : 'red', `[deploy] ${text}`),
  );
  return done ? 0 : 1;
}

// What the release did to the players; '' when the host or the cabinet is too old to say.
function restartText(mode) {
  if (mode === 'none') return t('nothing changed on the server, so nothing was restarted');
  if (mode === 'hot') {
    return t(
      'only the changed resources were restarted: the server kept running, and the players stayed on it',
    );
  }
  if (mode === 'full') {
    return t('the whole server was restarted: any players on it were disconnected');
  }
  return '';
}

function outcomeText({ phase, link, port, error }, { done, action, env, releaseId, serverId }) {
  if (!done) {
    return error
      ? t('deploy ended: {phase} ({error})', { phase, error })
      : t('deploy ended: {phase}', { phase });
  }
  if (action === 'rollback') {
    return t('{releaseId} is rolled back on {serverId}: the release before it runs again', {
      releaseId,
      serverId,
    });
  }
  // the platform vouches only for the main server, so the launcher would refuse the link of another
  if (env !== 'prod' && port) {
    return t(
      '{releaseId} is running on {serverId}. Join from the computer of the server at 127.0.0.1:{port}, or over Radmin VPN',
      { releaseId, serverId, port },
    );
  }
  return link && env === 'prod'
    ? t('{releaseId} is running on {serverId}: {link}', { releaseId, serverId, link })
    : t('{releaseId} is running on {serverId}', { releaseId, serverId });
}
