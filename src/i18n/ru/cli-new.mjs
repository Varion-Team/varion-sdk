export default {
  // engine
  '[engine] path = {dir}: there is no {exe} (point it at a built server folder)':
    '[engine] path = {dir}: нет {exe} (укажи папку собранного сервера)',
  'engine from {dir} ({version}, protocol {protocol})':
    'движок из {dir} ({version}, протокол {protocol})',
  'engine from {dir}': 'движок из {dir}',
  'engine {version}: every file matches the signed manifest':
    'движок {version}: все файлы сходятся с подписанным манифестом',

  // varion new
  'Build with the .NET 10 SDK. Edit src/server/Main.cs and src/client/Main.cs.':
    'Для сборки нужен .NET 10 SDK. Код находится в src/server/Main.cs и src/client/Main.cs.',
  'For an editor: run {command} once, then open {file}.':
    'Для редактора: один раз выполни {command}, затем открой {file}.',
  'usage: varion new <name>, for example varion new my-mode':
    'использование: varion new <имя>, например varion new my-mode',
  'created {name} in {dir} ({count} files)': 'проект {name} создан в {dir} (файлов: {count})',
  'installing dependencies ({pm} install)': 'ставлю зависимости ({pm} install)',
  '{pm} install failed (exit code {code}); run it again in {dir}':
    '{pm} install не прошёл (код {code}); повтори в {dir}',
  'git is not installed: the project is not a repository yet':
    'git не установлен: проект пока не репозиторий',
  'the project is inside a git repository already: no new one':
    'проект уже внутри репозитория git: новый не создаю',
  'git init failed: run it yourself in {dir}': 'git init не прошёл: выполни его сам в {dir}',
  'git has no user.name or user.email: make the first commit yourself':
    'в git не заданы user.name или user.email: первый коммит сделай сам',
  'the first commit failed: make it yourself in {dir}':
    'первый коммит не прошёл: сделай его сам в {dir}',
  'Next:': 'Дальше:',
  'server on 127.0.0.1:{port}, restarts on save':
    'сервер на 127.0.0.1:{port}, перезапуск при сохранении',
  'Events live in src/shared/events.ts, settings in varion.toml, details in README.md':
    'События — в src/shared/events.ts, настройки — в varion.toml, подробнее — в README.md',
  'name "{name}": lowercase letters, digits, _ and -, starting with a letter, up to 64 characters':
    'имя «{name}»: строчные латинские буквы, цифры, _ и -, с буквы, до 64 символов',
  '{dir} already exists and is not empty': 'папка {dir} уже есть и не пуста',

  'npm 12 and newer install the SDK from Git only with this line. npm 11.2 to 11.8 warns about it: that does no harm.':
    'npm 12 и новее ставит SDK из Git только с этой строкой. npm от 11.2 до 11.8 предупреждает о ней: это не мешает.',

  // varion.toml and .env.example
  '{title}: a Varion game mode. The only settings file of the project.':
    '{title}: режим для Varion. Единственный файл настроек проекта.',
  'Everything varion makes goes to .varion (not in git, safe to delete).':
    'Всё, что делает varion, лежит в .varion (не в git, можно удалить).',
  'Everything varion makes goes to .varion (not in git). Do not delete .varion/db: the player data is there.':
    'Всё, что делает varion, лежит в .varion (не в git). Папку .varion/db не удаляй: в ней данные игроков.',
  'Secrets go to .env, not here (.env.example lists them).':
    'Пароли и ключи — в .env, не здесь (список — в .env.example).',
  'Resource name and event prefix: lowercase letters, digits, _ and -.':
    'Имя ресурса и приставка событий: строчные латинские буквы, цифры, _ и -.',
  'A server folder of your own build instead of the CDN package.':
    'Папка своей сборки сервера вместо пакета с CDN.',
  'varion dev downloads this version from the CDN and checks its signature.':
    'varion dev скачивает эту версию с CDN и проверяет подпись.',
  '"127.0.0.1": this computer only; "0.0.0.0": the network too (open UDP {port} and TCP {httpPort}).':
    '"127.0.0.1" — только этот компьютер; "0.0.0.0" — ещё и сеть (открой UDP {port} и TCP {httpPort}).',
  'From another computer the launcher joins only a server linked to the cabinet and online, or one on Radmin VPN.':
    'С другого компьютера лаунчер пускает только на сервер, который подключён к кабинету и в сети, либо через Radmin VPN.',
  'The link with the VARION platform. The main server turns it on by itself once it is linked to the cabinet: leave it as is.':
    'Связь с платформой VARION. У основного сервера включится сама, когда подключишь его к кабинету: менять не нужно.',
  'Against cheats: what the game of a player may create for everyone. Turn it on before you open the server.':
    'Защита от читов: что может создавать для всех игра игрока. Включи перед открытием сервера.',
  '"relaxed": only the traffic and passers-by of GTA itself; "strict": nothing.':
    '"relaxed" — только случайные машины и прохожих самой GTA, "strict" — ничего.',
  'Where a player appears and which way they face (spawnHeading, in degrees).':
    'Где появляется игрок и куда он смотрит (spawnHeading, в градусах).',
  'Where a player waits to join (x, y, z); the mode spawns them with player.spawn.':
    'Где игрок ждёт входа (x, y, z); дальше его ставит режим через player.spawn.',
  'Read by the server with varion.getResourceConfig().':
    'Сервер читает это через varion.getResourceConfig().',
  'Without .env, varion dev sets up MariaDB in .varion/db (127.0.0.1 only) and loads the seed.':
    'Без .env varion dev заводит MariaDB в .varion/db (только 127.0.0.1) и загружает seed.',
  'true: start the game and join once the game mode runs.':
    'true — открыть игру и зайти на сервер, когда запустится режим.',
  'Deployment environments, applied over [server] and [config].':
    'Окружения выкладки поверх [server] и [config].',
  'Change the name and places of the main server here: on a deploy this section wins over [server].':
    'Имя и число мест основного сервера меняй здесь: при выкладке этот раздел важнее, чем [server].',
  'Only players with a VARION account get in (they sign in with Discord in the launcher): the mode knows a player by it.':
    'Пускает только игроков с аккаунтом VARION (вход через Discord в лаунчере): по нему режим узнаёт игрока.',
  'Branch previews (preview-<branch>): the host picks the port, the launcher does not list them.':
    'Превью веток (preview-<ветка>): порт выбирает хост, в списке лаунчера их нет.',
  "The server ID: varion whoami and the server's settings in the cabinet show it. The first varion deploy fills it in.":
    'ID сервера: его показывают varion whoami и настройки сервера в кабинете. Первый varion deploy впишет его сам.',
  'Secrets of the mode. Copy to .env; .env stays out of git.':
    'Пароли и ключи режима. Скопируй в .env; .env в git не попадает.',
  'Secrets of the mode are in .env: varion dev writes it with the project database. It stays out of git.':
    'Пароли и ключи режима — в .env: varion dev запишет его сам, когда заведёт базу проекта. В git он не попадает.',
  'Copy this file to .env only for a database of your own.':
    'Копируй этот файл в .env, только если база у тебя своя.',

  // the code of a new project
  'Save player data under this key, never under a name: anyone can take the same name.':
    'Сохраняй данные игрока под этим ключом, а не под именем: такое же имя может взять любой.',
  'The key is the VARION account the server has verified: see useCloudAuth in varion.toml.':
    'Ключ — аккаунт VARION, который проверил сервер: смотри useCloudAuth в varion.toml.',
  'On your own computer there is no account, so the key there is separate. null: not verified, do not save.':
    'На своём компьютере аккаунта нет, там отдельный ключ. null — аккаунт не проверен, не сохраняй.',
  'visit not counted, the account is not verified (useCloudAuth in varion.toml)':
    'посещение не засчитано, аккаунт не проверен (useCloudAuth в varion.toml)',
  'the database is unavailable, player data is not saved. Check that it is running and that the DB_* lines in .env are right.':
    'база недоступна, данные игроков не сохраняются. Проверь, что она запущена и что строки DB_* в .env верны.',

  '--db-port {port}: choose a port from 1 to 65535 other than HTTP port {httpPort}':
    '--db-port {port}: выбери порт от 1 до 65535, кроме порта HTTP {httpPort}',
  '--port {port}: use a port from 1 to 65534 (the next one is for HTTP)':
    '--port {port}: нужен порт от 1 до 65534 (следующий занимает HTTP)',
};
