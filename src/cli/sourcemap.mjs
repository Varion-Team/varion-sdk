import path from 'node:path';
import { t } from '../i18n/index.mjs';
import { VarionError } from '../shared/errors.mjs';
import { readJson, toPosix } from '../shared/fs.mjs';

const BASE64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

export function decodeVlq(text) {
  const values = [];
  let value = 0;
  let shift = 0;
  for (const char of text) {
    const digit = BASE64.indexOf(char);
    if (digit < 0) {
      throw new VarionError(t('source map: "{char}" is not a base64 VLQ digit', { char }), {
        code: 'bad-source-map',
      });
    }
    value += (digit & 31) * 2 ** shift;
    if (digit & 32) {
      shift += 5;
      continue;
    }
    values.push(value % 2 ? -(value - 1) / 2 : value / 2);
    value = 0;
    shift = 0;
  }
  return values;
}

// The names in a map are URLs. A map of an older esbuild has them as they are, and there a % is
// only a %.
function sourcePath(name) {
  try {
    return decodeURIComponent(name);
  } catch {
    return name;
  }
}

// the lookup takes a 1-based line and a 0-based column, and answers 1-based ones
export function createSourceMapper(map, base) {
  const lines = [];
  let source = 0;
  let sourceLine = 0;
  let sourceColumn = 0;
  for (const group of String(map.mappings || '').split(';')) {
    const segments = [];
    let column = 0;
    for (const segment of group ? group.split(',') : []) {
      const values = decodeVlq(segment);
      column += values[0];
      if (values.length < 4) continue;
      source += values[1];
      sourceLine += values[2];
      sourceColumn += values[3];
      segments.push([column, source, sourceLine, sourceColumn]);
    }
    lines.push(segments);
  }
  return (line, column) => {
    const segments = lines[line - 1];
    if (!segments?.length) return null;
    let best = segments[0];
    for (const segment of segments) {
      if (segment[0] > column) break;
      best = segment;
    }
    const sourceName = map.sources?.[best[1]];
    if (!sourceName) return null;
    return {
      file: path.resolve(base, map.sourceRoot || '', sourcePath(sourceName)),
      line: best[2] + 1,
      column: best[3] + 1,
    };
  };
}

function loadSourceMap(file, base) {
  try {
    const map = readJson(file, null);
    return map ? createSourceMapper(map, base) : null;
  } catch {
    return null;
  }
}

// Puts a source file of the project where a line names a place in its bundle, and gives the first
// such place, unless it is in a package. `place` finds a place in the bundle and captures its line
// and column. The map is read for the first such line, and again after a reset.
export function bundleMapper({ mapFile, mapBase, root, place }) {
  let mapper;
  return {
    map(line) {
      let location;
      const text = line.replace(place, (whole, at, column) => {
        if (mapper === undefined) mapper = loadSourceMap(mapFile, mapBase);
        const hit = mapper?.(Number(at), Number(column || 1) - 1);
        if (!hit) return whole;
        const file = toPosix(path.relative(root, hit.file));
        if (!/^\.\.\/|node_modules/.test(file)) location ??= { ...hit, file };
        return `${file}:${hit.line}:${hit.column}`;
      });
      return { text, location };
    },
    reset() {
      mapper = undefined;
    },
  };
}
