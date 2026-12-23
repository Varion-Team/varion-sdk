export default {
  // varion build, varion check
  'server entry is not a file: {file}': 'точка входа сервера не является файлом: {file}',
  'the build failed (errors above)': 'сборка не прошла (ошибки выше)',
  'done: {resource} ({seconds} s)': 'готово: {resource} ({seconds} с)',
  'varion check is for the standard build ([build] server/client/ui); this project has its own [build.steps]':
    'varion check — для стандартной сборки ([build] server/client/ui), а у проекта свои шаги [build.steps]',
  'nothing to check: no part of the mode has a tsconfig.json':
    'нечего проверять: ни у одной части режима нет tsconfig.json',
  'cannot check types: {reason} (run npm install)':
    'проверить типы нельзя: {reason} (выполни npm install)',
  '{part}: no errors ({seconds} s)': '{part}: без ошибок ({seconds} с)',
  'type check of {part}': 'проверка типов {part}',
  "[build] server: {file} does not exist (the entry point of the mode's server)":
    '[build] server: нет файла {file} (точка входа сервера режима)',
  '[build] {part}: {file} does not exist, so this part is not built':
    '[build] {part}: нет {file}, эта часть не собирается',
  '[config] {keys}: engine 1.0.75 and older garble non-Latin text in varion.getResourceConfig() on Windows with a Cyrillic code page; keep such text in code or in .env, or use a newer engine':
    '[config] {keys}: движок 1.0.75 и раньше искажает нелатинский текст в varion.getResourceConfig() на Windows с кириллической кодовой страницей; держи такой текст в коде или в .env либо возьми движок новее',
  '[build] copy: {item} does not exist': '[build] copy: нет {item}',
  'type check skipped: {reason}': 'проверка типов пропущена: {reason}',
  'built {part} in {seconds} s': 'собрано: {part} за {seconds} с',
  'build of {part}': 'сборка {part}',
  '{title}: 1 error': '{title}: 1 ошибка',
  '{title}: {count} errors': '{title}: ошибок {count}',
  '... and {count} more': '… и ещё {count}',
  'typescript is not installed in the project': 'в проекте не установлен typescript',
  'tsc exited with code {code}': 'tsc завершился с кодом {code}',
  'tsc did not finish in {seconds} s, twice in a row: run the command again':
    'tsc не завершился за {seconds} с два раза подряд. Запусти команду ещё раз',

  // C# scripts
  'Building C# scripts requires the .NET 10 SDK.': 'Для сборки скриптов на C# нужен .NET 10 SDK.',
  'Building C# scripts requires the .NET 10 SDK. This folder uses {version}.':
    'Для сборки скриптов на C# нужен .NET 10 SDK, а в этой папке действует {version}.',
  'not a C# file inside the project: {file}': 'это не файл C# внутри проекта: {file}',
  'Use separate C# source directories for {part} and {other}.':
    'Держи исходники C# для {part} и {other} в разных папках.',
  'Another build of this C# part is running.': 'Эту часть на C# уже собирает другой процесс.',
  'not a file: {file}': 'это не файл: {file}',
  '{file} must load <script src="./index.js"></script>.':
    '{file} должен подключать <script src="./index.js"></script>.',
  '{file} loads {link}, which is missing or has a type that pages do not use.':
    '{file} подключает {link}, но такого файла нет или страницы не используют такой тип.',
  'The C# class or namespace {name} needs another name: JavaScript already uses it. Rename it or move it into a namespace.':
    'Классу или пространству имён C# {name} нужно другое имя: это уже занято в JavaScript. Переименуй его или перенеси в пространство имён.',
  '{path}: the C# build folder leads outside the project':
    '{path}: папка сборки C# ведёт за пределы проекта',
  'the C# compiler produced an empty {file}': 'компилятор C# выдал пустой {file}',

  // varion deploy, varion keys
  'cannot write the release bundle: {reason}': 'архив выпуска не записан: {reason}',
  'name the environment: varion deploy test|prod|preview-<branch>':
    'укажи окружение: varion deploy test|prod|preview-<branch>',
  'deploy environment "{env}" is not test, prod or preview-<branch> (lowercase Latin letters, digits, . _ -)':
    'окружение выкладки «{env}» — не test, не prod и не preview-<branch> (строчные латинские буквы, цифры, . _ -)',
  'environment {env}: [env.{overrides}] over [server]':
    'окружение {env}: [env.{overrides}] поверх [server]',
  'a release needs the engine version. With [engine] path, put the matching version.json next to the server executable.':
    'Для выпуска нужна версия движка. При заданном [engine] path помести version.json из того же комплекта рядом с исполняемым файлом сервера.',
  'the release build failed (errors above)': 'сборка выпуска не прошла (ошибки выше)',
  'the server refused the release resources (--pack-resources, exit code {code})':
    'сервер не принял ресурсы выпуска (--pack-resources, код {code})',
  'the server itself checked the release resources (--pack-resources)':
    'ресурсы выпуска проверены самим сервером (--pack-resources)',
  'release {releaseId} ({env}): {files} files, {size}, in {zip}; packs by hash: {assets}':
    'выпуск {releaseId} ({env}): файлов {files}, {size}, в {zip}; паков по хешу: {assets}',
  'release {releaseId} ({env}): {files} files, {size}, in {zip}':
    'выпуск {releaseId} ({env}): файлов {files}, {size}, в {zip}',
  '[deploy.{env}] server is missing: the number of the cabinet server to deploy to':
    'нет [deploy.{env}] server: номера сервера в кабинете, куда выкладывать',
  'no developer token: sign in with {command}, or set VARION_DEPLOY_TOKEN (for CI; in .env or in the environment)':
    'нет токена разработчика: войди командой {command} или задай VARION_DEPLOY_TOKEN (для CI; в .env или в переменной окружения)',
  '{env} has no server: previews of a signed-in computer go to [deploy.test] server, which is not set (or set [deploy.{env}] server)':
    'у {env} нет сервера: превью с компьютера, где выполнен вход, уходят на [deploy.test] server, а он не задан (или задай [deploy.{env}] server)',
  'the sign-in of this computer is no longer valid: {command}':
    'вход с этого компьютера больше не действует: {command}',
  '--rollback sends no release, so it does not go with --pack-only':
    '--rollback не отправляет выпуск, поэтому с --pack-only не сочетается',
  'the cabinet knows no active release in {env} on server {serverId}: nothing to roll back':
    'кабинет не знает действующего выпуска {env} на сервере {serverId} — откатывать нечего',
  '{env} on server {serverId} runs the project {other}, not {project} of this folder':
    'в {env} на сервере {serverId} работает проект {other}, а не {project} из этой папки',
  'rolling back {releaseId}, the active release of {env} on server {serverId}':
    'откатываю {releaseId} — действующий выпуск {env} на сервере {serverId}',
  '{releaseId} is rolled back on {serverId}: the release before it runs again':
    '{releaseId} откачен на {serverId}: снова работает выпуск, что был до него',
  'the server {serverId} is offline: varion host is not running on its machine, or is not connected':
    'сервер {serverId} не на связи: varion host на его компьютере не запущен или не подключён',
  'varion host on the machine of server {serverId} is outdated: update the SDK there and start the host again':
    'varion host на компьютере сервера {serverId} устарел: обнови там SDK и запусти хост снова',
  'the release is sealed for the machine of the server, key {fingerprint} (varion host status shows the same)':
    'выпуск запечатан для компьютера сервера, ключ {fingerprint} (тот же показывает varion host status)',
  'the machine of server {serverId} has another key now: {now}, was {was}. If its host was connected again, check the key with varion host status there and deploy with --trust-host':
    'у компьютера сервера {serverId} теперь другой ключ: {now}, был {was}. Если хост подключали заново, сверь ключ командой varion host status на нём и выложи с --trust-host',
  'the new key of the server machine is trusted: {fingerprint}':
    'новый ключ компьютера сервера принят: {fingerprint}',
  'sending {releaseId} to server {serverId}': 'отправляю {releaseId} на сервер {serverId}',
  '{releaseId} reached the server': '{releaseId} дошёл до сервера',
  'sending the pack {name} ({size}) to the server': 'отправляю пак {name} ({size}) на сервер',
  'the pack {name} reached the server': 'пак {name} дошёл до сервера',
  'the pack {name} was not sent: {reason}': 'пак {name} не отправлен: {reason}',
  'the pack did not reach the server': 'пак не дошёл до сервера',
  'the server asks for the pack {name}, and it is not on this computer: put it into the packs folder of the project, or onto the server by hand':
    'сервер просит пак {name}, а на этом компьютере его нет: положи его в папку паков проекта или на сервер руками',
  'the cabinet did not say which packs to send': 'кабинет не сказал, какие паки отправить',
  'the cabinet {host} cannot relay releases to the host: it is older than this SDK':
    'кабинет {host} не передаёт выпуски хосту: он старше этого SDK',
  'cannot ask where the deploy goes': 'не удалось узнать, куда идёт выкладка',
  'no release id for the bundle': 'у архива нет номера выпуска',
  'no key of the server machine to seal the release with':
    'нет ключа компьютера сервера, которым запечатывается выпуск',
  'the release did not reach the server': 'выпуск не дошёл до сервера',
  'the host of server {serverId} is offline': 'хост сервера {serverId} не на связи',
  'the host of server {serverId} runs an older SDK: update it':
    'хост сервера {serverId} работает на старом SDK: обнови его',
  'the machine of server {serverId} has another key now ({now}, was {was})':
    'у компьютера сервера {serverId} теперь другой ключ ({now}, был {was})',
  'deploy request signed and sent ({deployId})':
    'запрос выкладки подписан и отправлен ({deployId})',
  '{releaseId} is running on {serverId}: {link}': '{releaseId} работает на {serverId}: {link}',
  '{releaseId} is running on {serverId}': '{releaseId} работает на {serverId}',
  'deploy ended: {phase} ({error})': 'выкладка закончилась: {phase} ({error})',
  'deploy ended: {phase}': 'выкладка закончилась: {phase}',
  'public key: {key}': 'открытый ключ: {key}',
  'the key comes from VARION_DEPLOY_KEY, not from the keys folder':
    'ключ взят из VARION_DEPLOY_KEY, а не из папки ключей',

  // varion login, logout, whoami
  'confirm the code {code} in the browser: {url} (valid for {minutes} min)':
    'подтверди код {code} в браузере: {url} (код действует {minutes} мин)',
  'signed in to {cabinet} as {name}': 'вход в {cabinet} выполнен: {name}',
  'created the developer key {fingerprint} ({file})':
    'создан ключ разработчика {fingerprint} ({file})',
  'the developer key was not added to your account ({error}); run varion login again':
    'ключ разработчика не добавлен в твою учётную запись ({error}) — выполни varion login ещё раз',
  'the developer key was not added to your account: {error}':
    'ключ разработчика не добавлен в твою учётную запись: {error}',
  'the developer key {fingerprint} is added to your account; the owner of a server approves it in the cabinet before your deploys go there (your own servers trust it already)':
    'ключ разработчика {fingerprint} добавлен в твою учётную запись; выкладки на чужой сервер пойдут после того, как его владелец одобрит ключ в кабинете (твои собственные серверы ему уже доверяют)',
  'this computer forgot the sign-in to {cabinet}; to revoke the token itself, remove this device in the cabinet':
    'этот компьютер забыл вход в {cabinet}; чтобы отозвать сам токен, удали это устройство в кабинете',
  'this computer is not signed in to {cabinet}': 'с этого компьютера не выполнен вход в {cabinet}',
  'your account may not deploy {env} to any of its servers: ask the owner for the right in the cabinet':
    'у твоей учётной записи нет права выкладывать {env} ни на один её сервер: попроси владельца дать его в кабинете',
  'your account has no server yet: run varion host on the machine the server will run on and open the link it shows':
    'у твоей учётной записи ещё нет сервера: запусти varion host на компьютере, где будет работать сервер, и открой ссылку, которую он покажет',
  '[deploy.{env}] server is missing, and the account has several servers; put the id of one into varion.toml:':
    'в varion.toml нет [deploy.{env}] server, а серверов у учётной записи несколько; впиши номер одного из них:',
  'which server does {env} go to?': 'на какой сервер выкладывать {env}?',
  number: 'номер',
  'no server was chosen': 'сервер не выбран',
  '{env} goes to the server {name}: written into varion.toml as [deploy.{env}] server':
    '{env} выкладывается на сервер {name}: записано в varion.toml как [deploy.{env}] server',
  '{env} goes to the server {name}; varion.toml is left as it is, add this line to its deploy.{env} table: {line}':
    '{env} выкладывается на сервер {name}; varion.toml остался без изменений, добавь в его таблицу deploy.{env} строку: {line}',
  'no server.toml in {dir}: run varion link in the folder of the server':
    'в {dir} нет server.toml: запусти varion link в папке сервера',
  'this server is {name} in the cabinet now: start it, and it is in the list once the review is passed':
    'этот сервер теперь {name} в кабинете: запусти его, и после проверки он появится в списке',
  'this computer is not signed in to {cabinet} yet: signing in':
    'с этого компьютера ещё не входили в {cabinet}: выполняю вход',
  'this computer is not signed in to {cabinet}: {command}':
    'с этого компьютера не выполнен вход в {cabinet}: {command}',
  'the cabinet no longer accepts the sign-in of this computer: {command}':
    'кабинет больше не принимает вход с этого компьютера: {command}',
  '{name} (account {id}) at {cabinet}': '{name} (учётная запись {id}) в {cabinet}',
  'no servers yet: create one in the cabinet or accept an invite':
    'серверов пока нет: создай сервер в кабинете или прими приглашение',
  'deploys to test, previews and prod': 'выкладки на test, превью и prod',
  'deploys to test and previews': 'выкладки на test и превью',
  'deploys to prod': 'выкладки на prod',
  'no deploys': 'без права выкладки',
};
