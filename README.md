# ТЗ-09/2026 · ООО «Фейд Клаб» · сайт барбершопа «Фейд Клаб»

| Что | Ссылка |
|---|---|
| Сайт на Vercel (основной) | [https://tz-09-barbershop-feyd-klab-nine.vercel.app](https://tz-09-barbershop-feyd-klab-nine.vercel.app) |
| Сайт на GitHub Pages (зеркало) | [https://alessstft.github.io/barbershop/](https://alessstft.github.io/barbershop/) |
| Исходный код и документация | [репозиторий barbershop](https://github.com/alessstft/barbershop) |
| Google Таблица заявок «FadeClub — Bookings», лист `leads` | создана; приёмник Apps Script развёрнут, URL `/exec` подключён в `contacts.html` |
| Дашборд DataLens «ФЕЙД КЛАБ — first_visit_nov_2026» | не создан |
| Публикация в Instagram | не опубликована (аккаунт проекта и ManyChat не созданы) |
| Публикация во ВКонтакте | не опубликована (сообщество проекта не создано; короткая ссылка `vk.cc` не создана) |
| Публикация в Telegram | не опубликована (канал проекта не создан; короткая ссылка `clck.ru` не создана) |
| Публикация в YouTube | не опубликована (канал проекта не создан) |
| Reel с автоответами ManyChat | не создан; план веток `СТРИЖКА` и `ПОДАРОК` описан в `docs/events.md` и `docs/prompts.md` |

**Идентификатор ресурса GA4:** отдельный ресурс «ФЕЙД КЛАБ — сайт» (Москва GMT+03:00, рубль) и веб-поток `Сайт Фейд Клаб (Vercel)` созданы; на всех 9 страницах установлен тег `G-VYX9BWJ7T5`. Enhanced measurement включён (включая Form interactions), 7 параметров события зарегистрированы, ключевые события — `generate_lead`, `contact_click`, `messenger_click`.

**Доступ Viewer к ресурсу GA4 выдан:** не выдан — ресурс ещё не создан (e-mail Заказчика для доступа: `manager@fadeclub.example`).

**Публикация:** сайт опубликован на Vercel — https://tz-09-barbershop-feyd-klab-nine.vercel.app (ветка `main`, корень репозитория), зеркало на GitHub Pages — https://alessstft.github.io/barbershop/ . В `contacts.html` подключён URL `/exec` веб-приложения Apps Script — форма отправляет заявки в лист `leads` Google Таблицы «FadeClub — Bookings».

**Что лежит в репозитории:** 8 страниц и `404.html` (`index.html`, `services.html`, `masters.html`, `works.html`, `style-quiz.html`, `contacts.html`, `thanks.html`, `privacy.html`, `404.html`), `css/style.css`, `js/analytics.js`, `js/form.js`, `img/`, `files/price.pdf`, `apps-script/Code.gs`, `docs/prompts.md`, `docs/images.md`, `docs/events.md`, `docs/utm.csv`, `docs/report.md`, `docs/afisha.pdf`, `docs/qr-u-12.png`, `docs/leads-template.csv`, `screens/README.md`.

**Проверено локально:** 9 страниц на 375 / 768 / 1280 px без горизонтальной прокрутки; 64/64 проверок Playwright (события через `dataLayer`, фильтры, квиз, календарь и слоты, UTM, форма, `generate_lead` на мок-приёмнике с `{"ok": true}`, `form_error`, `.ics`, отсутствие PII); 14/14 проверок `Code.gs` на Node-моке. Реальные Google Таблица и Apps Script созданы и подключены; ресурс GA4 «ФЕЙД КЛАБ — сайт» и поток `Сайт Фейд Клаб (Vercel)` созданы, тег `G-VYX9BWJ7T5` установлен во всех 9 страницах; ManyChat, DataLens, соцсети и Lighthouse пока не проверялись — это честно отмечено в `docs/report.md` и `screens/README.md`.

**Не получилось:** снять DebugView/Realtime по всем 20 событиям, запустить ManyChat и публикации в четырёх соцсетях, создать короткие ссылки `vk.cc` / `clck.ru`, собрать DataLens и снять Lighthouse; история репозитория содержит 6 коммитов с готовым сайтом вместо требуемых ТЗ 10 коммитов с «сырым» первым коммитом.

**Нейросеть использовалась для:** подготовки статических HTML, CSS и JavaScript по ТЗ-09/2026, текстов страниц по разделу 2, журнала запросов `docs/prompts.md`, черновиков `docs/events.md`, `docs/utm.csv`, `docs/report.md`, приёмника `apps-script/Code.gs`, а также для сборки локальных OG-картинок, прайса PDF, афиши и QR; изображения взяты с бесплатного фотостока Unsplash (источники — `docs/images.md`).
