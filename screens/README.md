# Снимки проверок ТЗ-09/2026

Сайт опубликован на GitHub Pages (вместо Vercel): https://alessstft.github.io/tz-09-barbershop-feyd-klab/ , репозиторий https://github.com/alessstft/tz-09-barbershop-feyd-klab. Внешние проверки по разделам 4.6, 5.5, 7.2, 8 и 10 ТЗ-09/2026 **ещё не выполнены**, потому что Google Таблица и приёмник Apps Script не созданы, отдельный ресурс и поток GA4 «ФЕЙД КЛАБ — сайт» не заведены, ManyChat, соцсети и DataLens не настроены. Поэтому папка `screens/` пока содержит только этот перечень — пустые или поддельные снимки сюда не добавлялись.

Ожидаемые файлы после выполнения внешних шагов:

| Папка | Файлы по ТЗ | Что подтверждают |
|---|---|---|
| `screens/ga4/` | `<имя_события>.png` для всех 20 событий раздела 4.2 | событие и раскрытые параметры в DebugView (включая `generate_lead`, `form_error`, `slot_select`, `service_view`, `cta_click`) |
| `screens/utm/` | `traffic-acquisition.png` | не меньше 6 разных пар `Session source / medium` из реестра через 24–48 часов |
| `screens/instagram/` | снимки шагов 7.2: комментарий `СТРИЖКА` и `ПОДАРОК`, ответ в комментариях, Direct с кнопкой, адрес с метками U-02 / U-03, заявка в таблице и `generate_lead` | работа ManyChat и двух веток |
| `screens/reports/` | `snapshot.png`, `user-acquisition.png`, `traffic-campaign.png`, `traffic-content.png`, `landing-source.png`, `pages.png`, `events.png`, `key-events.png`, `tech.png`, `comparison.png`, `library.png` | стандартные отчёты 8.1 |
| `screens/explore/` | снимки исследований «ФЕЙД КЛАБ · Свободная форма», «Воронка», «Воронка со временем», «Путь», «Обратный путь» с индикатором качества данных | исследования 8.2 |
| `screens/datalens/` | три вкладки дашборда «ФЕЙД КЛАБ — first_visit_nov_2026» | дашборд 8.4 |
| `screens/lighthouse/` | отчёт/снимок главной в мобильном режиме | Performance ≥ 70, Accessibility ≥ 90, SEO ≥ 90 (раздел 3.3) |

Локально в этой работе подтверждены только код сайта, события через `window.dataLayer`, адаптивность 375/768/1280 px, календарь и слоты, форма и `.ics`, а также приёмник `Code.gs` на Node-моке; локальные подтверждения не заменяют снимки внешних систем.
