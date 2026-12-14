import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import ts from 'typescript';
import { SDK_TYPE_FILES } from '../../src/shared/type-files.mjs';

// The generator can recover a member name without knowing its signature.
// Keep that diagnostic fallback out of published declarations. Dynamic event
// payloads and project-specific metadata still have explicit fallback types.
for (const name of SDK_TYPE_FILES) {
  test(`${name} has no untyped public members or catch-all constructors`, () => {
    const source = fs.readFileSync(new URL(`../../types/${name}`, import.meta.url), 'utf8');
    const file = ts.createSourceFile(name, source, ts.ScriptTarget.Latest);
    const missing = [];
    function inspect(node) {
      const field = ts.isPropertyDeclaration(node) || ts.isPropertySignature(node);
      const callable = ts.isMethodDeclaration(node) || ts.isMethodSignature(node) || ts.isFunctionDeclaration(node);
      const untyped = (field || callable) && node.type?.kind === ts.SyntaxKind.AnyKeyword;
      const wildcard = ts.isConstructorDeclaration(node) && node.parameters.some(
        (param) => param.dotDotDotToken && param.type && ts.isArrayTypeNode(param.type) &&
          param.type.elementType.kind === ts.SyntaxKind.AnyKeyword,
      );
      if (untyped || wildcard) {
        const { line } = file.getLineAndCharacterOfPosition(node.getStart(file));
        missing.push(`${name}:${line + 1} ${node.name?.getText(file) ?? 'constructor'}`);
      }
      ts.forEachChild(node, inspect);
    }
    inspect(file);
    assert.deepEqual(missing, []);
  });
}
