# Telegram-бот «Фейд Клаб»

Бот `@fadeclub_manager_bot` добавлен к сайту барбершопа:

- все ссылки Telegram на страницах сайта (`work/day-03/pair-02/site/*.html`) ведут на `https://t.me/fadeclub_manager_bot`;
- на `/start`, `/site`, `/help` и любое текстовое сообщение бот присылает ссылку на сайт
  `https://tz-09-barbershop-feyd-klab-nine.vercel.app/` и кнопки «Открыть сайт»,
  «Услуги и цены», «Записаться».

## Запуск

Нужен только Python 3 (сторонние библиотеки не требуются). Токен берётся из
переменной окружения `TELEGRAM_BOT_TOKEN`, в репозиторий его не записывайте.

Windows PowerShell:

```powershell
$env:TELEGRAM_BOT_TOKEN = "токен_из_BotFather"
python work/day-03/pair-02/bot/bot.py
```

Linux/macOS:

```sh
TELEGRAM_BOT_TOKEN="токен_из_BotFather" python work/day-03/pair-02/bot/bot.py
```

Чтобы бот работал постоянно, запустите его на сервере/хостинге с переменной
окружения `TELEGRAM_BOT_TOKEN` (или оставьте запущенным на компьютере).
Адрес сайта можно переопределить переменной `SITE_URL`.

## Безопасность

Токен бота — секрет. Если он попал в переписку или файл, отзовите его в
@BotFather командой `/revoke` и используйте новый токен только через
переменную окружения.
