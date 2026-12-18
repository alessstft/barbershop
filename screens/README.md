# Скриншоты проверок ТЗ-09/2026

Сайт опубликован на Vercel: https://tz-09-barbershop-feyd-klab-nine.vercel.app , репозиторий: https://github.com/alessstft/tz-09-barbershop-feyd-klab (ветка `main`, точное имя по ТЗ; GitHub Pages не используется). Проверки выполнены 18.12.2026 на опубликованном сайте; ресурс GA4 «ФЕЙД КЛАБ — сайт» (Property ID `570861480`, поток `Сайт Фейд Клаб (Vercel)`, тег `G-VYX9BWJ7T5`), Google Таблица «FadeClub — Bookings» (лист `leads`) и приёмник Apps Script созданы и подключены.

## Что уже лежит в `screens/`

| Папка | Файлы | Что подтверждают |
|---|---|---|
| `screens/site/desktop/` | 14 PNG: `index.png`, `services.png`, `contacts-calendar.png`, `contacts-slot-selected.png`, `contacts-form-error.png`, `thanks.png`, `masters.png`, `masters-filter-barber.png`, `works.png`, `works-filter-fade.png`, `style-quiz.png`, `style-quiz-result.png`, `privacy.png`, `404.png` | страницы и состояния сайта на 1280 px: выбор слота 19.12.2026 18:00, ошибка телефона `123`, `thanks.png` — реальная заявка `REQ-BB636F53-9519-49DC-A451-BE6C33231AAC` на 19.12.2026 18:00, фильтры мастеров и работ, результат квиза |
| `screens/site/mobile/` | 8 PNG: `index.png`, `services.png`, `masters.png`, `works.png`, `style-quiz.png`, `contacts.png`, `privacy.png`, `404.png` | те же основные страницы на 375 px без горизонтальной прокрутки |
| `screens/network/` | `collect-events.png`, `collect-events.md`, `collect-events.json`, `file_download-check.txt`, `form_submit-check.txt`, `receiver-check.md` | перехват запросов `google-analytics.com/g/collect` с `tid=G-VYX9BWJ7T5` по всем 20 событиям раздела 4.2 (включая `generate_lead` с `lead_service=haircut`, `lead_master_level=any`, `lead_source=instagram`), проверка `file_download`, `form_submit`, реальный повтор `request_id` → `duplicate_request_id` и телефон `123` → `invalid_phone` на `/exec` |
| `screens/lighthouse/` | `lighthouse-mobile.report.html`, `lighthouse-mobile.report.json`, `lighthouse-mobile.png` | Lighthouse mobile на Vercel: Performance 93, Accessibility 100, SEO 100 (порог ≥ 70 / 90 / 90) |
| `screens/ga4/` | `README.md`, `realtime-overview.png` | сверка через Admin API: 7 параметров события (Event scope) и ключевые события `generate_lead`, `contact_click`, `messenger_click` созданы; системное `purchase` удалить нельзя; Realtime подтверждает `page_view`, `session_start`, `cta_click`; `realtime-overview.png` — реальный скрин Realtime overview GA4 (3 активных пользователя за 30 минут, карта, активность по минутам) |
| `screens/datalens/` | `leads-row.png` | реальный скрин листа `leads` Google Таблицы «FadeClub — Bookings»: 9 строк, контрольная заявка `REQ-BB636F53-…` в `new`, тестовые `visited` и `no_show`, телефон `+79001234567`, дата и время `2026-12-18 00:…` |

Дополнительно обновлены под домен Vercel: `docs/qr-u-12.png` и `docs/afisha.pdf`; `docs/leads-template.csv` выгружен из листа `leads` (9 строк данных, 1 `visited`, 1 `no_show`). **Исправление телефона:** 18.12.2026 через Sheets API во всех 9 строках телефон исправлен на `+79001234567`, столбец D переведён в текстовый формат, столбцу B задан формат `yyyy-mm-dd hh:mm:ss`, `docs/leads-template.csv` перевыгружен уже с «+» и полным временем; создан лист `utm`, доступ Viewer к таблице отправлен `manager@fadeclub.example`. В `apps-script/Code.gs` те же исправления закреплены для будущих строк, но развёрнутый в Apps Script старый код ещё нужно переразвернуть (контрольный POST после форматирования записал телефон без «+», тестовая строка удалена).

## Что осталось снять вручную

| Папка | Файл(ы) | Что снять |
|---|---|---|
| `screens/ga4/` | `<имя_события>.png` для всех 20 событий раздела 4.2 | события в GA4 DebugView с раскрытыми параметрами (обязательно `generate_lead`, `form_error`, `slot_select`, `service_view`, `cta_click`) — нужен вход в интерфейс GA4 |
| `screens/utm/` | `traffic-acquisition.png`; уже есть `short-links-check.md` | отчёт `Session source / medium` за период наблюдения 24–48 часов, не меньше 6 разных пар; короткие ссылки U-05–U-08 через `clck.ru` созданы и проверены следованием (все метки сохраняются, HTTP 200) |
| `screens/instagram/` | скриншоты 7.2: публикации/Reels `СТРИЖКА` и `ПОДАРОК`, ответы ManyChat в комментариях, Direct с кнопкой и ссылкой U-02 / U-03, адресные строки с метками, строка заявки в таблице и `generate_lead` | после запуска ManyChat и публикаций |
| `screens/reports/` | `snapshot.png`, `user-acquisition.png`, `traffic-campaign.png`, `traffic-content.png`, `landing-source.png`, `pages.png`, `events.png`, `key-events.png`, `tech.png`, `comparison.png`, `library.png` | стандартные отчёты 8.1 (данные GA4 ещё обрабатываются, нужен период 24–48 ч) |
| `screens/explore/` | `free-form.png`, `funnel-open.png`, `funnel-closed.png`, `funnel-realtime.png`, `path.png`, `reverse-path.png` | исследования 8.2 с индикатором качества данных |
| `screens/datalens/` | 3 вкладки дашборда «ФЕЙД КЛАБ — first_visit_nov_2026» | дашборд 8.4, включая индикатор «Клиент пришёл» |

## Как снять DebugView

1. Установи **Tag Assistant Companion** (Google) и подключись через https://tagassistant.google.com/ — либо временно добавь `debug_mode: true` в `gtag('config', 'G-VYX9BWJ7T5', …)` на время проверки (потом обязательно убери; `debug_mode: false` не отключает).
2. Открой U-01: `https://tz-09-barbershop-feyd-klab-nine.vercel.app/index.html?utm_source=instagram&utm_medium=social&utm_campaign=first_visit_nov_2026&utm_content=bio`.
3. GA4 → **Администрирование → Отображение данных → DebugView** → выбери своё устройство Chrome.
4. Выполни действие для события, кликни по нему в ленте, раскрой **Parameters** и сохрани скриншот как `screens/ga4/<имя_события>.png`.

События: `page_view`, `scroll`, `click`, `file_download`, `form_start`, `form_submit`, `generate_lead`, `cta_click`, `service_view`, `master_view`, `works_filter`, `face_quiz_complete`, `slot_select`, `gift_card_click`, `contact_click`, `messenger_click`, `social_click`, `form_error`, `promo_copy`, `map_open`.
