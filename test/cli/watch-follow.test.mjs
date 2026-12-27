import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import test, { after } from 'node:test';
import { startWatching } from '../../src/cli/commands/dev.mjs';
import { followGameLogs, followSlowHandlers } from '../../src/cli/follow.mjs';
import { createMemoryOutput } from '../../src/cli/output.mjs';
import { watchProject } from '../../src/cli/watch.mjs';
import { cleanupTempDirs, tempDir, writeFiles } from './helpers.mjs';

after(cleanupTempDirs);

async function until(condition, what, timeoutMs = 5000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const value = condition();
    if (value) return value;
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
  assert.fail(`timed out waiting for ${what}`);
}

test('a saved file reaches the watcher once, by its path in the project', async () => {
  const root = tempDir();
  writeFiles(root, { 'src/server/index.ts': '1', 'varion.toml': '' });
  const batches = [];
  const watcher = watchProject(
    root,
    [path.join(root, 'src'), path.join(root, 'varion.toml'), path.join(root, 'missing')],
    (files) => batches.push(files),
    { debounceMs: 60 },
  );
  try {
    fs.writeFileSync(path.join(root, 'src', 'server', 'index.ts'), '2');
    fs.writeFileSync(path.join(root, 'src', 'server', 'index.ts'), '3');
    // some systems also name the folder the file is in, and may split two saves in two batches
    await until(() => batches.flat().includes('src/server/index.ts'), 'the saved file');

    fs.writeFileSync(path.join(root, 'varion.toml'), '[project]');
    await until(() => batches.flat().includes('varion.toml'), 'the settings file');
    assert.ok(batches.flat().every((file) => !path.isAbsolute(file) && !file.includes('\\')));
  } finally {
    watcher.close();
  }
});

test('editor leftovers and folders of tools are not watched', async () => {
  const root = tempDir();
  writeFiles(root, { 'src/a.ts': '1' });
  const batches = [];
  const watcher = watchProject(root, [path.join(root, 'src')], (files) => batches.push(files), {
    debounceMs: 60,
  });
  try {
    writeFiles(root, {
      'src/node_modules/x/index.js': '',
      'src/.git/HEAD': '',
      'src/a.ts~': '',
      'src/a.ts.swp': '',
      'src/a.tmp': '',
      'src/b.ts': '2',
    });
    await until(() => batches.length, 'a batch');
    assert.deepEqual(
      batches.flat().filter((file) => file !== 'src'),
      ['src/b.ts'],
    );
  } finally {
    watcher.close();
  }
  const seen = batches.length;
  fs.writeFileSync(path.join(root, 'src', 'a.ts'), 'after close');
  await new Promise((resolve) => setTimeout(resolve, 200));
  assert.equal(batches.length, seen);
});

test('a deleted folder does not keep the later saves from being seen', async () => {
  const root = tempDir();
  writeFiles(root, { 'src/a.ts': '1', 'sounds/horn.ogg': '1' });
  const batches = [];
  const watcher = watchProject(
    root,
    [path.join(root, 'src'), path.join(root, 'sounds')],
    (files) => batches.push(files),
    { debounceMs: 60 },
  );
  try {
    fs.rmSync(path.join(root, 'sounds'), { recursive: true });
    await until(() => batches.length, 'the deleted folder');
    fs.writeFileSync(path.join(root, 'src', 'a.ts'), '2');
    await until(() => batches.flat().includes('src/a.ts'), 'the saved file');
  } finally {
    watcher.close();
  }
});

const deleted = (dir) => fs.rmSync(dir, { recursive: true });
const renamed = (dir) => fs.renameSync(dir, `${dir}-old`);
for (const [what, takeAway, slowly] of [
  ['is deleted and later made again', deleted, true],
  ['is deleted and made again at once', deleted],
  ['is renamed and replaced', renamed],
  ['is not there at the start', null],
])
  test(`a folder that ${what} is followed`, async () => {
    const root = tempDir();
    const dir = path.join(root, 'sounds');
    if (takeAway) writeFiles(root, { 'sounds/horn.ogg': '1' });
    const batches = [];
    const watcher = watchProject(root, [dir], (files) => batches.push(files), { debounceMs: 60 });
    const told = async (about) => {
      await until(() => batches.length, about);
      batches.length = 0;
    };
    try {
      takeAway?.(dir);
      if (slowly) await told('the folder that is gone');
      writeFiles(root, { 'sounds/bell.ogg': '1' });
      await told('the folder in its place');
      writeFiles(root, { 'sounds/siren.ogg': '1' });
      await until(() => batches.flat().includes('sounds/siren.ogg'), 'a file saved after that');
    } finally {
      watcher.close();
    }
  });

