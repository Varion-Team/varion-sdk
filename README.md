# VARION SDK

Build TypeScript or C# game modes for [VARION](https://varionmp.net). The default TypeScript
project includes a server script, a game client and a web UI. The chat example shows how they
exchange typed events.

## Start a local server

On Windows, install Git, a [supported version of Node.js](package.json) and the
[VARION CLI](https://varionmp.net/docs/getting-started/install-sdk). Open a terminal in your projects folder.

```sh
varion new my-mode --no-git --port 7900
cd my-mode
npm run check
npm run dev
```

This example skips Git initialization and uses ports 7900 (game) and 7901 (HTTP).
The terminal prints the [connection address](https://varionmp.net/docs/getting-started/first-server).
To add MariaDB, include `--db` when you create the project.

## Start with C# Script

Install the .NET 10 SDK on the build machine. Add `--csharp` to `varion new` to create
[server](templates/csharp/server.cs) and [client](templates/csharp/client.cs) entry points.
Add `--db` for the MariaDB visit counter. The first build restores the compiler from NuGet.

Use `npm run check` to compile both sides. Open the generated projects in
`.varion/csharp/server` and `.varion/csharp/client` for editor completion. Edit the
`Main.cs` files under `src`. The CLI regenerates the files under `.varion`.

Use `using Varion;` for `Api`, `Events`, `Player`, `Vehicle` and the client-side `Natives`.
`Events.OnPlayerReady` receives a typed player. Pass the same delegate to
`Events.OffPlayerReady` to unsubscribe. For custom payloads, use an explicit delegate
such as `Action<Player, double>`. The dynamic `varion` argument also accepts extensions
whose names are checked only at runtime. Members of a `dynamic` value keep their JavaScript
names, for example `varion.Player.all`.

An event argument is one value, including `int[]` or `List<T>`. Only an `object[]` is spread
into separate arguments, so wrap it in `new object[] { list }` to send it as a list. Enums and
`char` arrive as numbers, dictionaries as objects and other collections as arrays.

`Player.Vehicle` and `Vehicle.GetByID` can return a vehicle that a game script created. They
have the type `VehicleRef` with the members both kinds share. Cast it to `Vehicle` for the rest.
Console commands are in `GameConsole`, because `Console` belongs to .NET.

The compiler has a few limits. Use `&&` and `||` with `bool`, since `&`, `|` and `^` return a
number. A payload field named after a JavaScript keyword, such as `@default`, arrives with a
`$` prefix. A top-level class cannot reuse a JavaScript name such as `Error` or `Array`.

Use `await` with C# `try` and `catch` for RPC errors. For a raw JavaScript promise stored as
`object`, use `JsPromise.Catch` and `JsPromise.Finally`. An RPC handler can return a
`Task<T>`. The caller receives a JavaScript promise.

A C# page is `src/ui/Main.cs` beside an `index.html` that loads `./index.js`. The build copies
the styles, scripts, images, fonts and media of that folder into the resource.

The compiler emits JavaScript for the same hosts used by TypeScript. Players receive
the compiled client script. Libraries that depend on the CLR require a separate server
DLL resource and the server's .NET host. The game client does not load server DLLs.

## Where to start editing

- [Server](templates/mode/src/server/index.ts) validates messages and broadcasts chat lines.
- [Client](templates/mode/src/client/index.ts) handles input and sends updates to the [web UI](templates/mode/src/ui/main.ts).
- [Shared events](templates/mode/src/shared/events.ts) define the payloads for all three.

The installed CLI pins its SDK tag in `package.json`. A local checkout uses a file dependency.
The engine version lives in `varion.toml`. Run `varion upgrade` from the project folder to
[update the SDK and engine](https://varionmp.net/docs/getting-started/install-sdk).

## Working on the SDK

`npm test` verifies the [bundled declarations](types/engine.json) before running the test suite.
If you have the engine checked out in `../varion-engine`, it also compares the two sets of files.
After regenerating declarations in the engine, run `npm run types:sync` in the SDK to copy them.
This also regenerates the C# bindings. Set `VARION_TEST_CSHARP=1` when running `npm test`
with the .NET 10 SDK to exercise compilation, interop and reloads.
Before tagging a release, run `npm run types:check -- --published` to compare them with the signed server index.

[CLI reference](https://varionmp.net/docs/cli) · [Deployment](https://varionmp.net/docs/deploy) · [Developer licence](LICENSE)
