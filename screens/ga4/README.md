# GA4 · ресурс «ФЕЙД КЛАБ — сайт» (сверка через Admin API, 18.12.2026)

- Property ID: `570861480` (аккаунт «Зимняя академия», `accounts/420617570`)
- Название: «ФЕЙД КЛАБ — сайт», часовой пояс `Europe/Moscow`, валюта `RUB`
- Поток: «Сайт Фейд Клаб (Vercel)», Measurement ID `G-VYX9BWJ7T5`, URL `https://tz-09-barbershop-feyd-klab-nine.vercel.app`

## Пользовательские параметры события (scope EVENT) — созданы 7 из 7

| parameterName | displayName |
|---|---|
| `button_name` | `button_name` |
| `page_section` | `page_section` |
| `service_name` | `service_name` |
| `master_level` | `master_level` |
| `weekday` | `weekday` |
| `lead_service` | `lead_service` |
| `messenger` | `messenger` |

## Ключевые события

Добавлены: `generate_lead`, `contact_click`, `messenger_click`.

Удалены дефолтные `close_convert_lead` и `qualify_lead`. Системное `purchase` удалить через API нельзя (Google возвращает `The event cannot be deleted`), оно остаётся в списке ключевых как стандартное; при необходимости снять отметку вручную в GA4 → Администрирование → События.

## Realtime Data API (18.12.2026)

В Realtime подтверждены `page_view` (4), `session_start` (2), `cta_click` (1), `first_visit` (1), `user_engagement` (1).

Стандартный отчёт за 17–18.12.2026 через Data API пока пуст: данные ещё не обработаны (нужно 24–48 часов). Realtime API 18.12.2026 подтверждает `page_view`, `session_start`, `first_visit` (1 активный пользователь, Россия). Реальный скрин Realtime overview сохранён в `realtime-overview.png` (18.12.2026: 3 активных пользователя за 30 минут, карта Москвы, активность по минутам). Атрибуция ресурса (Admin API v1alpha `attributionSettings`): модель `PAID_AND_ORGANIC_CHANNELS_DATA_DRIVEN` (Data-driven), окно 30 дней для acquisition conversion events и 90 дней для other conversion events; retention событий 2 месяца, пользователей 14 месяцев. Скриншоты DebugView и отчётов в интерфейсе GA4 ещё не сняты; Custom insight не создан.

## Доступ Viewer для `manager@fadeclub.example`

18.12.2026 выполнен `POST https://analyticsadmin.googleapis.com/v1alpha/properties/570861480/accessBindings` с телом `{"user":"manager@fadeclub.example","roles":["predefinedRoles/viewer"]}` (scope `analytics.manage.users`). Ответ: **404 NOT_FOUND** — `Provided email address manager@fadeclub.example could not be found`. Причина: адрес в зарезервированном домене `.example` не является реальным Google-аккаунтом, поэтому GA4 не может выдать ему роль. Текущий список `accessBindings` содержит только `alesssftf@gmail.com` (`predefinedRoles/admin`). Чтобы выдать Viewer, нужен реальный Google-адрес; Drive-приглашение к таблице на этот адрес API принял (`reader`), но принять его несуществующий аккаунт не сможет.
