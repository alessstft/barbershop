# ТЗ-09/2026 · ООО «Фейд Клаб» · сайт барбершопа «Фейд Клаб»

| Что | Ссылка |
|---|---|
| Сайт на Vercel (основной) | [https://tz-09-barbershop-feyd-klab-nine.vercel.app](https://tz-09-barbershop-feyd-klab-nine.vercel.app) |
| Исходный код и документация | [https://github.com/alessstft/tz-09-barbershop-feyd-klab](https://github.com/alessstft/tz-09-barbershop-feyd-klab) (ветка `main`, файлы сайта в корне) |
| Google Таблица заявок «FadeClub — Bookings», лист `leads` | [https://docs.google.com/spreadsheets/d/1oJN9PCHBOWpsRqbCEkahw-W_Nxp7A0ljB5wNTyi0H2s/edit](https://docs.google.com/spreadsheets/d/1oJN9PCHBOWpsRqbCEkahw-W_Nxp7A0ljB5wNTyi0H2s/edit) (доступ по ссылке не открыт; приёмник Apps Script развёрнут, URL `/exec` прописан в `data-endpoint` формы `contacts.html`) |
| Дашборд DataLens «ФЕЙД КЛАБ — first_visit_nov_2026» | не создан (нужен аккаунт DataLens и выгрузки GA4 после периода 24–48 часов) |
| Публикация в Instagram | не опубликована (аккаунт проекта и ManyChat не созданы) |
| Публикация во ВКонтакте | не опубликована (сообщество проекта не создано); короткие ссылки U-05/U-06 созданы через `clck.ru`: https://clck.ru/3XiSup , https://clck.ru/3XiSur |
| Публикация в Telegram | не опубликована (канал проекта не создан); короткие ссылки U-07/U-08 созданы через `clck.ru`: https://clck.ru/3XiSum , https://clck.ru/3XiSus |
| Публикация в YouTube | не опубликована (канал проекта не создан) |
| Reel с автоответами ManyChat | не создан; ветки `СТРИЖКА` и `ПОДАРОК` описаны в `docs/prompts.md` и `docs/events.md`, ссылки U-02/U-03 — в `docs/utm.csv` |
| Документация проекта | [docs/prompts.md](docs/prompts.md) · [docs/images.md](docs/images.md) · [docs/events.md](docs/events.md) · [docs/utm.csv](docs/utm.csv) · [docs/report.md](docs/report.md) · [docs/afisha.pdf](docs/afisha.pdf) · [docs/qr-u-12.png](docs/qr-u-12.png) |

**Идентификатор ресурса GA4 (тег на всех 9 страницах):** `G-VYX9BWJ7T5` — отдельный ресурс «ФЕЙД КЛАБ — сайт» (Property ID `570861480`, Москва GMT+03:00, RUB), веб-поток `Сайт Фейд Клаб (Vercel)`. Enhanced measurement включён (включая Form interactions); 7 параметров события (`button_name`, `page_section`, `service_name`, `master_level`, `weekday`, `lead_service`, `messenger`) зарегистрированы как Event scope, ключевые события — `generate_lead`, `contact_click`, `messenger_click` (системное `purchase` через API удалить нельзя — остаётся стандартным; при необходимости снимается вручную в GA4 → Администрирование → События). `debug_mode` в коде отсутствует. Прежний тег `G-TTW9BPFMER` из другого проекта заменён во всех 9 страницах.
Доступ Viewer к ресурсу GA4 выдан: не выдан — требуется пригласить `manager@fadeclub.example` (учебный e-mail Заказчика) в Admin → Property access management.

## Состав репозитория

- 8 страниц и `404.html` (итого 9 HTML-файлов): `index.html`, `services.html`, `masters.html`, `works.html`, `style-quiz.html`, `contacts.html`, `thanks.html`, `privacy.html`, `404.html`.
- `css/style.css`, `js/analytics.js` (единственный файл с вызовом `gtag('event', …)`), `js/form.js`, `img/` (WebP/JPEG до 300 КБ, OG 1200 × 630, favicon), `files/price.pdf`.
- `apps-script/Code.gs`, `apps-script/README-setup.md`.
- `docs/`: `prompts.md`, `images.md`, `events.md`, `utm.csv`, `report.md`, `afisha.pdf`, `qr-u-12.png`, `leads-template.csv`, `reports/README.md`.
- `screens/`: `site/desktop/` (14 PNG), `site/mobile/` (8 PNG), `network/` (сводка 20 событий `collect` и проверки приёмника), `lighthouse/` (отчёт Lighthouse mobile и скриншот), `ga4/README.md`, а также README-заглушки для `utm/`, `instagram/`, `reports/`, `explore/`, `datalens/`.

## Публикация и проверки

Сайт опубликован на Vercel: https://tz-09-barbershop-feyd-klab-nine.vercel.app (ветка `main`, корень репозитория; GitHub Pages не используется). В `og:image` всех 9 страниц, `docs/utm.csv`, `docs/qr-u-12.png` и `docs/afisha.pdf` прописан домен Vercel. История репозитория содержит 12 коммитов: первый коммит — исходный результат нейросети, последующие — ручные исправления, документация и скриншоты.

**Проверено локально:** 9 страниц на 375 / 768 / 1280 px без горизонтальной прокрутки; 64/64 проверок Playwright (события через `dataLayer`, фильтры, квиз, календарь и слоты, UTM, форма, `generate_lead` только после `{"ok": true}`, `form_error`, `.ics`, отсутствие PII в событиях); 14/14 проверок `Code.gs` на Node-моке; все изображения WebP/JPEG до 300 КБ с `alt`, у 9 страниц свои `title`, `description`, Open Graph и favicon.

**Проверено на опубликованном сайте (18.12.2026):** реальная контрольная заявка «Приёмка ТЗ-09/2026» на 19.12.2026 18:00 отправлена через форму и записана в лист `leads` (номер `REQ-BB636F53-9519-49DC-A451-BE6C33231AAC`, UTM `instagram / social / first_visit_nov_2026 / bio`, скриншот `screens/site/desktop/thanks.png`). В выгрузке `docs/leads-template.csv` — только 13 заголовков; полная выгрузка листа `leads` (9 строк данных: контрольная `new`, одна тестовая `visited`, одна `no_show`) лежит в учебной работе `work/day-03/pair-04/leads.csv`. На опубликованном сайте перехвачены запросы `google-analytics.com/g/collect` с `tid=G-VYX9BWJ7T5` по всем 20 событиям раздела 4.2, включая `generate_lead` (`lead_service=haircut`, `lead_master_level=any`, `lead_source=instagram`) — сводка в `screens/network/collect-events.md` и `collect-events.png`. Реальный повтор `request_id` через `/exec` вернул `{"ok":false,"error":"duplicate_request_id"}`, телефон `123` — `{"ok":false,"error":"invalid_phone","field":"phone"}`. Lighthouse mobile на Vercel: Performance 93, Accessibility 100, SEO 100 (`screens/lighthouse/`).

**Найденная и исправленная уловка с телефоном.** Google Таблицы при `appendRow` превращали `+79001234567` в число `79001234567` без плюса, а `created_at` — в дату с форматом без ведущего нуля. В `apps-script/Code.gs` исправлено: столбец D (`phone`) форматируется как текст до записи, столбец B (`created_at`) — как `yyyy-mm-dd hh:mm:ss`, а `setupLeadsSheet()` возвращает «+» уже записанным строкам. Исправленный `Code.gs` ещё нужно повторно развернуть в Google Apps Script и запустить `setupLeadsSheet()`, после чего перевыгрузить `leads.csv`; в выгрузке от 18.12.2026 телефон ещё без ведущего «+».

**Не получилось:** снять 20 скриншотов DebugView (`screens/ga4/<событие>.png`) — нужен вход в интерфейс GA4 и Tag Assistant Companion / временный `debug_mode: true`; снять стандартные отчёты и исследования GA4 (данные за 17–18.12.2026 ещё обрабатываются, нужен период 24–48 часов); настроить ManyChat и две ветки `СТРИЖКА`/`ПОДАРОК`, создать публикации в Instagram, ВКонтакте, Telegram и YouTube, заменить `blogger_1/2` на реальные ники партнёров; провести проверки 5.5 (переход из публикаций) и 7.2; короткие ссылки U-05–U-08 через `clck.ru` уже созданы и проверены следованием (`screens/utm/short-links-check.md`); собрать дашборд DataLens и вкладки «Трафик», «Заявки», «Кампании»; создать Custom insight и зафиксировать модель/окно атрибуции; выдать доступ Viewer к GA4 и к таблице для `manager@fadeclub.example`; повторно развернуть исправленный `Code.gs` и перевыгрузить `leads.csv` с телефоном в формате `+7XXXXXXXXXX`. Также первый коммит содержит исходный сгенерированный сайт целиком, без отдельного «черновика».

**Нейросеть использовалась для:** подготовки статических HTML, CSS и JavaScript по ТЗ-09/2026, текстов страниц по разделу 2, журнала запросов `docs/prompts.md`, реестров `docs/events.md` и `docs/utm.csv`, аналитической записки `docs/report.md`, приёмника `apps-script/Code.gs`, а также для сборки локальных OG-картинок, прайса PDF, афиши и QR; изображения взяты с бесплатного фотостока Unsplash (источники — `docs/images.md`).
