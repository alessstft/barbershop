# ТЗ-09/2026 · ООО «Фейд Клаб» · сайт барбершопа «Фейд Клаб»

| Что | Ссылка |
|---|---|
| Сайт на GitHub Pages | [https://alessstft.github.io/tz-09-barbershop-feyd-klab/](https://alessstft.github.io/tz-09-barbershop-feyd-klab/) |
| Исходный код и документация | [репозиторий tz-09-barbershop-feyd-klab](https://github.com/alessstft/tz-09-barbershop-feyd-klab) |
| Google Таблица заявок «FadeClub — Bookings», лист `leads` | не создана (подготовлены `docs/leads-template.csv` и `apps-script/Code.gs`) |
| Дашборд DataLens «ФЕЙД КЛАБ — first_visit_nov_2026» | не создан |
| Публикация в Instagram | не опубликована (аккаунт проекта и ManyChat не созданы) |
| Публикация во ВКонтакте | не опубликована (сообщество проекта не создано; короткая ссылка `vk.cc` не создана) |
| Публикация в Telegram | не опубликована (канал проекта не создан; короткая ссылка `clck.ru` не создана) |
| Публикация в YouTube | не опубликована (канал проекта не создан) |
| Reel с автоответами ManyChat | не создан; план веток `СТРИЖКА` и `ПОДАРОК` описан в `docs/events.md` и `docs/prompts.md` |

**Идентификатор ресурса GA4:** временно установлен тег существующего учебного потока `G-TTW9BPFMER` (Winter Post, «My practice (Моя практика)»). Отдельный ресурс «ФЕЙД КЛАБ — сайт» (Москва GMT+03:00, рубль) и веб-поток для GitHub Pages ещё не созданы; после создания нужно заменить `G-TTW9BPFMER` на его `G-…` во всех 9 страницах.

**Доступ Viewer к ресурсу GA4 выдан:** не выдан — ресурс ещё не создан (e-mail Заказчика для доступа: `manager@fadeclub.example`).

**Публикация:** сайт опубликован на GitHub Pages из ветки `main` (корень репозитория, добавлен `.nojekyll`) по адресу https://alessstft.github.io/tz-09-barbershop-feyd-klab/ . Vercel не использовался. В `contacts.html` поле `data-endpoint` пока пустое: после создания Google Таблицы и веб-приложения Apps Script вставьте URL `/exec` и запушьте изменение в `main` — сайт обновится автоматически.

**Что лежит в репозитории:** 8 страниц и `404.html` (`index.html`, `services.html`, `masters.html`, `works.html`, `style-quiz.html`, `contacts.html`, `thanks.html`, `privacy.html`, `404.html`), `css/style.css`, `js/analytics.js`, `js/form.js`, `img/`, `files/price.pdf`, `apps-script/Code.gs`, `docs/prompts.md`, `docs/images.md`, `docs/events.md`, `docs/utm.csv`, `docs/report.md`, `docs/afisha.pdf`, `docs/qr-u-12.png`, `docs/leads-template.csv`, `screens/README.md`.

**Проверено локально:** 9 страниц на 375 / 768 / 1280 px без горизонтальной прокрутки; 64/64 проверок Playwright (события через `dataLayer`, фильтры, квиз, календарь и слоты, UTM, форма, `generate_lead` на мок-приёмнике с `{"ok": true}`, `form_error`, `.ics`, отсутствие PII); 14/14 проверок `Code.gs` на Node-моке. Реальные Google Таблица, Apps Script, отдельный поток GA4, ManyChat, DataLens, соцсети и Lighthouse пока не проверялись — это честно отмечено в `docs/report.md` и `screens/README.md`.

**Не получилось:** создать и наполнить Google Таблицу «FadeClub — Bookings» и развернуть приёмник Apps Script (нужен вход в Google-аккаунт), создать отдельный ресурс GA4 «ФЕЙД КЛАБ — сайт» и снять DebugView/Realtime, запустить ManyChat и публикации в четырёх соцсетях, создать короткие ссылки `vk.cc` / `clck.ru`, собрать DataLens и снять Lighthouse; история репозитория содержит один коммит с готовым сайтом вместо требуемых ТЗ 10 коммитов с «сырым» первым коммитом.

**Нейросеть использовалась для:** подготовки статических HTML, CSS и JavaScript по ТЗ-09/2026, текстов страниц по разделу 2, журнала запросов `docs/prompts.md`, черновиков `docs/events.md`, `docs/utm.csv`, `docs/report.md`, приёмника `apps-script/Code.gs`, а также для сборки локальных OG-картинок, прайса PDF, афиши и QR; изображения взяты с бесплатного фотостока Unsplash (источники — `docs/images.md`).
