# __TITLE__

## Run locally

From the project directory, run `npm run dev`. If you cloned the project or skipped dependency
installation, run `npm install` first.
<!-- if db -->

On Windows, the first run without `.env` sets up MariaDB in `.varion/db` and writes the connection
settings to `.env`. Do not delete `.varion/db`: it holds the player data. To use your own database,
fill in the `DB_*` values from [.env.example](.env.example) in `.env` and apply
[db/seed.sql](db/seed.sql) before starting.
<!-- end db -->

Use `varion://127.0.0.1:__PORT__` in the VARION launcher. Change ports in [varion.toml](varion.toml).

## Edit the mode

Start with the [chat events](src/shared/events.ts). The [server](src/server/index.ts) validates
messages, the [client](src/client/index.ts) receives them and the [UI](src/ui/main.ts) displays them.

- `npm run check` checks TypeScript in all three parts.
- `npm run ui` starts a browser preview with simulated chat.
- `npm run build` writes the resource to `.varion/server/resources/__NAME__`.

## Deploy

`npx varion deploy test` sends the mode to the test server, `npx varion deploy prod` to the main one.
[How to prepare the server and deploy for the first time](https://docs.varionmp.net/en/deploy).

## Deploy from GitHub

The [workflow](.github/workflows/deploy.yml) sends `main` to `test`, tags matching `v*` to `prod`
and other branches to previews. It needs a token, and the cabinet cannot issue one yet. Without the
token the workflow deploys nothing.
