# SoundPath

Приложение артиста: релизы, обложки, плеер, оценки друзей, статистика и оценка пути.

## Как получить .exe и .apk (без установки Android Studio)
1. Создай репозиторий на github.com и загрузи в него все файлы этой папки (включая скрытую папку .github).
2. Открой вкладку Actions — сборка запустится сама (или нажми Run workflow).
3. Через 5–10 минут внизу страницы сборки, в разделе Artifacts, скачай:
   - SoundPath-windows-exe — установщик и portable .exe
   - SoundPath-android-apk — app-debug.apk

## Локально
- ПК: `npm install`, затем `npm start` (запуск) или `npm run dist:win` (сборка .exe, на Windows)
- Android: нужен Android Studio, `npx cap add android && npx cap sync android && npx cap open android`

APK установи на телефон, разрешив установку из неизвестных источников.
Изменить интерфейс — редактируй www/index.html.
