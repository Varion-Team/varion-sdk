export default {
  // varion
  'needs Node.js {required} or newer (this is {current})':
    'нужен Node.js {required} или новее (сейчас {current})',
  'game modes on Varion: one folder, one varion.toml, one command':
    'режимы на Varion: одна папка, один varion.toml, одна команда',
  'create a TypeScript project or use --csharp for C# server and client scripts':
    'создать проект на TypeScript или с --csharp для серверных и клиентских скриптов на C#',
  'run engine, database and server; rebuild and restart on every edit':
    'запустить движок, базу и сервер; пересборка и перезапуск при каждой правке',
  'type check and build the game mode resource': 'проверить типы и собрать ресурс режима',
  'check the code (server, client, page) and the packs, without a start':
    'проверить код (сервер, клиент, страница) и паки, не запуская сервер',
  'pack a release, upload it and send a signed deploy request':
    'упаковать выпуск, загрузить его и отправить подписанный запрос выкладки',
  'go back to the release that was active before the current one':
    'вернуть выпуск, который действовал до текущего',
  'sign this computer in to the cabinet and add its developer key':
    'войти с этого компьютера в кабинет и добавить его ключ разработчика',
  'forget the sign-in of this computer': 'забыть вход с этого компьютера',
  'the signed-in account and its servers':
    'учётная запись, под которой выполнен вход, и её серверы',
  'create or show the developer key that signs deploy requests':
    'создать или показать ключ разработчика для подписи запросов выкладки',
  'on a server started by hand: connect it to the cabinet so that it joins the list':
    'на сервере, который запускают вручную: связать его с кабинетом, чтобы он попал в список',
  'on a server: apply deploys from the cabinet (see varion host --help)':
    'на сервере: принимать выкладки из кабинета (подробно — varion host --help)',
  'download and check the engine of varion.toml': 'скачать и проверить движок из varion.toml',
  'manage the project database (MariaDB in .varion/db)':
    'управлять базой проекта (MariaDB в .varion/db)',
  'check, fetch and lock the big files of the project (DLC packs)':
    'проверить, скачать и записать в замок большие файлы проекта (паки DLC)',
  'move the project to the newest SDK and engine, and show what no longer fits':
    'перевести проект на новый SDK и движок и показать, что в коде перестало сходиться',
  'updating the SDK of the project': 'обновляю SDK проекта',
  '{pm} could not update the SDK: {reason}': '{pm} не смог обновить SDK: {reason}',
  'pnpm did not run the install scripts of some packages and will report it as an error until you choose with: pnpm approve-builds':
    'pnpm не запустил установочные скрипты некоторых пакетов и будет сообщать об этом как об ошибке, пока ты не сделаешь выбор командой pnpm approve-builds',
  'the engine is your own build ([engine] path): its version is left alone':
    'движок — твоя сборка ([engine] path): её версию не трогаю',
  'varion.toml has no version in [engine] to change':
    'в varion.toml нет версии в [engine], которую можно сменить',
  'engine {from} -> {to} in varion.toml': 'движок {from} -> {to} в varion.toml',
  'engine {version}: already the newest this SDK knows':
    'движок {version}: более новой версии в канале нет',
  'no server index in {channel}. For a local build with types, use --engine-path instead of --engine-channel':
    'в канале {channel} нет индекса сервера. Для локальной сборки с типами замени --engine-channel на --engine-path',
  'no server index in {channel}; using the bundled version {version}':
    'в канале {channel} пока нет индекса сервера. Использую версию {version} из комплекта SDK',
  'no matching types for engine {version} in {channel}':
    'в канале {channel} нет типов для движка {version}',
  'local build at {path} needs declarations in types/ or sdk/types/':
    'добавь типы локальной сборки в types/ или sdk/types/ внутри {path}',
  'missing declaration: {file}': 'нет файла типов {file}',
  'invalid declaration: {file}': 'повреждён файл типов {file}',
  'types are already up to date': 'типы уже актуальны',
  'the mode is written in C#: it needs no TypeScript declarations':
    'режим написан на C#, типы TypeScript ему не нужны',
  'use --engine-path without --engine-version or --engine-channel':
    'используй --engine-path без --engine-version и --engine-channel',
  'could not read SDK tags from Git; check Git and the connection':
    'не удалось получить теги SDK. Проверь установку Git и подключение к сети',
  'no published SDK tags found': 'не найдены опубликованные теги SDK',
  'expected a string for @varion/sdk in package.json':
    'в package.json укажите зависимость @varion/sdk строкой',
  'done: the mode fits the new version': 'готово: режим сходится с новой версией',
  'the lines above no longer fit the new version: fix them and run varion check':
    'строки выше перестали сходиться с новой версией: поправь их и запусти varion check',
  'common options': 'общие параметры',
  'this help; after a command, its options': 'эта справка; после команды — её параметры',
  'the version of the SDK': 'версия SDK',
  'All options: {url}': 'Все параметры: {url}',
  '"{command}" is not a varion command (see varion --help)':
    '«{command}» — не команда varion (список — varion --help)',
  'internal error in varion': 'внутренняя ошибка varion',
  '{name}: {received} of {total}': '{name}: {received} из {total}',

  // options in varion <command> --help
  'events as JSON lines, for tools and CI': 'события строками JSON — для инструментов и CI',
  'the folder to run the command in': 'папка, в которой выполнить команду',
  'use the settings of [env.<name>], for example test':
    'взять настройки из [env.<name>], например test',
  'read this file instead of .env': 'читать этот файл вместо .env',
  'another address of the cabinet': 'другой адрес кабинета',
  'print the link and do not open the browser': 'показать ссылку и не открывать браузер',
  'this version instead of the one in [market]': 'эта версия вместо указанной в [market]',
  'another folder for the project': 'другая папка проекта',
  'the title of the game mode': 'заголовок режима',
  'a project with a database (MariaDB)': 'проект с базой (MariaDB)',
  'a project in C#': 'проект на C#',
  'the game port; HTTP takes the next one': 'игровой порт; HTTP получает следующий',
  'the port of the project database': 'порт базы проекта',
  'pin this engine version': 'закрепить эту версию движка',
  'the engine channel (rc, beta, ...)': 'канал движка (rc, beta, ...)',
  'your own server build instead of a downloaded one': 'своя сборка сервера вместо скачанной',
  'the package manager: npm, pnpm or yarn': 'менеджер пакетов: npm, pnpm или yarn',
  'do not install the dependencies and do not start': 'не ставить зависимости и не запускать',
  'no Git repository and no first commit': 'без Git-репозитория и первого коммита',
  'where to take the package @varion/sdk from': 'откуда брать пакет @varion/sdk',
  'run varion dev in the new project': 'запустить varion dev в новом проекте',
  'run varion dev in the new project and open the game':
    'запустить varion dev в новом проекте и открыть игру',
  'start what is already built': 'запустить то, что уже собрано',
  'do not follow the edits': 'не следить за правками',
  'open the game once the game mode runs': 'открыть игру, когда запустится режим',
  'update the page in the game without a rebuild': 'обновлять страницу в игре без пересборки',
  'show the whole start log of the server': 'показывать весь журнал запуска сервера',
  'answer yes to questions, for example about VARION_DEV_UI':
    'отвечать «да» на вопросы, например о VARION_DEV_UI',
  'a build for a release': 'сборка для выпуска',
  'the server folder to build into; the resource goes to resources/<name>':
    'папка сервера, в которую собирать; ресурс ляжет в resources/<name>',
  'pack the release and send nothing': 'упаковать выпуск и ничего не отправлять',
  'do not check the resources with the server': 'не проверять ресурсы сервером',
  'go back to the previous release': 'вернуть предыдущий выпуск',
  'accept the new key of the host after you have compared it':
    'принять новый ключ хоста после сверки',
  'check every file of the engine against its hash': 'сверить каждый файл движка с его хешем',
  'the name of this computer in the cabinet': 'имя этого компьютера в кабинете',
  'another file instead of server.toml': 'другой файл вместо server.toml',
  'update the engine and the types, not the SDK': 'обновить движок и типы, а SDK не трогать',
  'do not check the types afterwards': 'не проверять типы после обновления',
  'where to write the package': 'куда записать пакет',
  'publish it as a beta': 'выложить как бета-версию',
  'a note to the version': 'заметка к версии',
  'publish this .vpack file': 'выложить этот файл .vpack',
  'another folder instead of resources/<name>': 'другая папка вместо resources/<name>',
  'this version, not the newest one': 'эта версия, а не самая новая',
  'replace the files that you have changed too': 'заменить и те файлы, которые ты правил',

  // arguments
  '{command}: unknown option {option}': '{command}: неизвестный ключ {option}',
  '{command}: unknown option {option} (known: {list})':
    '{command}: неизвестный ключ {option} (есть: {list})',
  '{command}: {option} expects true or false': '{command}: для {option} укажите true или false',
  '{command}: {option} needs a value': '{command}: после {option} нужно значение',
  '{command}: {option} needs a number, not "{value}"':
    '{command}: {option} ждёт число, а не «{value}»',
  '{command}: unexpected arguments: {args}': '{command}: лишние аргументы: {args}',
  '{command}: unknown subcommand "{name}" (there are {list})':
    '{command}: нет подкоманды «{name}» (есть {list})',

  // varion.toml
  'no varion.toml in {dir} or any folder above it (a new project: varion new <name>)':
    'нет varion.toml ни в {dir}, ни выше (новый проект — varion new <имя>)',
  'cannot read {file}: {reason}': 'не читается {file}: {reason}',
  '{key} must be a table [...]': '{key} должен быть таблицей [...]',
  'unknown key {key}, ignored': 'неизвестный ключ {key} — пропускаю',
  '{key} must be a quoted string, not {value}':
    '{key} должен быть строкой в кавычках, а не {value}',
  '{key} cannot be empty': '{key} не может быть пустым',
  '{key} must be true or false, not {value}': '{key} должен быть true или false, а не {value}',
  '{key} must be an integer from {min} to {max}, not {value}':
    '{key} должен быть целым числом от {min} до {max}, а не {value}',
  '{key} must be an integer of at least {min}, not {value}':
    '{key} должен быть целым числом не меньше {min}, а не {value}',
  '{key} must be an integer, not {value}': '{key} должен быть целым числом, а не {value}',
  '{key} must be a list of strings ["a", "b"], not {value}':
    '{key} должен быть списком строк ["a", "b"], а не {value}',
  'a list': 'список',
  'a table': 'таблица',
  'the string "{text}"': 'строка «{text}»',
  'unknown table [{table}], ignored': 'неизвестный раздел [{table}] — пропускаю',
  '[project] needs name: the resource name of the game mode (lowercase a-z, digits, _ and -)':
    '[project]: нужен name — имя ресурса режима (строчные латинские буквы, цифры, _ и -)',
  '[engine] needs version (an engine from the CDN) or path (a folder with your own server build)':
    '[engine]: нужен version (движок с CDN) или path (папка своей сборки сервера)',
  '[engine] version "{version}" is not a version like 1.0.75':
    '[engine] version: «{version}» — не версия вида 1.0.75',
  '[engine] channel "{channel}" is not a channel name (rc, beta, ...)':
    '[engine] channel: «{channel}» — не имя канала (rc, beta, ...)',
  '{table} port and httpPort are the same ({port})': '{table}: port и httpPort совпадают ({port})',
  '{table} needs run: the build command': '{table}: нужен run — команда сборки',
  '[resources] extra "{name}" is not a resource name':
    '[resources] extra: «{name}» — не имя ресурса',
  '[database] {key} "{value}": only Latin letters, digits and _':
    '[database] {key}: «{value}» — только латинские буквы, цифры и _',
  '[dev] ui must be "build" or "live" (the page from its dev server), not "{value}"':
    '[dev] ui: "build" или "live" (страница с её dev-сервера), а не «{value}»',
  '{key}: an environment cannot hold nested tables, ignored':
    '{key}: вложенные таблицы в окружении не поддерживаются — пропускаю',
  '[deploy.{name}]: a deploy environment is test, prod or preview-<branch>':
    '[deploy.{name}]: окружение выкладки — test, prod или preview-<ветка>',
  '{key} must be [x, y, z]: three numbers': '{key} должен быть [x, y, z] — три числа',
  '{key} must be a list of build numbers [3889]': '{key} должен быть списком номеров сборок [3889]',
  '{key} is set by varion itself (from [resources] extra and [project] name)':
    '{key} задаёт сама команда varion (из [resources] extra и [project] name)',
  '{key} is a table; server.toml does not take tables':
    '{key} — таблица, а server.toml таблиц не понимает',
  'varion.toml has no [env.{name}]': 'в varion.toml нет [env.{name}]',

  // TOML
  'control character in a comment': 'управляющий символ в комментарии',
  'unexpected text at the end of the line: "{text}"': 'лишнее в конце строки: «{text}»',
  'expected a key': 'ожидался ключ',
  'the key __proto__ is not allowed': 'ключ __proto__ не допускается',
  '"{key}": {part} is already a value, not a table':
    '«{key}»: {part} уже задан значением, а не таблицей',
  '"{part}" is an inline table { ... } and cannot be extended':
    '«{part}» — встроенная таблица { ... }, дополнять её нельзя',
  'expected "]"': 'ожидалась «]»',
  'table [{key}] is already defined above': 'таблица [{key}] уже задана выше',
  'expected "]]"': 'ожидалась «]]»',
  '[[{key}]]: {part} is already defined and is not an array of tables':
    '[[{key}]]: {part} уже задан, и это не массив таблиц',
  'expected "=" after the key "{key}"': 'после ключа «{key}» ожидалось «=»',
  '"{key}": {part} is already defined above': '«{key}»: {part} уже задан выше',
  'key "{key}" is defined twice': 'ключ «{key}» задан дважды',
  'expected a value': 'ожидалось значение',
  'invalid \\u escape in a string': 'неверная запись \\u в строке',
  '{escape}: no such Unicode character': '{escape}: такого символа Unicode нет',
  'unknown escape {escape} in a string (write a backslash as \\\\ or use single quotes)':
    'неизвестная последовательность {escape} в строке (обратную косую пиши как \\\\ или бери строку в одинарные кавычки)',
  'control character in a string': 'управляющий символ в строке',
  'the string has no closing quote {quote}': 'строка не закрыта кавычкой {quote}',
  'the {quote} string is not closed': 'строка {quote} не закрыта',
  'expected "," or "]" in an array': 'в массиве ожидалась «,» или «]»',
  'an inline table { ... } must be on one line': 'встроенная таблица { ... } пишется в одну строку',
  'expected "," or "}" in an inline table': 'во встроенной таблице ожидалась «,» или «}»',
  'unknown value "{text}" (put strings in quotes)':
    'непонятное значение «{text}» (строки бери в кавычки)',

  // build tools
  'the project has no {name}: install its dependencies with npm install':
    'в проекте нет {name} — установи зависимости: npm install',
  '--pm must be npm, pnpm or yarn, not "{value}"': '--pm: npm, pnpm или yarn, а не «{value}»',

  // database
  'varion sets up MariaDB only on Windows for now: put your own database in .env':
    'varion пока заводит MariaDB только на Windows — пропиши свою базу в .env',
  'database: downloading MariaDB {version} ({url})': 'база: скачиваю MariaDB {version} ({url})',
  'the MariaDB {version} archive does not match its pinned SHA-256 ({sha256})':
    'архив MariaDB {version} не сходится с закреплённым SHA-256 ({sha256})',
  'the MariaDB archive has no bin\\mariadbd.exe': 'в архиве MariaDB нет bin\\mariadbd.exe',
  'database: MariaDB {version} checked (SHA-256) and installed in {dir}':
    'база: MariaDB {version} проверена (SHA-256) и лежит в {dir}',
  'mariadbd did not start: {reason}': 'mariadbd не запустился: {reason}',
  'the project database did not answer on 127.0.0.1:{port} (MariaDB log: {log})':
    'база проекта не ответила на 127.0.0.1:{port} (журнал MariaDB — {log})',
  'project database started on 127.0.0.1:{port} (mariadbd, PID {pid})':
    'база проекта запущена на 127.0.0.1:{port} (mariadbd, PID {pid})',
  'database: cannot list the tables ({reason})': 'база: не читается список таблиц ({reason})',
  '[database] seed: no file {file} to fill the new database from':
    '[database] seed: нет файла {file} — нечем заполнить новую базу',
  'database: {file} did not load into {database} ({reason})':
    'база: {file} не залился в {database} ({reason})',
  'database: {database} filled from {file}': 'база: {database} заполнена из {file}',
  'port {port} is taken: give the project database another one in [database] port':
    'порт {port} занят — задай базе проекта другой в [database] port',
  'database: creating a new one in {dir} (127.0.0.1:{port})':
    'база: завожу новую в {dir} (127.0.0.1:{port})',
  'database: {file} (the root password) is missing: put it back from a copy, or delete .varion/db to start over with an empty database':
    'база: нет {file} (пароль root) — верни его из копии или удали .varion/db, чтобы начать с пустой базы',
  'database: the data in {dir} stays, only the password is new':
    'база: данные в {dir} остаются, новый только пароль',
  '127.0.0.1:{port} is the database of another project, {folder}. The database of this one is in {own}. Write another [database] port in varion.toml and run varion dev':
    'на 127.0.0.1:{port} работает база другого проекта: {folder}. База этого проекта лежит в {own}. Укажи в varion.toml другой порт базы ([database] port) и запусти varion dev',
  '127.0.0.1:{port} answers, but it is not the database of this project ({own}). Write another [database] port in varion.toml and run varion dev. If it is a MariaDB that you installed yourself, write managed = false in [database]':
    'на 127.0.0.1:{port} отвечает не база этого проекта ({own}). Укажи в varion.toml другой порт базы ([database] port) и запусти varion dev. Если это MariaDB, которую ты установил сам, запиши в [database] строку managed = false',
  '127.0.0.1:{port} is the database of another project, {folder}. To give this project its own, write another [database] port in varion.toml, rename {file} and run varion dev. If the projects share it on purpose, write managed = false in [database]':
    'на 127.0.0.1:{port} работает база другого проекта: {folder}. Чтобы завести этому проекту свою базу, укажи в varion.toml другой порт базы ([database] port), переименуй {file} и запусти varion dev. Если база у проектов общая, запиши в [database] строку managed = false',
  'the project database still runs on 127.0.0.1:{running}. Stop it with varion db stop and run varion dev: it starts on port {port}, as [database] port says':
    'база проекта ещё работает на 127.0.0.1:{running}. Останови её командой varion db stop и запусти varion dev: база поднимется на порту {port} из [database] port',
  '{file}: wrote {key}={port}': '{file}: записано {key}={port}',
  '{file} has no {keys}: the game mode cannot log in to the project database. Rename {file} and run varion dev: the data stays, varion writes a new {file}, and you move your own lines into it':
    'в {file} нет {keys}, поэтому режим не войдёт в базу проекта. Переименуй {file} и запусти varion dev: данные останутся, varion запишет новый {file}, а свои строки перенеси в него',
  '{file} has changed, but it runs only when a database is made. Create a new table at the start of the game mode with CREATE TABLE IF NOT EXISTS, or run the query in varion db shell':
    '{file} изменился, но выполняется он только при создании базы. Новую таблицу создай при запуске режима командой CREATE TABLE IF NOT EXISTS или выполни запрос в varion db shell',
  'database: setup failed ({reason})': 'база: не создалась ({reason})',
  'Written by varion: the project database is in .varion/db (MariaDB, this computer only).':
    'Записано командой varion: база проекта — в .varion/db (MariaDB, только этот компьютер).',
  'The passwords work on this computer only; this file stays out of git.':
    'Пароли годятся только для этого компьютера; файл не попадает в git.',
  'database ready, {file} written': 'база готова, {file} записан',
  'database {host}:{port} is up': 'база {host}:{port} отвечает',
  'database {host}:{port} does not answer': 'база {host}:{port} не отвечает',
  'the project database is not running; starting it ({dir})':
    'база проекта не запущена — запускаю ({dir})',
  'database {host}:{port} does not answer; running {script}':
    'база {host}:{port} не отвечает — запускаю {script}',
  'database {host}:{port} still does not answer after {script}':
    'база {host}:{port} так и не ответила после {script}',
  'the start script {script} is not on this computer':
    'скрипта запуска {script} на этом компьютере нет',
  '.varion/db has no project database. Put a copy of this folder back, or, without a copy, rename {file} and run varion dev: it makes a new empty database and a new {file}, and you move your own lines into it':
    'в .varion/db нет базы проекта. Верни на место копию этой папки. Если копии нет, переименуй {file} и запусти varion dev: он заведёт новую пустую базу и запишет новый {file}, а свои строки перенеси в него',
  '{file} names another database than the one of the project, 127.0.0.1:{port}. Correct {hostKey} and {portKey} there or start your own database':
    '{file} указывает не на базу проекта, она на 127.0.0.1:{port}. Исправь в нём {hostKey} и {portKey} или запусти свою базу',
  'varion.toml has no [database] start': 'в varion.toml нет [database] start',
  'database {host}:{port} does not answer: {hint}': 'база {host}:{port} не отвечает: {hint}',
  'the project has no database of its own in .varion/db': 'у проекта нет своей базы в .varion/db',
  'the project database (127.0.0.1:{port}) is already stopped':
    'база проекта (127.0.0.1:{port}) уже остановлена',
  'project database stopped (127.0.0.1:{port})': 'база проекта остановлена (127.0.0.1:{port})',
  'the project database is stopped: start it with varion db start':
    'база проекта остановлена: запусти её командой varion db start',
  'varion.toml has no [database]': 'в varion.toml нет [database]',
  'the project database is not set up yet (varion dev sets it up when there is no .env)':
    'база проекта ещё не заведена (её заведёт varion dev, если нет .env)',
  'your own database': 'своя база',

  // assets
  '{file}: expected { "schemaVersion": 1, "assets": [...] }':
    '{file}: нужен { "schemaVersion": 1, "assets": [...] }',
  '(no name)': '(без имени)',
  'the name must be lowercase a-z, digits, _ . - and start with a letter or a digit. Delete this entry: varion records the pack again':
    'имя — строчные латинские буквы, цифры, _ . -, первой идёт буква или цифра. Удали эту запись: varion запишет пак заново',
  'the name is used twice': 'имя повторяется',
  'kind must be "dlc" or "resource"': 'kind — "dlc" или "resource"',
  'sha256 must be 64 hex digits': 'sha256 — 64 шестнадцатеричные цифры',
  'size must be the size in bytes': 'size — размер в байтах',
  'url must be an https:// address': 'url — адрес https://',
  'mount must be lowercase a-z, digits and _': 'mount — строчные латинские буквы, цифры и _',
  '{name}: {file} does not match {lock}, using it as it is (update the lock: varion assets lock)':
    '{name}: файл {file} не сходится с {lock} — беру его как есть (обновить замок: varion assets lock)',
  '{name}: not in the cache {dir}': '{name}: нет в кэше {dir}',
  '{name}: not in the cache or in [assets] source, and {lock} has no url for it. Put the pack back or delete its entry from {lock}':
    '{name}: пака нет ни в кэше, ни в [assets] source, а адреса (url) в {lock} нет. Верни пак или удали его запись из {lock}',
  '{name}: downloading {size} from {url}': '{name}: скачиваю {size} с {url}',
  '{name}: the SHA-256 of the download ({sha256}) does not match the lock, file refused':
    '{name}: SHA-256 скачанного ({sha256}) не сходится с замком — файл не беру',
  '{name}: downloaded and checked (SHA-256)': '{name}: скачан и проверен (SHA-256)',
  'Pack {name} ({sha256}) from assets.lock.json, placed by varion.':
    'Пак {name} ({sha256}) из assets.lock.json, положен командой varion.',
  '{name}: the archive has no resource.toml (kind "resource" is a ZIP of a ready resource folder)':
    '{name}: в архиве нет resource.toml (kind "resource" — ZIP готовой папки ресурса)',
  'from [assets] source': 'из [assets] source',
  'from the cache': 'из кэша',
  'hard link': 'жёсткая ссылка',
  '{name}: placed in resources/ ({how})': '{name}: положен в resources/ ({how})',
  'nothing to lock: [assets] source (the folder with your packs) is not set':
    'нечего хешировать: не задан [assets] source (папка с твоими паками)',
  '[assets] source: no folder {dir}': '[assets] source: нет папки {dir}',
  '{file}: {count} assets, {changed} changed': '{file}: ассетов — {count}, изменено — {changed}',
  '{path}: the name of a pack must start with a Latin letter or a digit and have at most 64 characters. Rename the file or the folder.':
    '{path}: имя пака должно начинаться с латинской буквы или цифры и быть не длиннее 64 знаков. Переименуй файл или папку.',
  '{path}: this is not an RPF7 archive. A web page or a ZIP may have been saved instead of the pack: download it again or remove the file.':
    '{path}: это не архив RPF7. Возможно, вместо пака сохранилась веб-страница или ZIP: скачай пак заново или убери файл.',
  'the archive has no resource.toml': 'в архиве нет resource.toml',
  '{path}: {reason}. Only a ZIP of a ready resource goes here. Unpack a mod archive and put its dlc.rpf here as <name>/dlc.rpf':
    '{path}: {reason}. Сюда кладут только ZIP готового ресурса. Архив мода распакуй и положи его dlc.rpf сюда как <имя>/dlc.rpf',
  'skipped in {dir}: {names}. Put packs here as <name>.rpf or <name>/dlc.rpf, and a ready resource as a ZIP with resource.toml. Unpack a mod archive first.':
    'в папке {dir} пропущено: {names}. Клади сюда паки как <имя>.rpf или <имя>/dlc.rpf, а готовый ресурс — как ZIP с resource.toml. Архив мода сначала распакуй.',
  'The file list of this pack is encrypted and varion does not read it. The pack is not broken by that: open it in OpenIV and take the model name from <modelName> in vehicles.meta.':
    'Список файлов в этом паке зашифрован, varion его не читает. Пак от этого не сломан: открой его в OpenIV и возьми имя модели из <modelName> в vehicles.meta.',
  'varion could not read the model names in this pack. Open it in OpenIV and take the model name from <modelName> in vehicles.meta.':
    'varion не прочитал имена моделей в этом паке. Открой его в OpenIV и возьми имя модели из <modelName> в vehicles.meta.',
  'the project has no [assets] in varion.toml and no {file}':
    'у проекта нет [assets] в varion.toml и нет {file}',
  '{name} ({kind}, {size}): in the cache': '{name} ({kind}, {size}): в кэше',
  '{name} ({kind}, {size}): not in the cache': '{name} ({kind}, {size}): нет в кэше',
  '{file}: {count} assets; cache: {dir}': '{file}: ассетов — {count}; кэш — {dir}',
  'all {count} assets are in place and checked': 'все ассеты на месте и проверены ({count})',

  // engine and types
  'your own build': 'своя сборка',
  'updated {count} type files from {source}': 'обновлено файлов типов: {count} (из {source})',
  'refresh types/ for the engine pinned in the project':
    'обновить types/ для версии движка, закреплённой в проекте',
  'another command is updating the project types; try again':
    'другая команда обновляет типы проекта. Повтори попытку',
  'varion.toml changed during the download; try again':
    'varion.toml изменился во время загрузки. Повтори попытку',
  'project database: {dir} (MariaDB {version}), database {database}':
    'база проекта: {dir} (MariaDB {version}), база {database}',
};
