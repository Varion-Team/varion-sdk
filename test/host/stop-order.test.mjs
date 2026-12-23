import assert from 'node:assert/strict';
import fs from 'node:fs';
import { describe, it } from 'node:test';
import { stopOrder } from '../../src/host/process.mjs';
import { readResourceSettings } from '../../src/host/servertoml.mjs';
import { hostFolder, modeFiles } from './fixtures/running-host.mjs';

const order = (names, deps = {}) => stopOrder(names, (name) => deps[name] ?? []);

describe('the order resources are stopped in', () => {
  it('is the reverse of the list when nothing depends on anything', () => {
    assert.deepEqual(order(['chat', 'bank', 'mode']), ['mode', 'bank', 'chat']);
    assert.deepEqual(order([]), []);
  });

  it('puts what uses a resource before that resource, wherever they are listed', () => {
    assert.deepEqual(order(['housing', 'database', 'mode'], { housing: ['database'] }), [
      'mode',
      'housing',
      'database',
    ]);
    // the game mode is last in the list, and something may use it as well
    assert.deepEqual(order(['shop', 'chat', 'mode'], { shop: ['mode'], mode: ['chat'] }), [
      'shop',
      'mode',
      'chat',
    ]);
    const chain = { a: ['b'], b: ['c'], c: ['d'] };
    assert.deepEqual(order(['a', 'b', 'c', 'd'], chain), ['a', 'b', 'c', 'd']);
  });

  it('takes a circle, a resource that names itself and one that is not there', () => {
    const deps = { a: ['b', 'database'], b: ['a'], c: ['c', 'nowhere'] };
    const stopped = order(['a', 'b', 'c', 'database'], deps);
    assert.deepEqual([...stopped].sort(), ['a', 'b', 'c', 'database']);
    assert.ok(stopped.indexOf('database') > stopped.indexOf('a'));
  });
});

describe('resource.toml as the host reads it', () => {
  it('has a type and deps at its top or in [resource], and not in [config]', () => {
    const text = [
      '# generated',
      'type = "csharp" # .NET',
      'deps = [',
      '  "database", # saves',
      "  'chat',",
      ']',
      '[config]',
      'type = "js"',
      'deps = "none"',
    ].join('\r\n');
    assert.deepEqual(readResourceSettings(text), { type: 'csharp', deps: ['database', 'chat'] });
    assert.deepEqual(readResourceSettings('[ resource ]\ntype = "js"\ndependencies = ["a"]\n'), {
      type: 'js',
      deps: ['a'],
    });
    assert.deepEqual(readResourceSettings('type = \n[[[\u0000deps = ["'), { type: '', deps: [] });
  });
});

it(
  'a host that stops asks the resources in the order of their deps',
  { timeout: 60_000, skip: process.platform !== 'win32' && 'SIGTERM stops the resources' },
  async () => {
    const folder = await hostFolder({ ports: 42_040 });
    try {
      folder.start();
      const status = await folder.deploy(
        folder.release({
          resources: modeFiles('v1', {
            'housing/resource.toml': 'type = "js"\ndeps = ["database"]\n',
            'database/resource.toml': 'type = "js"\n',
            'broken/resource.toml': 'deps = ["',
            'shop/resource.toml': 'deps = ["mode"]\n',
          }),
          // chat has no resource.toml at all
          toml: folder.toml({ resources: ['shop', 'housing', 'database', 'broken', 'chat'] }),
        }),
      );
      assert.equal(status.phase, 'active', status.error);
      const { logFile } = folder.instance().proc;
      await folder.stop();
      const stopped = [...fs.readFileSync(logFile, 'utf8').matchAll(/\[host\] stop (\S+) \(/g)];
      assert.deepEqual(
        stopped.map((match) => match[1]),
        ['shop', 'mode', 'chat', 'broken', 'housing', 'database'],
      );
    } finally {
      await folder.close();
    }
  },
);
