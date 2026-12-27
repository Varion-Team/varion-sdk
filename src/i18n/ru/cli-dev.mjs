export default {
  // ---- varion dev ----
  'environment {env}: [env.{env}] over [server]': 'окружение {env}: [env.{env}] поверх [server]',
  'environment {env}: [env.{env}] over [server], {files}':
    'окружение {env}: [env.{env}] поверх [server], {files}',
  'the server keeps running the previous build': 'сервер работает на прежней сборке',
  'the game mode did not build: see the errors above': 'режим не собрался — ошибки выше',
  'httpPort is not port + 1: a launcher that joins by address looks for the files of the server on port {expected}. Write httpPort = {expected} in {table}':
    'httpPort не на единицу больше port: при входе по адресу лаунчер ищет файлы сервера на порту {expected}. Напиши httpPort = {expected} в {table}',
  '--no-build: the resource is not built yet; run without --no-build':
    '--no-build: ресурс ещё не собран, запусти без --no-build',
  'server.toml: port {port} (HTTP {httpPort}), resources: {count}':
    'server.toml: порт {port} (HTTP {httpPort}), ресурсов: {count}',
  'server: PID {pid}, log {log}': 'сервер: PID {pid}, журнал {log}',
  'stopping the server; press Ctrl+C again to end it at once':
    'останавливаю сервер; чтобы завершить его сразу, нажми Ctrl+C ещё раз',
  'server ready: {url}': 'сервер готов: {url}',
  'the server runs, but the game mode did not start: fix the error above and save the file':
    'сервер запущен, но режим не запустился: исправь ошибку выше и сохрани файл',
  'the server runs, but the game mode did not start: fix the error above and restart varion dev':
    'сервер запущен, но режим не запустился: исправь ошибку выше и перезапусти varion dev',
  'type server commands here; Ctrl+C stops the server':
    'команды серверу вводи здесь; Ctrl+C останавливает сервер',
  'server ready: {url} (the {name} page comes from {uiUrl})':
    'сервер готов: {url} (страница «{name}» — из {uiUrl})',
  'opening the game': 'открываю игру',
  'server stopped (code {code})': 'сервер остановлен (код {code})',
  'change: rebuilding {parts}': 'правка: пересобираю {parts}',
  'this engine cannot restart one part of a resource (restart-client and restart-server need an engine newer than 1.0.75): restarting the whole resource':
    'этот движок не умеет перезапускать часть ресурса (restart-client и restart-server — в движке новее 1.0.75): перезапускаю ресурс целиком',
  '{name}: client part restarted ({seconds} s)':
    '{name}: клиентская часть перезапущена на ходу ({seconds} с)',
  '{name}: server part restarted ({seconds} s)':
    '{name}: серверная часть перезапущена на ходу ({seconds} с)',
  '{name}: resource restarted ({seconds} s)': '{name}: ресурс перезапущен на ходу ({seconds} с)',
  '{name}: the game mode has started ({seconds} s)': '{name}: режим запущен ({seconds} с)',
  'the server refused "{command}": {reason}. Fix the cause and save the file; if that does not help, restart varion dev':
    'сервер отклонил команду «{command}»: {reason}. Исправь причину и сохрани файл, а если не поможет — перезапусти varion dev',
  '"{command}" is sent, the server has not answered yet; if the change does not show, restart varion dev':
    'команда «{command}» отправлена, сервер пока не ответил; если правка не появится, перезапусти varion dev',
  'varion.toml changed: restart varion dev to apply the server settings':
    'varion.toml изменён: настройки сервера применятся после перезапуска varion dev',
  '{file} changed: restart varion dev to apply the new values':
    '{file} изменён: новые значения применятся после перезапуска varion dev',
  'watching {dirs}: save a file and the resource restarts by itself':
    'слежу за {dirs}: сохрани файл — ресурс перезапустится сам',

  // ---- the server and the game ----
  'the server of an earlier run is still running (PID {pid}); stopping it':
    'сервер прошлого запуска ещё работает (PID {pid}) — останавливаю',
  'waiting for its game mode to save its data: {seconds} s at most':
    'жду, пока его режим сохранит данные: не больше {seconds} с',
  'the server of the earlier run did not stop by itself: ending it by force, what its game mode has not saved is lost':
    'сервер прошлого запуска не остановился сам — завершаю принудительно: что режим не сохранил, пропало',
  'the server did not start: {exe}': 'сервер не запустился: {exe}',
  'the server exited before it was ready (code {code}); log: {log}':
    'сервер завершился, не успев запуститься (код {code}); журнал: {log}',
  'the last lines of the server log:': 'последние строки журнала сервера:',
  'resource {name} started': 'ресурс «{name}» запущен',
  'leak: resource {name} stopped but left open: {summary}; close it in resourceStop':
    'утечка: ресурс «{name}» остановлен, но оставил открытым: {summary} — закрой это в resourceStop',
  'leak: resource {name} failed to load but left open: {summary}; close it in resourceStop':
    'утечка: ресурс «{name}» не загрузился, но оставил открытым: {summary} — закрой это в resourceStop',
  '[crash] {line}': '[вылет] {line}',
  '[game error] {line}': '[игра: ошибка] {line}',
  '[game] {text}': '[игра] {text}',
  '[game {level}] {text}': '[игра {level}] {text}',
  '[slow] {resource}: calls over {threshold} ms: +{count}; slowest {callback}, peak {peak} ms':
    '[медленно] {resource}: вызовов дольше {threshold} мс: +{count}; худший — «{callback}», пик {peak} мс',
  'source map: "{char}" is not a base64 VLQ digit':
    'карта исходников: «{char}» — не цифра base64 VLQ',

  // ---- the server folder ----
  'Generated by varion from varion.toml: edit varion.toml, not this file.':
    'Сделано командой varion из varion.toml: правь varion.toml, а не этот файл.',
  "A copy of the project's .env for the game mode: edit .env in the project folder.":
    'Копия .env проекта для режима: правь .env в корне проекта.',
  'varion.toml has no [env.{name}] (there are: {known})':
    'в varion.toml нет [env.{name}] (есть: {known})',
  'no {file}: setting up the project database and writing it':
    'нет {file} — готовлю базу проекта и записываю его',
  'UDP port {port} is in use (another server on this computer?): change port in {table} and httpPort with it, httpPort is port + 1':
    'UDP-порт {port} занят (другой сервер на этом компьютере?) — поменяй port и httpPort в {table}: httpPort на единицу больше port',
  'TCP port {port} is in use (another server on this computer?): change httpPort in {table} and port with it, httpPort is port + 1':
    'TCP-порт {port} занят (другой сервер на этом компьютере?) — поменяй port и httpPort в {table}: httpPort на единицу больше port',
  '[resources] extra: resource {name} is neither in {dir}/ nor in {serverDir}/resources':
    '[resources] extra: ресурса «{name}» нет ни в {dir}/, ни в {serverDir}/resources',

  // ---- live UI ----
  'live UI: engine {engine} does not know [dev-ui] (it needs a server and a client newer than 1.0.75); the page comes from the build':
    'живой интерфейс: движок {engine} не знает [dev-ui] (нужны сервер и клиент новее 1.0.75) — страница из сборки',
  '[dev] uiRoot in varion.toml: a folder of the resource such as "ui/", not "{value}"':
    '[dev] uiRoot в varion.toml: папка ресурса, например «ui/», а не «{value}»',
  'live UI: {command} on 127.0.0.1:{port}, behind the proxy at {url}':
    'живой интерфейс: {command} на 127.0.0.1:{port}, перед ним прокси {url}',
  'live UI does not apply to a C# page: it comes from the build':
    'живой интерфейс не работает со страницей на C#: она берётся из сборки',
  'live UI: the project has no [build] ui and no [dev] uiCommand, nothing to start':
    'живой интерфейс: у проекта нет ни [build] ui, ни [dev] uiCommand — нечего запускать',
  'live UI: Vite at {url}, with hot reload of the page in the game':
    'живой интерфейс: Vite на {url}, страница в игре обновляется на лету',
  'VARION_DEV_UI already names {origin}': 'VARION_DEV_UI уже называет {origin}',
  'the game needs the user environment variable VARION_DEV_UI={value} (the {name} pages come from {url}); set it?':
    'игре нужна переменная пользователя VARION_DEV_UI={value} (страницы «{name}» — из {url}). Поставить?',
  'VARION_DEV_UI={value} is set for this user':
    'VARION_DEV_UI={value} поставлена (переменная пользователя)',
  'VARION_DEV_UI={value} is set for this user; the game is already running: restart it, it reads the variable at startup':
    'VARION_DEV_UI={value} поставлена (переменная пользователя); игра уже запущена — перезапусти её, переменную она читает при старте',
  'for the game to load the page from {url}, run this in PowerShell and restart the game: {command}; to remove it: {remove}':
    'чтобы игра брала страницу из {url}, выполни в PowerShell и перезапусти игру: {command}; убрать: {remove}',
};
