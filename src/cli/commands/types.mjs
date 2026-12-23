import fs from 'node:fs';
import path from 'node:path';
import { t } from '../../i18n/index.mjs';
import { serverIndexClient } from '../../shared/server-index.mjs';
import { parseArgs } from '../args.mjs';
import { isCSharp } from '../csharp.mjs';
import { openProject } from '../prepare.mjs';
import {
  missingDeclarations,
  reportTypes,
  resolveDeclarations,
  writeProjectTypes,
} from '../project-types.mjs';

// The declarations are for JavaScript and TypeScript: a mode of only C# parts has none.
export function onlyCSharp({ root, config }) {
  const { build } = config;
  const entries = [build.server, build.client, build.ui].filter(
    (entry) => entry && (isCSharp(entry) || fs.existsSync(path.resolve(root, entry))),
  );
  return build.kind === 'standard' && entries.length > 0 && entries.every(isCSharp);
}

export async function run(argv, { output: root, cliDir, serverIndex = serverIndexClient() }) {
  const { options } = parseArgs(argv, {
    command: 'types',
    maxPositionals: 0,
    options: { json: 'boolean', cwd: 'string' },
    aliases: { C: 'cwd' },
  });
  const output = root.child('types');
  const project = openProject(options, output);
  if (onlyCSharp(project)) {
    output.info(t('the mode is written in C#: it needs no TypeScript declarations'));
    return 0;
  }
  const before = fs.readFileSync(path.join(project.root, 'varion.toml'), 'utf8');
  const { engine } = project.config;
  const index = engine.path ? null : await serverIndex.index(engine.channel, engine.version);
  const types = await resolveDeclarations({ engine, index, serverIndex, cliDir });
  if (!types) throw missingDeclarations(engine);
  reportTypes(output, writeProjectTypes(project.root, types, { before }));
  return 0;
}
