import { spawnSync } from 'node:child_process';
import path from 'node:path';
import sdk from '../../package.json' with { type: 'json' };
import { t } from '../i18n/index.mjs';
import { readJson } from '../shared/fs.mjs';
import { CliError } from './output.mjs';

export const SDK_REPOSITORY = sdk.repository.url;
const github = SDK_REPOSITORY.replace('git+https://github.com/', '').replace(/\.git$/, '');
const upstream = new Set([SDK_REPOSITORY, `github:${github}`, github]);

export function sdkSpec(sdkDir) {
  if (!sdkDir.split(path.sep).includes('node_modules')) {
    return `file:${path.resolve(sdkDir).split(path.sep).join('/')}`;
  }
  return `${SDK_REPOSITORY}#v${sdk.version}`;
}

export function newerThan(a, b) {
  const parts = (version) => version.split('.').map((part) => Number.parseInt(part, 10) || 0);
  const left = parts(a);
  const right = parts(b);
  for (let i = 0; i < Math.max(left.length, right.length); i++) {
    if ((left[i] || 0) !== (right[i] || 0)) return (left[i] || 0) > (right[i] || 0);
  }
  return false;
}

function releasedTags() {
  const git = spawnSync(
    'git',
    ['ls-remote', '--tags', '--refs', SDK_REPOSITORY.replace(/^git\+/, ''), 'refs/tags/v*'],
    {
      env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
      encoding: 'utf8',
      windowsHide: true,
      timeout: 30_000,
    },
  );
  if (git.status !== 0)
    throw new CliError(t('could not read SDK tags from Git; check Git and the connection'), {
      code: 'sdk_tags_unavailable',
      cause: git.error,
    });
  return git.stdout;
}

// New projects pin a release. Only an explicit upgrade advances that pin.
// Preserve custom repository URLs, branches and commit hashes.
export function upgradeSpec(spec, tags = releasedTags) {
  if (!spec || /^(file|link|workspace):/.test(spec)) return null;
  if (/^[\^~]?\d/.test(spec)) return '@varion/sdk@latest';
  const [repo, ref = '', extra] = spec.split('#');
  if (!upstream.has(repo) || extra !== undefined || (ref && !/^v\d+\.\d+\.\d+$/.test(ref)))
    return spec;
  let latest = ref.slice(1);
  for (const [, version] of tags().matchAll(/refs\/tags\/v(\d+\.\d+\.\d+)\r?$/gm)) {
    if (!latest || newerThan(version, latest)) latest = version;
  }
  if (!latest)
    throw new CliError(t('no published SDK tags found'), { code: 'sdk_tags_unavailable' });
  return `${SDK_REPOSITORY}#v${latest}`;
}

export function projectSdkSpec(root) {
  const pkg = readJson(path.join(root, 'package.json'), {});
  const spec = pkg?.devDependencies?.['@varion/sdk'] ?? pkg?.dependencies?.['@varion/sdk'];
  if (spec !== undefined && typeof spec !== 'string') {
    throw new CliError(t('expected a string for @varion/sdk in package.json'), {
      code: 'invalid_sdk_spec',
    });
  }
  return upgradeSpec(spec);
}
