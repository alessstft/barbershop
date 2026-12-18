# Проверка событий в Network (запросы `collect`)

> **Историческая отметка:** захват выполнен 18.12.2026 до замены соцсетей, поэтому в сохранённых запросах ниже используются прежние метки `utm_source=instagram` / `lead_source=instagram` и `network=instagram`. После замены соцсетей актуальны только `youtube` и `telegram`; текущий реестр — `pair-03/docs/utm.csv`, актуальная проверка сайта — `screens/site/youtube-check.json`. Сырые логи не переписывались.

Проверка выполнена 18.12.2026 в headless Chrome 158 (1280×900) на опубликованном сайте Vercel: https://tz-09-barbershop-feyd-klab-nine.vercel.app.

Во всех перехваченных запросах `google-analytics.com/g/collect` параметр `tid=G-VYX9BWJ7T5` — новый поток ресурса «ФЕЙД КЛАБ — сайт».
UTM-метки U-01 (`utm_source=instagram`, `utm_medium=social`, `utm_campaign=first_visit_nov_2026`, `utm_content=bio`) сохраняются в `dl` и `sessionStorage`.

**Как снимались доказательства:**
- Реальная контрольная заявка «Приёмка ТЗ-09/2026» на 19.12.2026 18:00 отправлена в Apps Script в первом прогоне; открылась `thanks.html` с номером `REQ-BB636F53-9519-49DC-A451-BE6C33231AAC` (скриншот `screens/site/desktop/thanks.png`), строка есть в листе `leads` (всего 9 строк данных; выгрузка — `pair-04/leads.csv`). Повтор того же `request_id` через `/exec` вернул `duplicate_request_id`, телефон `123` — `invalid_phone` (`receiver-check.md`).
- Повторные прогоны для перехвата событий выполнялись с подменой ответа Apps Script на `{"ok":true}` через CDP Fetch, чтобы не создавать дубли строк в Google Таблице.
- GA4 отправляет события пакетами (POST, несколько событий в теле через перевод строки), поэтому в скрипте тело запроса разбиралось построчно.
- Скриншоты DebugView (`screens/ga4/<событие>.png`) нужно снять вручную в браузере с включённым debug-режимом (Tag Assistant Companion / tagassistant.google.com или временный `debug_mode: true`) — из headless-браузера без входа в аккаунт GA4 это недоступно.

## Все 20 событий раздела 4.2

