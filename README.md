# VARION SDK

Build TypeScript game modes for [VARION](https://varionmp.net). The CLI creates a project with a
server script, a game client and a web UI. The included chat shows how they exchange typed events.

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
Before tagging a release, run `npm run types:check -- --published` to compare them with the signed server index.

[CLI reference](https://varionmp.net/docs/cli) · [Deployment](https://varionmp.net/docs/deploy) · [Developer licence](LICENSE)