// A project under varion dev, with a server that gives these answers to its commands.
function watched(t, answers, { runs = true, json = true, ...options } = {}) {
  const root = tempDir();
  writeFiles(root, { 'src/server/index.ts': '1', 'src/client/index.ts': '1' });
  const output = createMemoryOutput({ json });
  const commands = [];
  const server = {
    mode: { runs, waits: false },
    resetSourceMap() {},
    async ask(command) {
      commands.push(command);
      return answers.shift();
    },
  };
  const builder = {
    watchDirs: () => [path.join(root, 'src')],
    partsFor: (file) => ['server', 'client'].filter((part) => file.startsWith(`src/${part}/`)),
    build: async () => ({ ok: true }),
  };
  const watcher = startWatching(
    { root, file: path.join(root, 'varion.toml'), config: { project: { name: 'city' } } },
    builder,
    server,
    output,
    null,
    {
      partRestart: true,
      // --env test --dotenv .env.test names one file twice
      dotenvFiles: ['.env', '.env.test', '.env.test'].map((name) => path.join(root, name)),
      ...options,
    },
  );
  t.after(() => watcher.close());
  return {
    output,
    server,
    commands,
    restarts: () =>
      output
        .events()
        .filter(({ type }) => type === 'restart')
        .map(({ command, state }) => ({ command, state })),
    save: (file) => writeFiles(root, { [file]: String(Math.random()) }),
  };
}

test('a save is a success only once the server has said so', async (t) => {
  const answer = Promise.withResolvers();
  const { save, commands, restarts } = watched(t, [answer.promise]);
  save('src/server/index.ts');
  await until(() => commands.length, 'the command');
  await new Promise((resolve) => setTimeout(resolve, 100));
  assert.deepEqual(restarts(), []);
  answer.resolve({ state: 'done' });
  await until(() => restarts().length, 'the answer');
  assert.deepEqual(restarts(), [{ command: 'restart-server city', state: 'done' }]);
});

test('a save starts a game mode that does not run, whatever part was changed', async (t) => {
  const { save, commands, restarts, server } = watched(
    t,
    [{ state: 'failed' }, { state: 'done' }],
    {
      runs: false,
    },
  );
  save('src/client/index.ts');
  await until(() => restarts().length === 1, 'the failure');
  server.mode.runs = true;
  save('src/client/index.ts');
  await until(() => restarts().length === 2, 'the restart');
  assert.deepEqual(commands, ['start city', 'restart-client city']);
  assert.deepEqual(
    restarts().map(({ state }) => state),
    ['failed', 'done'],
  );
});

test('an answer that takes long is waited for in the open', async (t) => {
  const answer = Promise.withResolvers();
  const { save, restarts } = watched(t, [answer.promise], { answerMs: 50 });
  save('src/server/index.ts');
  await until(() => restarts().length === 1, 'the word that there is no answer');
  answer.resolve({ state: 'done' });
  await until(() => restarts().length === 2, 'the late answer');
  assert.deepEqual(
    restarts().map(({ state }) => state),
    ['no-answer', 'done'],
  );
});

test('a refused and a failed save say what to do next', async (t) => {
  const { save, output, server } = watched(
    t,
    [{ state: 'refused', reason: 'no such folder' }, { state: 'failed' }, { state: 'failed' }],
    { json: false },
  );
  const said = (line) => until(() => output.lines.includes(line), line);
  save('src/client/index.ts');
  await said(
    '[dev] the server refused "restart-client city": no such folder. Fix the cause and save the file; if that does not help, restart varion dev',
  );
  save('src/server/index.ts');
  await said(
    '[dev] the server runs, but the game mode did not start: fix the error above and save the file',
  );
  // the resource it needs is copied at the start only
  server.mode.waits = true;
  save('src/server/index.ts');
  await said(
    '[dev] the server runs, but the game mode did not start: fix the error above and restart varion dev',
  );
});