| # | Событие | Тип | Страница (`dl`) | Параметры | Комментарий |
|---|---|---|---|---|---|
| 1 | `page_view` | авто (gtag config) | https://tz-09-barbershop-feyd-klab-nine.vercel.app/index.html?utm_source=instagram&utm_medium=social&utm_campaign=first_visit_nov_2026&utm_content=bio | `page_location, page_title` | Enhanced measurement / gtag |
| 2 | `scroll` | авто (Enhanced measurement) | https://tz-09-barbershop-feyd-klab-nine.vercel.app/index.html?utm_source=instagram&utm_medium=social&utm_campaign=first_visit_nov_2026&utm_content=bio | `percent_scrolled=90` | прокрутка до 90 % |
| 3 | `click` | авто (Enhanced measurement) | https://tz-09-barbershop-feyd-klab-nine.vercel.app/contacts.html | `link_url=https://t.me/fadeclub_manager, outbound=true` | клик по внешней ссылке |
| 4 | `file_download` | авто (Enhanced measurement) | https://tz-09-barbershop-feyd-klab-nine.vercel.app/services.html | `file_name=/files/price.pdf, file_extension=pdf, link_url=https://tz-09-barbershop-feyd-klab-nine.vercel.app/files/price.pdf` | скачивание прайса PDF; см. file_download-check.txt |
| 5 | `form_start` | авто (Enhanced measurement) | https://tz-09-barbershop-feyd-klab-nine.vercel.app/contacts.html?service=haircut | `form_id=lead-form` | первое поле формы |
| 6 | `form_submit` | своё (form.js) | https://tz-09-barbershop-feyd-klab-nine.vercel.app/contacts.html | `form_id=lead-form` | добавлено в form.js, т.к. Enhanced measurement не шлёт form_submit для AJAX-формы с preventDefault(); см. form_submit-check.txt |
| 7 | `generate_lead` | своё (form.js), ключевое | https://tz-09-barbershop-feyd-klab-nine.vercel.app/contacts.html?utm_source=instagram&utm_medium=social&utm_campaign=first_visit_nov_2026&utm_content=bio | `lead_service=haircut, lead_master_level=any, lead_source=instagram` | после ответа приёмника {"ok":true}; ключевое событие |
| 8 | `cta_click` | своё (analytics.js) | https://tz-09-barbershop-feyd-klab-nine.vercel.app/index.html?utm_source=instagram&utm_medium=social&utm_campaign=first_visit_nov_2026&utm_content=bio | `button_name=hero_trial, page_section=hero` | клик по кнопке «Записаться» |
| 9 | `service_view` | своё (analytics.js) | https://tz-09-barbershop-feyd-klab-nine.vercel.app/services.html | `service_name=haircut` | клик по услуге |
| 10 | `master_view` | своё (analytics.js) | https://tz-09-barbershop-feyd-klab-nine.vercel.app/masters.html | `master_level=barber, master_id=filter_barber` | фильтр/карточка мастера |
| 11 | `works_filter` | своё (analytics.js) | https://tz-09-barbershop-feyd-klab-nine.vercel.app/works.html | `haircut_type=fade` | фильтр работ |
| 12 | `face_quiz_complete` | своё (form.js) | https://tz-09-barbershop-feyd-klab-nine.vercel.app/style-quiz.html | `face_shape=oval` | прохождение квиза из 4 вопросов |
| 13 | `slot_select` | своё (form.js) | https://tz-09-barbershop-feyd-klab-nine.vercel.app/contacts.html?service=haircut | `slot_date=2026-12-19, slot_time=18:00, weekday=суббота` | выбор слота 19.12.2026 18:00 |
| 14 | `gift_card_click` | своё (analytics.js) | https://tz-09-barbershop-feyd-klab-nine.vercel.app/index.html?utm_source=instagram&utm_medium=social&utm_campaign=first_visit_nov_2026&utm_content=bio | `gift_amount=2000` | клик по сертификату |
| 15 | `contact_click` | своё (analytics.js) | https://tz-09-barbershop-feyd-klab-nine.vercel.app/contacts.html | `contact_type=phone` | клик по телефону/e-mail |
| 16 | `messenger_click` | своё (analytics.js) | https://tz-09-barbershop-feyd-klab-nine.vercel.app/contacts.html | `messenger=telegram / whatsapp` | клик по кнопке мессенджера |
| 17 | `social_click` | своё (analytics.js) | https://tz-09-barbershop-feyd-klab-nine.vercel.app/contacts.html | `network=instagram, page_section=footer` | клик по соцсети в подвале |
| 18 | `form_error` | своё (form.js) | https://tz-09-barbershop-feyd-klab-nine.vercel.app/contacts.html | `field_name=phone, error_type=format` | неверный телефон 123; см. form_submit-check.txt |
| 19 | `promo_copy` | своё (form.js) | https://tz-09-barbershop-feyd-klab-nine.vercel.app/style-quiz.html | `promo_code=FIRST20` | копирование промокода |
| 20 | `map_open` | своё (analytics.js) | https://tz-09-barbershop-feyd-klab-nine.vercel.app/contacts.html | `map_service=yandex_maps` | клик по ссылке на карту |

## Ключевые события и параметры

```text
generate_lead: en=generate_lead
  ep.lead_service=haircut
  ep.lead_master_level=any
  ep.lead_source=instagram
  dl=https://tz-09-barbershop-feyd-klab-nine.vercel.app/contacts.html?utm_source=instagram&utm_medium=social&utm_campaign=first_visit_nov_2026&utm_content=bio

cta_click: en=cta_click
  ep.button_name=hero_trial
  ep.page_section=hero
  dl=https://tz-09-barbershop-feyd-klab-nine.vercel.app/index.html?utm_source=instagram&utm_medium=social&utm_campaign=first_visit_nov_2026&utm_content=bio

slot_select: en=slot_select
  ep.slot_date=2026-12-19
  ep.slot_time=18:00
  ep.weekday=суббота
```

## Файлы проверки
- `collect-events.png` — сводная таблица перехваченных событий (сгенерирована по данным перехвата).
- `file_download-check.txt` — вывод проверки `file_download` (Enhanced measurement, один запрос после отката дублирующего `data-event`).
- `form_submit-check.txt` — вывод проверки `form_submit` и `form_error` после добавления явного `track('form_submit')` в `js/form.js`.
- `collect-events.json` — машиночитаемый список 20 событий и параметров.
- `receiver-check.md` — реальные проверки `/exec`: повтор `request_id` → `duplicate_request_id`, телефон `123` → `invalid_phone`, статусы `visited` / `no_show`.

## Что осталось снять вручную (GA4 DebugView)

В `screens/ga4/` нужны 20 скриншотов `<имя_события>.png` из DebugView с раскрытыми параметрами. Включи debug-режим через Tag Assistant Companion (tagassistant.google.com) или временный `debug_mode: true`, обнови сайт, открой GA4 → Администрирование → Отображение данных → DebugView и пройди события по чек-листу выше. Настройки ресурса (7 параметров и 3 ключевых события) уже созданы — см. `screens/ga4/README.md`.
