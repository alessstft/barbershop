# Проверки приёмника Apps Script (реальный `/exec`, 18.12.2026)

URL: `https://script.google.com/macros/s/AKfycbx0b2Z8W3N48lD0S7RpQyx8od0npJ35RH4BW5RZE3zoR9AElnyyf9qFqVlLrUL9UGTb8A/exec`

## Повтор `request_id` (И-05)

Запрос POST с существующим `request_id = REQ-BB636F53-9519-49DC-A451-BE6C33231AAC` (контрольная заявка) и теми же полями:

```json
{"ok":false,"error":"duplicate_request_id"}
```

Вторая строка в листе `leads` не появилась.

## Ошибка телефона (И-04, серверная проверка)

Запрос POST с `phone = "123"`:

```json
{"ok":false,"error":"invalid_phone","field":"phone"}
```

Строка в лист не записана.

## Статусы в листе `leads`

Через Google Sheets API обновлены две тестовые строки:

- `REQ-77617148-D654-42E0-8E6D-EA3412071C5A` («Тесты», combo, barber) → `visited`;
- `REQ-1C8886CB-43FE-47BB-A8C7-C2A68D609B22` («тест», beard, any) → `no_show`.

Контрольная заявка `REQ-BB636F53-9519-49DC-A451-BE6C33231AAC` остаётся в статусе `new`.
Часовой пояс таблицы установлен `Europe/Moscow`. Выгрузка — `../../pair-04/leads.csv` (9 строк данных).