test('a change of the values of the environment asks for a restart', async (t) => {
  const { save, output } = watched(t, []);
  const said = () =>
    output
      .events()
      .filter(({ type }) => type === 'warn')
      .map(({ text }) => text);
  // the first look at the files takes a moment
  await new Promise((resolve) => setTimeout(resolve, 200));
  save('.env');
  await until(() => said().length === 1, 'the word about .env');
  save('.env.test');
  await until(() => said().length === 2, 'the word about .env.test');
  assert.deepEqual(said(), [
    '.env changed: restart varion dev to apply the new values',
    '.env.test changed: restart varion dev to apply the new values',
  ]);
});

const SCRIPTS = 'varion_client_scripts.log';

function follow(dir, extra = {}) {
  const output = createMemoryOutput();
  const follower = followGameLogs({
    dir,
    output,
    root: dir,
    resourceName: 'city',
    mapFile: path.join(dir, 'missing.map'),
    mapBase: dir,
    intervalMs: 20,
    ...extra,
  });
  return { output, follower };
}

test('only what the game writes after the start is shown, and only the lines of modes', async () => {
  const dir = tempDir();
  fs.writeFileSync(path.join(dir, SCRIPTS), 'JS_LOG level=info resource=city old line\n');
  const { output, follower } = follow(dir);
  try {
    fs.appendFileSync(
      path.join(dir, SCRIPTS),
      [
        'JS_LOG level=info resource=city hello',
        'JS_LOG level=info resource=(core) chatter',
        'JS_LOG level=info resource=city NATIVE_CALL_TRACE x',
        'not a script line',
        '',
        'JS_LOG level=error resource=other boom',
        'JS_LOG level=warn resource=city half a li',
      ].join('\n'),
    );
    await until(() => output.events().length === 2, 'two lines');
    fs.appendFileSync(path.join(dir, SCRIPTS), 'ne\n');
    await until(() => output.events().length === 3, 'the line that was cut in two');
  } finally {
    follower.stop();
  }
  assert.deepEqual(
    output.events().map(({ source, level, resource, text }) => ({ source, level, resource, text })),
    [
      { source: 'game', level: 'info', resource: 'city', text: 'hello' },
      { source: 'game', level: 'error', resource: 'other', text: 'boom' },
      { source: 'game', level: 'warn', resource: 'city', text: 'half a line' },
    ],
  );
});

test('errors and crashes of the game are shown whole, and a new log is read from its start', async () => {
  const dir = tempDir();
  fs.writeFileSync(path.join(dir, 'varion_crash.log'), 'an old crash that is long enough\n');
  const { output, follower } = follow(dir);
  try {
    fs.writeFileSync(path.join(dir, 'varion_game_error.log'), 'script error\n');
    // shorter than what was there: the game started a new log
    fs.writeFileSync(path.join(dir, 'varion_crash.log'), 'new crash\n');
    await until(() => output.events().length === 2, 'both lines');
  } finally {
    follower.stop();
  }
  const events = output.events().map(({ source, level, text }) => ({ source, level, text }));
  assert.deepEqual(
    events.sort((a, b) => a.source.localeCompare(b.source)),
    [
      { source: 'crash', level: 'error', text: 'new crash' },
      { source: 'game-error', level: 'error', text: 'script error' },
    ],
  );
});

test('a place in the client bundle is shown as it stands when there is no source map', async () => {
  const dir = tempDir();
  const { output, follower } = follow(dir);
  try {
    fs.writeFileSync(
      path.join(dir, SCRIPTS),
      'JS_LOG level=error resource=city TypeError at client/index.js:12:5\n',
    );
    await until(() => output.events().length === 1, 'the line');
    follower.resetSourceMap();
  } finally {
    follower.stop();
  }
  assert.equal(output.events()[0].text, 'TypeError at client/index.js:12:5');
});

test('a place in the client bundle becomes the source, by the map of the latest build', async () => {
  const dir = tempDir();
  const mapFile = path.join(dir, 'client.js.map');
  // the first character of the bundle comes from the given line of src/client/index.ts
  const mapped = (line) =>
    fs.writeFileSync(
      mapFile,
      JSON.stringify({ version: 3, sources: ['src/client/index.ts'], mappings: `AA${line}A` }),
    );
  mapped('C');
  const { output, follower } = follow(dir, { mapFile });
  const crash = () =>
    fs.appendFileSync(
      path.join(dir, SCRIPTS),
      'JS_LOG level=error resource=city TypeError at client/index.js:1:1\n',
    );
  try {
    crash();
    await until(() => output.events().length === 1, 'the first place');
    mapped('E');
    follower.resetSourceMap();
    crash();
    await until(() => output.events().length === 2, 'the second place');
  } finally {
    follower.stop();
  }
  assert.deepEqual(
    output.events().map(({ text, location }) => ({ text, line: location.line })),
    [
      { text: 'TypeError at src/client/index.ts:2:1', line: 2 },
      { text: 'TypeError at src/client/index.ts:3:1', line: 3 },
    ],
  );
});

