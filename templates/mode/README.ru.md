# __TITLE__

## Локальный запуск

В папке проекта выполни `npm run dev`. Если ты клонировал проект или пропустил установку
зависимостей, сначала выполни `npm install`.
<!-- if db -->

В Windows при первом запуске без `.env` SDK создаст базу MariaDB в `.varion/db` и запишет
настройки подключения в `.env`. Для своей базы до запуска укажи в `.env` значения `DB_*`
по образцу [.env.example](.env.example) и выполни [db/seed.sql](db/seed.sql).
<!-- end db -->

В лаунчере VARION подключись к `varion://127.0.0.1:__PORT__`. Порты можно изменить в [varion.toml](varion.toml).

## Как устроен режим

Начни с [событий чата](src/shared/events.ts). [Сервер](src/server/index.ts) проверяет сообщения,
[клиент](src/client/index.ts) получает их и передаёт в [интерфейс](src/ui/main.ts).

- `npm run check` проверяет типы во всех трёх частях.
- `npm run ui` запускает предпросмотр интерфейса в браузере с имитацией чата.
- `npm run build` собирает ресурс в `.varion/server/resources/__NAME__`.

## Выкладка через GitHub Actions

[Сценарий](.github/workflows/deploy.yml) отправляет ветку `main` на `test`, теги `v*` на `prod`,
а остальные ветки на предпросмотр с секретами окружения `test`.

Укажи ID серверов в разделах `[deploy.test]` и `[deploy.prod]` файла `varion.toml`.
В GitHub создай окружения `test` и `prod`. Добавь в каждое два секрета.

- `VARION_DEPLOY_TOKEN` — токен для сервера с указанным ID.
- `VARION_DEPLOY_KEY` — закрытый ключ для подписи. Используй отдельную пару ключей для каждого окружения.

Перед первой выкладкой [добавь открытые ключи на хосты](https://varionmp.net/docs/deploy).
