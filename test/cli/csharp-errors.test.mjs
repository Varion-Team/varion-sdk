import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test, { after } from 'node:test';
import { buildCSharp, bundlePackages, compileErrors } from '../../src/cli/csharp.mjs';
import { cleanupTempDirs, tempDir, writeFiles } from './helpers.mjs';

after(cleanupTempDirs);

test('C# errors speak of a script, not of references, and explain a mistake once', () => {
  const root = tempDir();
  const file = path.join(root, 'Main.cs');
  writeFiles(root, {
    'Main.cs': 'using System.Text.Json;\nusing Newtonsoft.Json;\nPlaer player;\n',
  });
  const missing =
    'could not be found (are you missing a using directive or an assembly reference?)';
  const said = [
    `(1,19): error CS0234: The type or namespace name 'Json' does not exist in the namespace 'System.Text' (are you missing an assembly reference?)`,
    `(2,7): error CS0246: The type or namespace name 'Newtonsoft' ${missing}`,
    `(3,1): error CS0246: The type or namespace name 'Plaer' ${missing}`,
    `(4,1): error TransposeR0001: File I/O (System.IO.File) is not supported in the browser environment.`,
    `(5,5): error CS0128: A local variable or function named 'active' is already defined in this scope`,
    `(6,5): error CS0128: A local variable or function named 'Clear' is already defined in this scope`,
    `(7,5): error CS0161: 'Program.Half(int)': not all code paths return a value`,
  ].map((line) => `${file}${line} [C:\\mode\\VarionScript.csproj]\n`);
  // the compiler prints every error twice
  const errors = compileErrors([...said, ...said].join(''), [file]);
  assert.deepEqual(errors[1].location, { file, line: 2, column: 6 });
  assert.deepEqual(
    errors.map(({ text }) => text),
    [
      "CS0234: The type or namespace name 'Json' does not exist in the namespace 'System.Text'. C# scripts have only a part of .NET, and NuGet packages cannot be added. What to use instead: https://docs.varionmp.net/en/csharp",
      "CS0246: The type or namespace name 'Newtonsoft' could not be found (are you missing a using directive?)",
      "CS0246: The type or namespace name 'Plaer' could not be found (are you missing a using directive?)",
      'TransposeR0001: File I/O (System.IO.File) is not supported in C# scripts.',
      "CS0128: A local variable or function named 'active' is already defined in this scope. If two examples are pasted into one method, put each into its own and call it from Start.",
      "CS0128: A local variable or function named 'Clear' is already defined in this scope",
      "CS0161: 'Program.Half(int)': not all code paths return a value. Add a return, for example at the end of the method.",
    ],
  );

  const texts = (line) => compileErrors(line, [file]).map(({ text }) => text);
  assert.match(texts(said[1])[0], /What to use instead/);
  assert.doesNotMatch(texts(said[2])[0], /What to use instead/);
});

test('npm packages of a C# server script go into the script', async () => {
  const root = tempDir();
  const entry = path.join(root, 'src', 'server', 'Main.cs');
  const pack = (script, external) => bundlePackages(root, entry, script, external);
  const nothing = `require("node:os"); require('fs/promises'); require("./own.js"); varion.require("hud")`;
  const script = `require("@scope/tool/part")(); import("listed"); ${nothing}`;
  writeFiles(root, { 'package.json': '{ "dependencies": { "listed": "1.0.0" } }' });

  // a script without packages needs no esbuild
  assert.equal(await pack(nothing), nothing);
  assert.equal(await pack(script, ['@scope/tool', 'listed']), script);
  await assert.rejects(pack(script), {
    message:
      'The script uses npm packages, and esbuild puts them into the resource. The project does not have @scope/tool, listed, esbuild: run npm install @scope/tool esbuild',
  });

  writeFiles(root, {
    'node_modules/@scope/tool/part.js': '',
    'node_modules/esbuild/package.json': '{ "name": "esbuild", "version": "0.28.2" }',
    'node_modules/esbuild/index.js': `
      exports.build = async ({ stdin, external }) => {
        if (stdin.contents.includes('BROKEN')) throw new Error('Unexpected "BROKEN"');
        if (stdin.contents.includes('listed') && !external.includes('listed'))
          throw new Error('Could not resolve "listed"');
        return { outputFiles: [{ text: 'packed' }] };
      };
    `,
  });
  await assert.rejects(pack(script), { message: /does not have listed: run npm install$/ });
  assert.equal(await pack(script, ['listed']), 'packed');
  // with every package in place the words of esbuild are kept
  await assert.rejects(pack('require("@scope/tool"); BROKEN'), { message: 'Unexpected "BROKEN"' });
});

test('a C# build that may not write into its folder ends with the reason', async (t) => {
  const root = tempDir();
  const entry = path.join(root, 'src', 'server', 'Main.cs');
  writeFiles(root, { 'src/server/Main.cs': '' });
  const write = fs.writeFileSync;
  t.mock.method(fs, 'writeFileSync', (file, ...rest) => {
    if (path.basename(file) !== '.lock') return write(file, ...rest);
    throw Object.assign(new Error(`EPERM: open ${file}`), { code: 'EPERM' });
  });
  await assert.rejects(buildCSharp({ root, part: 'server', entry }), { message: /^EPERM: open/ });
});
