import fs from 'node:fs';
import path from 'node:path';
import { serverIndexClient } from '../../shared/server-index.mjs';
import { parseArgs } from '../args.mjs';
import { openProject } from '../prepare.mjs';
import {
  missingDeclarations,
  reportTypes,
  resolveDeclarations,
  writeProjectTypes,
} from '../project-types.mjs';

export async function run(argv, { output: root, cliDir, serverIndex = serverIndexClient() }) {
  const { options } = parseArgs(argv, {
    command: 'types',
    maxPositionals: 0,
    options: { json: 'boolean', cwd: 'string' },
    aliases: { C: 'cwd' },
  });
  const output = root.child('types');
  const project = openProject(options, output);
  const before = fs.readFileSync(path.join(project.root, 'varion.toml'), 'utf8');
  const { engine } = project.config;
  const index = engine.path ? null : await serverIndex.index(engine.channel, engine.version);
  const types = await resolveDeclarations({ engine, index, serverIndex, cliDir });
  if (!types) throw missingDeclarations(engine);
  reportTypes(output, writeProjectTypes(project.root, types, { before }));
  return 0;
}
