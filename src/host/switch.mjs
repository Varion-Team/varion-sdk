// Putting a release in place of the running one: on the fly when only resources changed,
// by a full restart otherwise, and back to the previous release when the new one fails.
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../i18n/index.mjs';
import { errorMessage } from '../shared/errors.mjs';
import {
  randomTag,
  readText,
  renameWithRetry,
  sleep,
  utcStamp,
  writeFileAtomic,
} from '../shared/fs.mjs';
import { HostError } from './errors.mjs';
import { planChange, withoutNote } from './release.mjs';
import { readServerSettings } from './servertoml.mjs';

// names the folders one switch moves aside, so that two switches never collide
const moveTag = () => `${utcStamp()}-${randomTag()}`;

// The error of a release that was taken back. The previous one runs again, though its game mode
// may fail too: when the database is down, both do.
function revertedError(instance, message, revertedTo) {
  const down = instance.modeError();
  const error = new HostError(
    down
      ? `${message}; ${t('its server lets no player in either: {error}', { error: down })}`
      : message,
    'reverted',
  );
  error.revertedTo = revertedTo;
  return error;
}

// What makes a running server start anew although the release itself could go in on the fly.
function restartReasons(instance, variables) {
  return [
    instance.modeError() && t('the game mode was not running'),
    variables !== instance.startedWith && t('.env changed'),
  ].filter(Boolean);
}

function readPrevious(instance, previousId) {
  if (!previousId) return null;
  try {
    return instance.readRelease(previousId);
  } catch {
    // a release that can no longer be read is compared as no release at all
    return null;
  }
}

export async function activate(instance, targetId, { engine }) {
  const previousId = instance.currentId;
  // an .env that cannot be used ends the deploy here, while the server still runs
  const variables = JSON.stringify(instance.ownVariables());
  const next = instance.readRelease(targetId);
  const previous = previousId === targetId ? next : readPrevious(instance, previousId);
  const { ports } = instance.host;
  await ports.settle(instance, readServerSettings(instance.effectiveToml(targetId)));
  const nextToml = instance.effectiveToml(targetId);
  ports.checkFree(instance, readServerSettings(nextToml));
  const previousToml = fs.existsSync(instance.paths.serverToml)
    ? readText(instance.paths.serverToml)
    : null;
  const manifest = (name, releaseId) => withoutNote(instance.resourceToml(name, releaseId));
  const plan = planChange(previous, next, previousToml, nextToml, {
    typeOf: (name) => instance.resourceSettings(name, targetId).type,
    sameManifest: (name) => manifest(name, previousId) === manifest(name, targetId),
  });
  try {
    if (previousId === targetId) {
      return await switchFull(instance, targetId, {
        revertTo: null,
        engine,
        reasons: [t('the active release deployed again')],
      });
    }
    const more = instance.isRunning()
      ? restartReasons(instance, variables)
      : [t('the server was not running')];
    if (more.length || plan.full) {
      const reasons = [...more, ...plan.reasons];
      // a release that never worked here is nothing to go back to
      const revertTo = instance.hasWorked(previousId) ? previousId : null;
      return await switchFull(instance, targetId, { revertTo, engine, reasons });
    }
    if (!plan.changed.length) {
      instance.writeCurrent(targetId);
      return { mode: 'none', restarted: [], reasons: [t('no resource files changed')] };
    }
    return await switchHot(instance, targetId, { previousId, plan, engine });
  } finally {
    instance.cleanupTmp();
  }
}

async function switchFull(instance, targetId, { revertTo, engine, reasons, modeMustRun = true }) {
  instance.log.info(
    t('{name}: full restart for release {releaseId} ({reasons})', {
      name: instance.name,
      releaseId: targetId,
      reasons: reasons.join('; '),
    }),
    { instance: instance.name, releaseId: targetId, reasons },
    'full-restart',
  );
  const { resources, serverToml } = instance.paths;
  const tag = moveTag();
  const staged = instance.tmp(`resources-${tag}`);
  await instance.placeResources(targetId, staged);
  const toml = instance.effectiveToml(targetId);
  const running = instance.currentId;
  const before = {
    // whether the live resources are those of the release that runs now, and where they went
    usable: fs.existsSync(resources) && !instance.installPending,
    movedTo: null,
    toml: fs.existsSync(serverToml) ? readText(serverToml) : null,
  };
  await instance.stopServer(t('deploy'));
  try {
    if (fs.existsSync(resources)) {
      const aside = instance.tmp(`old-resources-${tag}`);
      await renameWithRetry(resources, aside);
      before.movedTo = aside;
    }
    await renameWithRetry(staged, resources);
    writeFileAtomic(serverToml, toml);
    instance.writeCurrent(targetId);
    instance.installPending = false;
  } catch (error) {
    const failure = new HostError(
      t('the release could not be put into {dir} (a program may have it open): {reason}', {
        dir: resources,
        reason: errorMessage(error),
      }),
      'install-failed',
    );
    if (!running) throw failure;
    throw await revertFull(instance, running, { failed: targetId, error: failure, before, tag });
  }
  try {
    await instance.startServer(engine, t('deploy'), { modeMustRun });
  } catch (error) {
    if (revertTo) {
      throw await revertFull(instance, revertTo, { failed: targetId, error, before, tag });
    }
    instance.lastError = errorMessage(error);
    instance.backoffMs = instance.host.options.backoffInitialMs;
    keepTrying(instance);
    throw new HostError(
      t('the server did not start: {reason} (the host keeps trying)', {
        reason: errorMessage(error),
      }),
      'start-failed',
    );
  }
  return { mode: 'full', restarted: [], reasons };
}

