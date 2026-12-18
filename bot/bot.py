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
import re
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request

TOKEN = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
SITE_URL = os.environ.get(
    "SITE_URL", "https://tz-09-barbershop-feyd-klab-nine.vercel.app/"
).rstrip("/") + "/"
API_URL = f"https://api.telegram.org/bot{TOKEN}/"
NTFY_TOPIC = os.environ.get(
    "NTFY_TOPIC", "fadeclub_book_9c4e7a1d2b6f8e3a5d0c4b7f9e1a6c2d"
)

SERVICE_LABELS = {
    "haircut": "Стрижка",
    "beard": "Моделирование бороды",
    "combo": "Стрижка + борода",
    "kids": "Детская стрижка (до 12 лет)",
    "father_son": "«Отец + сын»",
    "gift_card": "Сертификат",
}
MASTER_LABELS = {
    "any": "Любой мастер",
    "barber": "Барбер",
    "top": "Топ-барбер",
    "brand": "Бренд-барбер",
}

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


def format_slot_ru(slot: str) -> str:
    m = re.match(r"^(\d{4})-(\d{2})-(\d{2}) (\d{2}:\d{2})$", str(slot or ""))
    return f"{m.group(3)}.{m.group(2)}.{m.group(1)}, {m.group(4)}" if m else str(slot or "")


def send_booking_confirmation(chat_id: str, booking: dict) -> None:
    name = str(booking.get("name") or "").strip()
    service = SERVICE_LABELS.get(booking.get("service"), booking.get("service") or "")
    master = MASTER_LABELS.get(booking.get("master_level"), booking.get("master_level") or "")
    greeting = f"Здравствуйте, {name}!\n" if name else ""
    text = (
        "✅ Вы успешно записаны в барбершоп «Фейд Клаб»!\n\n"
        + greeting
        + f"Номер записи: {booking.get('request_id', '')}\n"
        + f"Услуга: {service}\n"
        + f"Мастер: {master}\n"
        + f"Дата и время: {format_slot_ru(booking.get('slot', ''))}\n"
        + "Адрес: 614 111, г. Новоозёрск, ул. Кузнечная, д. 5\n"
        + "Телефон: +7 (900) 909-09-90\n"
        + f"Сайт: {SITE_URL}"
    )
    api(
        "sendMessage",
        chat_id=int(chat_id),
        text=text,
        disable_web_page_preview=True,
    )


def relay_worker() -> None:
    """Слушает события сайта о новых заявках и присылает подтверждение в Telegram."""
    seen: list[str] = []
    seen_set: set[str] = set()
    while True:
        try:
            since = str(max(0, int(time.time()) - 10))
            url = f"https://ntfy.sh/{NTFY_TOPIC}/json?poll=1&since={since}"
            with urllib.request.urlopen(url, timeout=20) as resp:
                body = resp.read().decode("utf-8", "replace")
            for line in body.splitlines():
                line = line.strip()
                if not line:
                    continue
                try:
                    event = json.loads(line)
                except Exception:
                    continue
                if event.get("event") != "message":
                    continue
                event_id = str(event.get("id") or "")
                if not event_id or event_id in seen_set:
                    continue
                seen.append(event_id)
                seen_set.add(event_id)
                if len(seen) > 500:
                    old = seen.pop(0)
                    seen_set.discard(old)
                try:
                    data = json.loads(event.get("message") or "")
                except Exception:
                    continue
                chat_id = str(data.get("chat_id") or "").strip()
                if not re.fullmatch(r"\d{5,20}", chat_id):
                    continue
                try:
                    send_booking_confirmation(chat_id, data)
                    print(
                        f"Отправлено подтверждение в чат {chat_id} "
                        f"по заявке {data.get('request_id')}"
                    )
                except Exception as exc:  # noqa: BLE001
                    print(f"Ошибка отправки подтверждения: {exc}", file=sys.stderr)
        except Exception as exc:  # noqa: BLE001
            print(f"Ошибка опроса ntfy: {exc}", file=sys.stderr)
        time.sleep(3)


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

    threading.Thread(target=relay_worker, daemon=True).start()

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
