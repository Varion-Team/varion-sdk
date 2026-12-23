// Bind the actual SDK snapshot. External declarations disappear at compile time.
// Keep names, overloads and event arity in sync for both sides of the resource.
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const nameOf = (raw) => {
  const name = raw.replace(/[^a-zA-Z0-9_]/g, (c) => 'Char' + c.codePointAt(0));
  if (name === 'Object') return 'GameObject';
  if (/^\d/.test(name)) return 'Value' + name;
  return name[0].toUpperCase() + name.slice(1);
};
const has = (node, kind) => node.modifiers?.some((m) => m.kind === kind);
const required = (p) => !p.questionToken && !p.dotDotDotToken;
// Declaration snapshots describe handles structurally, without extends clauses.
// Only the common API handle classes are conversion targets. Unrelated handles
// can happen to have identical shapes (e.g. timers), but aren't interchangeable.
const handleBases = [
  'BaseObject',
  'WorldObject',
  'Entity',
  'Blip',
  'ColShape',
  'Colshape',
  'AudioOutput',
];
const vehicleKinds = ['Vehicle', 'NativeVehicle', 'VehicleRef'];
function handleConversions(root, side) {
  const file = path.join(root, 'types', 'varion-' + side + '.d.ts');
  const program = ts.createProgram([file], {
    noEmit: true,
    types: [],
    strict: true,
    target: ts.ScriptTarget.Latest,
  });
  const checker = program.getTypeChecker();
  const classes = new Map(
    program
      .getSourceFile(file)
      .statements.filter(ts.isClassDeclaration)
      .map((node) => [node.name.text, checker.getTypeAtLocation(node)]),
  );
  const result = new Map();
  for (const [source, shape] of classes) {
    const targets = handleBases.filter(
      (base) =>
        source !== base &&
        classes.has(base) &&
        checker.isTypeAssignableTo(shape, classes.get(base)),
    );
    if (source === 'Vehicle' || source === 'NativeVehicle') targets.push('VehicleRef');
    result.set(nameOf(source), targets);
  }
  // A vehicle from getByID can also be native. Expose only the conversions
  // that are valid for both kinds (never enable an unsafe attachTo).
  if (classes.has('NativeVehicle')) {
    const shared = result
      .get('Vehicle')
      .filter((base) => base !== 'VehicleRef' && result.get('NativeVehicle').includes(base));
    result.set('VehicleRef', shared);
  }
  return result;
}
// The compiler binds a call with a dynamic argument only when one method has that
// many parameters. Otherwise it emits the C# name, which no JS object has.
const common = (a, b) => {
  if (a === b) return a;
  return [a, b].every((t) => vehicleKinds.includes(t)) ? 'VehicleRef' : 'object';
};
const overloadKey = (types) => types.join(',').replace(/\bdynamic\b/g, 'object');
const delegate = (args, ret) => {
  if (args.length > 16) return 'Delegate';
  if (ret !== 'void') return 'Func<' + [...args, ret].join(', ') + '>';
  return args.length ? 'Action<' + args.join(', ') + '>' : 'Action';
};
function read(root, side) {
  const file = 'varion-' + side + '.d.ts';
  const unit = ts.createSourceFile(
    file,
    fs.readFileSync(path.join(root, 'types', file), 'utf8'),
    ts.ScriptTarget.Latest,
    true,
  );
  if (unit.parseDiagnostics.length) throw Error('Cannot parse ' + file);
  return side === 'natives' ? unit.statements[0].body.statements : unit.statements;
}
function generate(root, side) {
  const native = side === 'natives';
  const conversions = native ? new Map() : handleConversions(root, side);
  const nodes = read(root, native ? 'client' : side);
  const vars = new Map(
    nodes
      .filter(ts.isVariableStatement)
      .flatMap((n) => n.declarationList.declarations.map((d) => [d.name.text, d.type])),
  );
  const classes = new Map(nodes.filter(ts.isClassDeclaration).map((n) => [n.name.text, n]));
  const handles = nodes.filter(
    (n) => ts.isInterfaceDeclaration(n) && n.name.text === 'VarionEventHandle',
  );
  const top = 'Program.RuntimeApi';
  const plain = top + '.csPlain';
  const classNames = new Set([...classes.keys()].map(nameOf));
  const lines = [
    '// Generated from the VARION TypeScript declarations. Run npm run types:sync to refresh.',
    'using System;',
    'using Transpose;',
    '',
    'namespace Varion',
    '{',
  ];
  const emit = (code) => lines.push('        ' + code);
  const attribute = (code) => 'Template(' + JSON.stringify(code) + ')';

  // Structural inputs (options, custom metadata, vector literals) accept anonymous
  // objects. Keep arbitrary JS values and promises dynamic on the way back.
  function type(node, input = false, owner = '') {
    const fallback = input ? 'object' : 'dynamic';
    if (!node) return fallback;
    if (ts.isParenthesizedTypeNode(node)) return type(node.type, input, owner);
    if (ts.isTypeOperatorNode(node) && node.operator === ts.SyntaxKind.ReadonlyKeyword)
      return type(node.type, input, owner);
    if (ts.isUnionTypeNode(node)) {
      const members = node.types.filter((t) => !['null', 'undefined'].includes(t.getText()));
      const types = [...new Set(members.map((t) => type(t, input, owner)))];
      if (
        types.length === 1 &&
        (members.length === node.types.length || !['double', 'bool'].includes(types[0]))
      )
        return types[0];
      if (!input && types.length === 2 && types.every((t) => vehicleKinds.includes(t)))
        return 'VehicleRef';
      return fallback;
    }
    if (ts.isLiteralTypeNode(node)) {
      if (ts.isStringLiteral(node.literal)) return 'string';
      if (ts.isNumericLiteral(node.literal)) return 'double';
      if (['true', 'false'].includes(node.getText())) return 'bool';
    }
    if (ts.isArrayTypeNode(node)) return type(node.elementType, input, owner) + '[]';
    if (ts.isFunctionTypeNode(node)) {
      const args = node.parameters.filter((p) => p.name.text !== 'this');
      if (args.some((p) => p.dotDotDotToken)) return 'Delegate';
      return delegate(
        args
          .filter((p) => p.type?.kind !== ts.SyntaxKind.UndefinedKeyword)
          .map((p) => type(p.type)),
        type(node.type),
      );
    }
    if (ts.isTypeReferenceNode(node)) {
      const raw = node.typeName.getText();
      if (classes.has(raw) || raw === 'VarionEventHandle') return nameOf(raw);
      // The client describes native vehicles with an interface.
      if (raw === 'NativeVehicle' && !input) return 'VehicleRef';
      if (['Array', 'ReadonlyArray'].includes(raw))
        return type(node.typeArguments?.[0], input, owner) + '[]';
      if (raw === 'VarionEventHandler') return 'Delegate';
      if (raw === 'VarionEventName') return 'string';
      if (
        node.parent?.parent?.typeParameters?.some(
          (t) =>
            t.name.text === raw && ['string', 'VarionEventName'].includes(t.constraint?.getText()),
        )
      )
        return 'string';
    }
    switch (node.kind) {
      case ts.SyntaxKind.NumberKeyword:
        return 'double';
      case ts.SyntaxKind.BooleanKeyword:
        return 'bool';
      case ts.SyntaxKind.StringKeyword:
        return 'string';
      case ts.SyntaxKind.VoidKeyword:
        return 'void';
      case ts.SyntaxKind.ThisType:
        return owner || fallback;
      default:
        return fallback;
    }
  }
  // What a script can use before it knows which kind of vehicle it has.
  function sharedVehicleMembers() {
    const own = new Map(classes.get('Vehicle').members.map((m) => [m.name?.text, m]));
    const kind = classes.get('NativeVehicle');
    if (kind) {
      const native = new Map(
        kind.members.filter(ts.isPropertyDeclaration).map((m) => [m.name.text, m.type.getText()]),
      );
      return [...own.values()].filter(
        (m) =>
          ts.isPropertyDeclaration(m) &&
          !has(m, ts.SyntaxKind.StaticKeyword) &&
          has(m, ts.SyntaxKind.ReadonlyKeyword) &&
          native.get(m.name.text) === m.type.getText(),
      );
    }
    return nodes
      .filter((n) => ts.isInterfaceDeclaration(n) && /^Native(Entity|Vehicle)$/.test(n.name.text))
      .flatMap((n) => [...n.members])
      .filter(
        (m) => own.has(m.name.text) && !has(own.get(m.name.text), ts.SyntaxKind.StaticKeyword),
      )
      .filter(
        (m, i, all) =>
          ts.isMethodSignature(m) || all.findIndex((x) => x.name.text === m.name.text) === i,
      );
  }
  function block(name, jsName, members, isStatic = false) {
    const header = jsName ? '[External, Name("' + jsName + '")]' : '[External]';
    lines.push(
      '    ' + header,
      '    public ' + (isStatic ? 'static ' : '') + 'class ' + name,
      '    {',
    );
    const seen = new Set(),
      props = new Set(),
      methods = new Map(),
      jsKeys = new Set(members.map((m) => m.name?.text));
    const flags = (member) =>
      (isStatic || has(member, ts.SyntaxKind.StaticKeyword) ? 'static ' : '') + 'extern ';
    if (
      !isStatic &&
      !members.some((m) => ts.isConstructorDeclaration(m) && !has(m, ts.SyntaxKind.PrivateKeyword))
    ) {
      emit('private extern ' + name + '();');
    }
    // Keep the original JS handle, including its identity and prototype.
    for (const target of conversions.get(name) ?? []) {
      emit(`[Template("{0}")] public static extern implicit operator ${target}(${name} value);`);
    }
    if (name === 'VehicleRef')
      emit('[Template("{0}")] public static extern explicit operator Vehicle(VehicleRef value);');
    const setters = new Map(
      members.filter(ts.isSetAccessorDeclaration).map((m) => [m.name.text, m.parameters[0].type]),
    );
    for (const member of members) {
      if (has(member, ts.SyntaxKind.PrivateKeyword) || ts.isSetAccessorDeclaration(member))
        continue;
      const ctor = ts.isConstructorDeclaration(member);
      if (
        member.name &&
        ts.isComputedPropertyName(member.name) &&
        member.name.getText() === '[Symbol.hasInstance]'
      ) {
        emit(
          '[Template("({0} instanceof ' +
            jsName +
            ')")] public static extern bool HasInstance(object value);',
        );
        continue;
      }
      if (!ctor && member.name?.text == null)
        throw Error('Unsupported member in ' + name + ': ' + member.getText().slice(0, 75));
      const raw = member.name?.text;
      const mapped = ctor ? name : nameOf(raw);
      const cs =
        !ctor && mapped === name
          ? mapped + 'Value'
          : raw === mapped &&
              jsKeys.has(raw[0].toLowerCase() + raw.slice(1)) &&
              raw[0] !== raw[0].toLowerCase()
            ? mapped + 'Type'
            : mapped;
      const attr = 'Name(' + JSON.stringify(raw) + ')';
      if (
        ts.isPropertyDeclaration(member) ||
        ts.isPropertySignature(member) ||
        ts.isGetAccessorDeclaration(member)
      ) {
        if (isStatic && !/^[a-zA-Z_]\w*$/.test(raw) && ts.isLiteralTypeNode(member.type)) {
          emit(
            'public const ' + type(member.type) + ' ' + cs + ' = ' + member.type.getText() + ';',
          );
          continue;
        }
        if (props.has(cs)) throw Error('Duplicate property ' + name + '.' + cs);
        props.add(cs);
        // Key and KeyCode also contain punctuation. A Name attribute would
        // produce invalid dot access for keys such as "-" or "\\".
        if (isStatic && !/^[a-zA-Z_]\w*$/.test(raw)) {
          const access = JSON.stringify(jsName + '[' + JSON.stringify(raw) + ']');
          emit(
            'public static extern ' +
              type(member.type) +
              ' ' +
              cs +
              ' { [Template(' +
              access +
              ')] get; }',
          );
          continue;
        }
        const setter = setters.get(raw);
        const canSet = ts.isGetAccessorDeclaration(member)
          ? !!setter
          : (!isStatic || name === 'Voice') && !has(member, ts.SyntaxKind.ReadonlyKeyword);
        // A setter often accepts more than the getter returns. Keep an API class
        // typed: members of a dynamic value are not mapped, so Pos.X would be undefined.
        const read = type(member.type, false, name);
        const value =
          setter && setter.getText() !== member.type.getText() && !classNames.has(read)
            ? 'dynamic'
            : read;
        emit(
          '[' +
            attr +
            '] public ' +
            flags(member) +
            value +
            ' ' +
            cs +
            ' { get;' +
            (canSet
              ? value === 'dynamic'
                ? ' [' +
                  attribute((isStatic ? jsName : '{this}') + '.' + raw + ' = ' + plain + '({0})') +
                  '] set;'
                : ' set;'
              : '') +
            ' }',
        );
        continue;
      }
      const args = member.parameters.filter((p) => p.name.text !== 'this');
      const rest = args.at(-1)?.dotDotDotToken;
      const params = args.map((p) => (p.dotDotDotToken ? 'object[]' : type(p.type, true, name)));
      const names = args.map((p, i) => '@' + (p.name.text || 'arg' + i));
      const target = isStatic || has(member, ts.SyntaxKind.StaticKeyword) ? jsName : '{this}';
      const decl = (count) =>
        params
          .slice(0, count)
          .map((t, i) => (args[i].dotDotDotToken ? 'params ' : '') + t + ' ' + names[i])
          .join(', ');
      if (ctor) {
        for (let len = args.length; len >= 0; len--) {
          const key = overloadKey(params.slice(0, len));
          if (!seen.has(key)) emit('public ' + flags(member) + cs + '(' + decl(len) + ');');
          seen.add(key);
          if (!len || required(args[len - 1])) break;
        }
        continue;
      }
      const ret = type(member.type, false, name);
      if (rest && params[0] !== 'Delegate') {
        // A delegate keeps the C# meaning of params: an int[] stays one value.
        const call = cs + 'Call';
        const get = attribute(top + '.csSend(' + target + ", '" + raw + "')");
        const code = [
          'public delegate ' + ret + ' ' + call + '(' + decl(args.length) + ');',
          'public ' + flags(member) + call + ' ' + cs + ' { [' + get + '] get; }',
        ];
        if (!props.has(cs)) code.forEach(emit);
        else if (!code.every((line) => lines.includes('        ' + line)))
          throw Error('Different overloads of ' + name + '.' + cs);
        props.add(cs);
        continue;
      }
      // Omit optional arguments completely. Passing null changes JS defaults.
      for (let len = args.length; len >= 0; len--) {
        // With no values the params form already covers the shorter one.
        if (!rest || len !== args.length - 1) {
          const key = cs + '/' + len;
          const known = methods.get(key);
          if (!known) {
            methods.set(key, {
              cs,
              raw,
              target,
              ret,
              flags: flags(member),
              params: params.slice(0, len),
              names: names.slice(0, len),
              rest: rest && len === args.length,
            });
          } else {
            known.params = known.params.map((t, i) => common(t, params[i]));
            if (known.ret !== ret) known.ret = 'dynamic';
          }
        }
        if (!len || (required(args[len - 1]) && !args[len - 1].dotDotDotToken)) break;
        if (args[len - 1].dotDotDotToken && !args[len - 2]?.questionToken) break;
      }
    }
    for (const m of methods.values()) {
      const values = m.rest ? m.params.slice(0, -1) : m.params;
      const slots = values.map((t, i) =>
        t === 'object' ? plain + '({' + i + '})' : '{' + i + '}',
      );
      const rpc = name === 'Api' && (m.raw === 'onRpc' || m.raw === 'offRpc');
      if (name === 'GameConsole' && m.raw === 'addCommand')
        slots[1] = top + '.csHandler(' + slots[1] + ')';
      const direct = m.rest || !(rpc || slots.some((slot) => slot.startsWith(top)));
      const code = m.target + '.' + m.raw + '(' + slots.join(', ') + ')';
      const list = m.params.map(
        (t, i) => (m.rest && i === values.length ? 'params ' : '') + t + ' ' + m.names[i],
      );
      emit(
        '[' +
          (direct ? 'Name(' + JSON.stringify(m.raw) + ')' : attribute(code)) +
          (m.rest ? ', ExpandParams' : '') +
          '] public ' +
          m.flags +
          m.ret +
          ' ' +
          m.cs +
          '(' +
          list.join(', ') +
          ');',
      );
    }
    lines.push('    }', '');
  }
  if (native) {
    block('Natives', top + '.natives', read(root, side).filter(ts.isFunctionDeclaration), true);
  } else {
    block('Api', top, vars.get('varion').members, true);
    for (const [key, shape] of vars) {
      if (['varion', 'natives'].includes(key)) continue;
      // Scripts also open System, so a class named Console would be ambiguous.
      const title = key === 'console' ? 'GameConsole' : nameOf(key);
      block(title, top + '.' + key, shape.members, true);
    }
    for (const [key, shape] of classes) {
      const js = key.startsWith('Utils') ? 'Utils.' + key.slice(5) : key;
      block(nameOf(key), top + '.' + js, shape.members);
    }
    // Neither is a class in the API. Lists and dictionaries still need a JS name
    // that exists at run time, and every handle is an Object.
    for (const node of handles) block(node.name.text, 'Object', node.members);
    block('VehicleRef', 'Object', sharedVehicleMembers());
    const events = nodes.find((x) => x.name?.text === 'VarionEvents');
    lines.push('    [External]', '    public static class Events', '    {');
    for (const event of events.members) {
      const args = event.parameters.map((p) => type(p.type));
      const rest = event.parameters.findIndex((p) => p.dotDotDotToken);
      const handler = rest < 0 ? '{0}' : top + '.csRest({0}, ' + rest + ')';
      const results = event.type
        .getText()
        .split(' | ')
        .map((x) => (x === 'number' ? 'double' : x === 'boolean' ? 'bool' : x));
      for (const verb of ['on', 'once', 'off']) {
        const call = top + '.' + verb + "('" + event.name.text + "', " + handler + ')';
        const ret = verb === 'off' ? 'void' : 'VarionEventHandle';
        for (const result of results)
          emit(
            '[Template("' +
              call +
              '")] public static extern ' +
              ret +
              ' ' +
              nameOf(verb) +
              nameOf(event.name.text) +
              '(' +
              delegate(args, result) +
              ' handler);',
          );
      }
    }
    lines.push('    }', '');
  }
  return [...lines, '}', ''].join('\n');
}

export function syncCSharpApi(root, check) {
  const dir = path.join(root, 'templates', 'csharp', 'api');
  if (!check) fs.mkdirSync(dir, { recursive: true });
  for (const side of ['server', 'client', 'natives']) {
    const file = path.join(dir, side + '.cs');
    const content = generate(root, side);
    if (check) {
      if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n') !== content)
        throw Error('Stale ' + side + ' C# bindings. Run npm run types:sync.');
    } else fs.writeFileSync(file, content);
  }
}
