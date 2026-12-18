#!/usr/bin/env python3
"""Telegram-бот барбершопа «Фейд Клаб».

Отвечает на /start и на любое сообщение, присылая ссылку на сайт
и кнопки перехода на основные разделы.

Запуск (токен НЕ храните в репозитории):
    Windows PowerShell:
        $env:TELEGRAM_BOT_TOKEN = "токен_из_BotFather"
        python bot.py
    Linux/macOS:
        TELEGRAM_BOT_TOKEN="токен_из_BotFather" python bot.py

Необязательно: SITE_URL — адрес сайта, по умолчанию Vercel-домен из ТЗ-09/2026.
"""

from __future__ import annotations

import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

TOKEN = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
SITE_URL = os.environ.get(
    "SITE_URL", "https://tz-09-barbershop-feyd-klab-nine.vercel.app/"
).rstrip("/") + "/"
API_URL = f"https://api.telegram.org/bot{TOKEN}/"

TEXT_GREETING = (
    "Здравствуйте! Это бот барбершопа «Фейд Клаб».\n\n"
    f"Сайт барбершопа: {SITE_URL}\n\n"
    "На сайте можно посмотреть услуги и цены, мастеров и работы, "
    "а также записаться онлайн. После записи через кнопку ниже "
    "подтверждение придёт вам в этот чат."
)


def api(method: str, **params):
    data = json.dumps(params).encode("utf-8") if params else None
    req = urllib.request.Request(
        API_URL + method,
        data=data,
        headers={"Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=60) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
    if not payload.get("ok"):
        raise RuntimeError(f"Telegram API error in {method}: {payload}")
    return payload.get("result")


def keyboard(chat_id: int) -> dict:
    booking_url = f"{SITE_URL}contacts.html?tg_id={int(chat_id)}"
    return {
        "inline_keyboard": [
            [{"text": "Записаться на сайте", "url": booking_url}],
            [
                {"text": "Открыть сайт", "url": SITE_URL},
                {"text": "Услуги и цены", "url": SITE_URL + "services.html"},
            ],
        ]
    }


def send_site_link(chat_id: int, text: str = TEXT_GREETING) -> None:
    api(
        "sendMessage",
        chat_id=chat_id,
        text=text,
        reply_markup=keyboard(chat_id),
        disable_web_page_preview=False,
    )


def handle_update(update: dict) -> None:
    message = update.get("message") or update.get("edited_message")
    if not message:
        return
    chat = message.get("chat") or {}
    chat_id = chat.get("id")
    if chat_id is None:
        return

    text = (message.get("text") or "").strip()
    command = text.split()[0].split("@")[0].lower() if text.startswith("/") else ""

    if command in ("/start", "/site", "/help", "/website"):
        send_site_link(chat_id)
    elif text:
        send_site_link(
            chat_id,
            "Сайт барбершопа «Фейд Клаб»: " + SITE_URL + "\n\n"
            "Нажмите «Записаться на сайте» — после заполнения формы "
            "подтверждение записи придёт вам в этот чат.",
        )


def main() -> int:
    if not TOKEN:
        print("Ошибка: задайте переменную окружения TELEGRAM_BOT_TOKEN.", file=sys.stderr)
        return 2

    me = api("getMe")
    print(f"Бот запущен: @{me.get('username')} (id {me.get('id')})")
    try:
        api(
            "setMyCommands",
            commands=[
                {"command": "start", "description": "Ссылка на сайт барбершопа"},
                {"command": "site", "description": "Открыть сайт"},
                {"command": "help", "description": "Помощь"},
            ],
        )
    except Exception as exc:  # noqa: BLE001
        print(f"Не удалось установить меню команд: {exc}", file=sys.stderr)

    offset = 0
    while True:
        try:
            updates = api(
                "getUpdates",
                offset=offset,
                timeout=30,
                allowed_updates=["message", "edited_message"],
            )
            for update in updates:
                offset = max(offset, int(update["update_id"]) + 1)
                try:
                    handle_update(update)
                except Exception as exc:  # noqa: BLE001
                    print(f"Ошибка обработки обновления: {exc}", file=sys.stderr)
        except urllib.error.HTTPError as exc:
            print(f"HTTP-ошибка Telegram API: {exc}", file=sys.stderr)
            time.sleep(3)
        except Exception as exc:  # noqa: BLE001
            print(f"Сетевая ошибка: {exc}", file=sys.stderr)
            time.sleep(3)


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except KeyboardInterrupt:
        print("Бот остановлен.")