// Puts the previous release back after a full restart that failed. Returns the error that
// says how it ended, for the caller to throw.
async function revertFull(instance, revertTo, { failed, error, before, tag }) {
  instance.log.warn(
    t('{name}: release {releaseId} did not start ({error}); going back to {previous}', {
      name: instance.name,
      releaseId: failed,
      error: errorMessage(error),
      previous: revertTo,
    }),
    { instance: instance.name },
    'revert',
  );
  await instance.stopServer(t('rollback'), { graceful: false });
  try {
    await putBack(instance, revertTo, { before, tag });
    const engine = await engineOf(instance, revertTo);
    await instance.startServer(engine, t('rollback to {releaseId}', { releaseId: revertTo }));
  } catch (again) {
    instance.lastError = errorMessage(again);
    keepTrying(instance);
    return new HostError(
      t(
        'the new release did not start: {error}; the previous release {previous} did not start either: {again}',
        { error: errorMessage(error), previous: revertTo, again: errorMessage(again) },
      ),
      'revert-failed',
    );
  }
  return revertedError(
    instance,
    t('the new release did not start: {error}; went back to {previous}', {
      error: errorMessage(error),
      previous: revertTo,
    }),
    // the same release deployed again is not a release taken back
    revertTo === failed ? null : revertTo,
  );
}

// Makes the live folder that of the previous release again. When that cannot be done now, the
// attempts to start the server that follow install the release first.
async function putBack(instance, releaseId, { before, tag }) {
  const { resources, serverToml } = instance.paths;
  instance.installPending = true;
  instance.writeCurrent(releaseId);
  if (!before.usable) {
    await instance.installStopped(releaseId);
    return;
  }
  if (before.movedTo) {
    if (fs.existsSync(resources))
      await renameWithRetry(resources, instance.tmp(`failed-resources-${tag}`));
    await renameWithRetry(before.movedTo, resources);
  }
  writeFileAtomic(serverToml, before.toml ?? instance.effectiveToml(releaseId));
  instance.installPending = false;
}

function keepTrying(instance) {
  instance.wantRunning = true;
  instance.scheduleRecover(instance.host.options.backoffInitialMs);
}

function engineOf(instance, releaseId) {
  const { engine } = instance.readRelease(releaseId);
  return instance.host.engines.ensure(engine, { recheck: false });
}

async function switchHot(instance, targetId, { previousId, plan, engine }) {
  const tag = moveTag();
  const toRestart = instance.settings().loaded.filter((name) => plan.changed.includes(name));
  let swapBack;
  try {
    swapBack = await swapResources(instance, targetId, plan.changed, tag);
  } catch (error) {
    return switchFull(instance, targetId, {
      revertTo: previousId,
      engine,
      reasons: [
        t('a resource could not be swapped while running: {error}', {
          error: errorMessage(error),
        }),
      ],
    });
  }
  instance.writeCurrent(targetId);
  const changed = plan.changed.join(', ');
  instance.log.info(
    toRestart.length
      ? t('{name}: only resources changed ({changed}); restarting on the fly: {restart}', {
          name: instance.name,
          changed,
          restart: toRestart.join(', '),
        })
      : t('{name}: only resources changed ({changed}); none of them is loaded', {
          name: instance.name,
          changed,
        }),
    { instance: instance.name, releaseId: targetId, changed: plan.changed, restart: toRestart },
    'hot-restart',
  );
  try {
    return {
      mode: 'hot',
      restarted: await restartResources(instance, toRestart),
      reasons: [t('only resources changed: {resources}', { resources: changed })],
    };
  } catch (error) {
    throw await revertHot(instance, previousId, { error, swapBack, toRestart });
  }
}

