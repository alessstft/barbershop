# ТЗ-09/2026 · ООО «Фейд Клаб» · сайт барбершопа «Фейд Клаб»

| Что | Ссылка |
|---|---|
| Сайт на Vercel (основной) | [https://tz-09-barbershop-feyd-klab-nine.vercel.app](https://tz-09-barbershop-feyd-klab-nine.vercel.app) |
| Сайт на GitHub Pages | не работает (404) — репозиторий переименован в `tz-09-barbershop-feyd-klab-`, основной адрес — Vercel |
| Исходный код и документация | [репозиторий tz-09-barbershop-feyd-klab-](https://github.com/alessstft/tz-09-barbershop-feyd-klab-) (старый адрес `alessstft/barbershop` перенаправляет) |
| Google Таблица заявок «FadeClub — Bookings», лист `leads` | создана; приёмник Apps Script развёрнут, URL `/exec` подключён в `contacts.html`; в таблице 3 тестовые строки (20.12 12:00, 20.12 13:00, 19.12 18:00) |
| Скриншоты сайта и проверки Network | `screens/site/desktop/` (14 шт.), `screens/site/mobile/` (8 шт.), `screens/network/` (сводка 20 событий `collect`) |
| Дашборд DataLens «ФЕЙД КЛАБ — first_visit_nov_2026» | не создан |
| Публикация в Instagram | не опубликована (аккаунт проекта и ManyChat не созданы) |
| Публикация во ВКонтакте | не опубликована (сообщество проекта не создано; короткая ссылка `vk.cc` не создана) |
| Публикация в Telegram | не опубликована (канал проекта не создан; короткая ссылка `clck.ru` не создана) |
| Публикация в YouTube | не опубликована (канал проекта не создан) |
| Reel с автоответами ManyChat | не создан; план веток `СТРИЖКА` и `ПОДАРОК` описан в `docs/events.md` и `docs/prompts.md` |

**Идентификатор ресурса GA4:** отдельный ресурс «ФЕЙД КЛАБ — сайт» (Москва GMT+03:00, рубль) и веб-поток `Сайт Фейд Клаб (Vercel)` созданы; на всех 9 страницах установлен тег `G-VYX9BWJ7T5` (старый `G-TTW9BPFMER` заменён). Enhanced measurement включён (включая Form interactions). Отметка ключевых событий (`generate_lead`, `contact_click`, `messenger_click`) и регистрация 7 параметров события в интерфейсе GA4 ещё не подтверждены: на скриншоте вкладки Key events были только стандартные `purchase`, `qualify_lead`, `close_convert_lead`, а Recent events заполняется в течение 24 часов.

**Доступ Viewer к ресурсу GA4 выдан:** не выдан — ресурс создан, нужно пригласить `manager@fadeclub.example` в Admin → Property access management.

**Публикация:** сайт опубликован на Vercel — https://tz-09-barbershop-feyd-klab-nine.vercel.app (ветка `main`, корень репозитория). GitHub Pages по старому адресу отдаёт 404 (репозиторий переименован в `tz-09-barbershop-feyd-klab-`). В `contacts.html` подключён URL `/exec` веб-приложения Apps Script — форма отправляет заявки в лист `leads` Google Таблицы «FadeClub — Bookings». В `og:image` и `docs/utm.csv` прописан домен Vercel.

**Что лежит в репозитории:** 8 страниц и `404.html` (`index.html`, `services.html`, `masters.html`, `works.html`, `style-quiz.html`, `contacts.html`, `thanks.html`, `privacy.html`, `404.html`), `css/style.css`, `js/analytics.js`, `js/form.js`, `img/`, `files/price.pdf`, `apps-script/Code.gs`, `docs/prompts.md`, `docs/images.md`, `docs/events.md`, `docs/utm.csv`, `docs/report.md`, `docs/afisha.pdf`, `docs/qr-u-12.png`, `docs/leads-template.csv`, `screens/README.md`, `screens/site/desktop/`, `screens/site/mobile/`, `screens/network/`.

**Проверено локально:** 9 страниц на 375 / 768 / 1280 px без горизонтальной прокрутки; 64/64 проверок Playwright (события через `dataLayer`, фильтры, квиз, календарь и слоты, UTM, форма, `generate_lead` на мок-приёмнике с `{"ok": true}`, `form_error`, `.ics`, отсутствие PII); 14/14 проверок `Code.gs` на Node-моке.

**Проверено на опубликованном сайте (18.12.2026):** реальная заявка «Приёмка ТЗ-09/2026» на 19.12.2026 18:00 отправлена через форму и записана в лист `leads` (номер `REQ-BB636F53-9519-49DC-A451-BE6C33231AAC`, скриншот `screens/site/desktop/thanks.png`); ранее в таблице уже были 2 тестовые строки на 20.12.2026 12:00 и 13:00. В Network перехвачены запросы `google-analytics.com/g/collect` с `tid=G-VYX9BWJ7T5` по всем 20 событиям раздела 4.2, включая `generate_lead` с `lead_service=haircut`, `lead_master_level=any`, `lead_source=instagram` (сводка — `screens/network/collect-events.png` и `collect-events.md`). Для `form_submit` добавлен явный вызов в `js/form.js` (Enhanced measurement не отправляет его для AJAX-формы с `preventDefault()`). Сняты скриншоты сайта desktop/mobile и сводка Network.

**Не получилось:** снять 20 скриншотов DebugView (`screens/ga4/<событие>.png`) — для этого нужен вход в аккаунт GA4 и расширение Google Analytics Debugger в браузере; запустить ManyChat и публикации в четырёх соцсетях, создать короткие ссылки `vk.cc` / `clck.ru`, собрать DataLens и снять Lighthouse. История репозитория содержит более 10 коммитов, но первый коммит — уже готовый сайт, а не «сырой» по ТЗ.

**Нейросеть использовалась для:** подготовки статических HTML, CSS и JavaScript по ТЗ-09/2026, текстов страниц по разделу 2, журнала запросов `docs/prompts.md`, черновиков `docs/events.md`, `docs/utm.csv`, `docs/report.md`, приёмника `apps-script/Code.gs`, а также для сборки локальных OG-картинок, прайса PDF, афиши и QR; изображения взяты с бесплатного фотостока Unsplash (источники — `docs/images.md`).