test('a source with letters and signs that a map writes as a URL keeps its own name', async () => {
  const dir = tempDir();
  const mapFile = path.join(dir, 'client.js.map');
  const { output, follower } = follow(dir, { mapFile });
  const shown = async (source) => {
    fs.writeFileSync(mapFile, JSON.stringify({ version: 3, sources: [source], mappings: 'AACA' }));
    follower.resetSourceMap();
    const before = output.events().length;
    fs.appendFileSync(
      path.join(dir, SCRIPTS),
      'JS_LOG level=error resource=city at open (client/index.js:1:1)\n',
    );
    await until(() => output.events().length > before, source);
    const { text, location } = output.events().at(-1);
    return { text, file: location.file };
  };
  try {
    const file = 'src/client/мой-дом (1)/худ.ts';
    // a map of an older esbuild has the names as they are
    for (const source of [encodeURI(file).replace('(1)', '%281%29'), file])
      assert.deepEqual(await shown(source), { text: `at open (${file}:2:1)`, file });
    assert.equal((await shown('src/client/100%.ts')).file, 'src/client/100%.ts');
  } finally {
    follower.stop();
  }
});

async function serverInfo(answers) {
  let hit = 0;
  const server = http.createServer((request, response) => {
    const body = answers[Math.min(hit++, answers.length - 1)];
    response.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify(body));
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  return { port: server.address().port, close: () => new Promise((done) => server.close(done)) };
}

test('slow handlers are reported by how many slow calls were added since the last look', async () => {
  const slow = (slowCalls, peakMicros = 40_000) => ({
    worldSync: {
      slowResourceThresholdMicros: 25_000,
      slowResources: [{ resource: 'city', slowCalls, peakMicros, slowestCallback: 'onTick' }],
    },
  });
  // 3 slow calls, the same again, then a restart of the resource that counts from zero
  const info = await serverInfo([slow(3), slow(3), slow(1, 90_000), {}]);
  const output = createMemoryOutput();
  const follower = followSlowHandlers({ port: info.port, output, intervalMs: 20 });
  try {
    await until(() => output.events().length === 2, 'two reports');
    await new Promise((resolve) => setTimeout(resolve, 80));
  } finally {
    follower.stop();
    await info.close();
  }
  assert.deepEqual(
    output.events().map(({ type, time: _time, ...rest }) => ({ type, ...rest })),
    [
      { type: 'slow', resource: 'city', callback: 'onTick', added: 3, peakMs: 40, thresholdMs: 25 },
      { type: 'slow', resource: 'city', callback: 'onTick', added: 1, peakMs: 90, thresholdMs: 25 },
    ],
  );
});

test('a server that does not answer is not an error for the watcher of slow handlers', async () => {
  const info = await serverInfo([{}]);
  await info.close();
  const output = createMemoryOutput();
  const follower = followSlowHandlers({ port: info.port, output, intervalMs: 20 });
  await new Promise((resolve) => setTimeout(resolve, 100));
  follower.stop();
  assert.deepEqual(output.lines, []);
});

test('a line of the game that names a source file of the project carries its place', async () => {
  const dir = tempDir();
  const { output, follower } = follow(dir);
  try {
    fs.writeFileSync(
      path.join(dir, SCRIPTS),
      [
        'JS_LOG level=error resource=city TypeError: x is not a function at src/client/hud.ts:3:9',
        'JS_LOG level=info resource=city no place in this one',
        '',
      ].join('\n'),
    );
    await until(() => output.events().length === 2, 'both lines');
  } finally {
    follower.stop();
  }
  const [withPlace, without] = output.events();
  assert.deepEqual(withPlace.location, { file: 'src/client/hud.ts', line: 3, column: 9 });
  assert.equal(without.location, undefined);
});