// Puts the changed resources of a release in place of the live ones, one by one. Resolves a
// function that undoes it; when a folder cannot be moved, undoes what was moved and throws.
async function swapResources(instance, releaseId, names, tag) {
  const swapped = [];
  const swapBack = async () => {
    // half undone, the live folder is no release at all
    instance.installPending = true;
    for (const item of swapped.reverse()) {
      if (fs.existsSync(item.live))
        await renameWithRetry(item.live, instance.tmp(`failed-res-${item.name}-${tag}`));
      await renameWithRetry(item.old, item.live);
    }
    instance.installPending = false;
  };
  // windows will not rename a folder while a file in it is open
  const patient = { attempts: 16, delayMs: 250 };
  try {
    for (const name of names) {
      const staged = instance.tmp(`res-${name}-${tag}`);
      await instance.placeResources(releaseId, staged, name);
      const live = path.join(instance.paths.resources, name);
      const old = instance.tmp(`old-res-${name}-${tag}`);
      await renameWithRetry(live, old, patient);
      swapped.push({ name, live, old });
      await renameWithRetry(staged, live, patient);
    }
  } catch (error) {
    await swapBack();
    throw error;
  }
  return swapBack;
}

// Restarts one resource on the server console; resolves what became of its server part.
function restartOnConsole(instance, name) {
  return instance.proc.consoleCommand('restart', name, instance.host.options.consoleTimeoutMs);
}

async function restartResources(instance, names) {
  const { proc } = instance;
  const restarted = [];
  for (const name of names) {
    const part = await restartOnConsole(instance, name);
    instance.log.info(
      t('{name}: restart {resource}: server part {part}', {
        name: instance.name,
        resource: name,
        part,
      }),
      { instance: instance.name, resource: name, part },
      'resource-restarted',
    );
    if (part === 'failed') {
      const message = t('resource {resource} did not restart (server part failed)', {
        resource: name,
      });
      const reason = proc.failureOf(name);
      throw new HostError(reason ? `${message}: ${reason}` : message, 'restart-failed');
    }
    restarted.push({ name, part });
  }
  // a mode can still fall over in its first moments, or take the server down with it
  if (names.length) await sleep(instance.host.options.settleMs);
  if (proc.exited) throw proc.exitError();
  const down = instance.modeError();
  if (down) throw new HostError(down, 'mode-down');
  return restarted;
}

// Puts the previous resources back and restarts them, by a full restart when the server no
// longer answers. Returns the error that says how it ended, for the caller to throw.
async function revertHot(instance, previousId, { error, swapBack, toRestart }) {
  instance.log.warn(
    t('{name}: {error}; going back to {previous}', {
      name: instance.name,
      error: errorMessage(error),
      previous: previousId,
    }),
    { instance: instance.name },
    'revert',
  );
  instance.writeCurrent(previousId);
  try {
    await swapBack();
    await restartPrevious(instance, toRestart);
  } catch (again) {
    instance.log.warn(
      t(
        '{name}: the previous resources cannot be restarted on the fly ({error}); full restart for release {previous}',
        { name: instance.name, error: errorMessage(again), previous: previousId },
      ),
      { instance: instance.name },
      'revert',
    );
    try {
      await switchFull(instance, previousId, {
        revertTo: null,
        engine: await engineOf(instance, previousId),
        reasons: [t('rollback')],
        modeMustRun: false,
      });
    } catch (fatal) {
      // a server that runs again on the files it had is the previous release too
      if (!instance.isRunning()) {
        return new HostError(
          t('the resource restart failed: {error}; going back to {previous} failed too: {again}', {
            error: errorMessage(error),
            previous: previousId,
            again: errorMessage(fatal),
          }),
          'revert-failed',
        );
      }
    }
  }
  return revertedError(
    instance,
    t('the resource restart failed: {error}; went back to {previous}', {
      error: errorMessage(error),
      previous: previousId,
    }),
    previousId,
  );
}

async function restartPrevious(instance, names) {
  if (!instance.isRunning()) throw new HostError(t('the server is not running'), 'server-exit');
  for (const name of names) {
    if ((await restartOnConsole(instance, name)) === 'failed') {
      throw new HostError(
        t('resource {resource} of the previous release did not restart either', {
          resource: name,
        }),
        'restart-failed',
      );
    }
  }
  // a mode that fell over because of another resource does not come back with it
  const down = instance.modeError();
  if (down) throw new HostError(down, 'mode-down');
}
