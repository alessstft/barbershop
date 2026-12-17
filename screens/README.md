# Скриншоты проверок ТЗ-09/2026

Сайт опубликован на Vercel: https://tz-09-barbershop-feyd-klab-nine.vercel.app , репозиторий: https://github.com/alessstft/tz-09-barbershop-feyd-klab- (старый адрес `alessstft/barbershop` перенаправляет; GitHub Pages по старому URL отдаёт 404). Проверки выполнены 18.12.2026 на опубликованном сайте; ресурс GA4 «ФЕЙД КЛАБ — сайт» (поток `Сайт Фейд Клаб (Vercel)`, тег `G-VYX9BWJ7T5`), Google Таблица «FadeClub — Bookings» (лист `leads`) и приёмник Apps Script созданы и подключены.

## Что уже лежит в `screens/`

| Папка | Файлы | Что подтверждают |
|---|---|---|
| `screens/site/desktop/` | 14 PNG: `index.png`, `services.png`, `contacts-calendar.png`, `contacts-slot-selected.png`, `contacts-form-error.png`, `thanks.png`, `masters.png`, `masters-filter-barber.png`, `works.png`, `works-filter-fade.png`, `style-quiz.png`, `style-quiz-result.png`, `privacy.png`, `404.png` | страницы и состояния сайта на 1280 px: выбор слота 19.12.2026 18:00, ошибка телефона `123`, `thanks.png` — реальная заявка `REQ-BB636F53-9519-49DC-A451-BE6C33231AAC` на 19.12.2026 18:00, фильтры мастеров и работ, результат квиза |
| `screens/site/mobile/` | 8 PNG: `index.png`, `services.png`, `masters.png`, `works.png`, `style-quiz.png`, `contacts.png`, `privacy.png`, `404.png` | те же основные страницы на 375 px без горизонтальной прокрутки |
| `screens/network/` | `collect-events.png`, `collect-events.md`, `collect-events.json`, `file_download-check.txt`, `form_submit-check.txt` | перехват запросов `google-analytics.com/g/collect` с `tid=G-VYX9BWJ7T5` по всем 20 событиям раздела 4.2 (включая `generate_lead` с `lead_service=haircut`, `lead_master_level=any`, `lead_source=instagram`), проверка `file_download` и `form_submit` |
| `screens/ga4/` | пока пусто | сюда нужно положить 20 скриншотов DebugView — см. ниже |

## Что осталось снять вручную

| Папка | Файл(ы) | Что снять |
|---|---|---|
| `screens/ga4/` | `<имя_события>.png` для всех 20 событий раздела 4.2 | события в GA4 DebugView с раскрытыми параметрами (обязательно `generate_lead`, `form_error`, `slot_select`, `service_view`, `cta_click`); нужен вход в аккаунт GA4 и расширение Google Analytics Debugger |
| `screens/utm/` | `traffic-acquisition.png` | отчёт 6.1 `Session source / medium` за период наблюдения 24–48 часов |
| `screens/instagram/` | скриншоты 7.2: публикации `СТРИЖКА` и `ПОДАРОК`, ответы ManyChat, Direct и переходы, Reel с ответами U-02 / U-03, переход в таблицу и `generate_lead` | после запуска ManyChat и публикаций |
| `screens/reports/` | `snapshot.png`, `user-acquisition.png`, `traffic-campaign.png`, `traffic-content.png`, `landing-source.png`, `pages.png`, `events.png`, `key-events.png`, `tech.png`, `comparison.png`, `library.png` | стандартные отчёты 8.1 |
| `screens/explore/` | скриншоты исследований «ФЕЙД КЛАБ · Свободная форма», «Воронка», «Воронка в реальном времени», «Путь», «Обратный путь» с параметрами | исследования 8.2 |
| `screens/datalens/` | скриншот дашборда «ФЕЙД КЛАБ — first_visit_nov_2026» | дашборд 8.4 |
| `screens/lighthouse/` | отчёт/скриншот Lighthouse на мобильном | Performance ≥ 70, Accessibility ≥ 90, SEO ≥ 90 (раздел 3.3) |

## Как снять DebugView

1. Установите и включите расширение **Google Analytics Debugger**.
2. Откройте U-01: `https://tz-09-barbershop-feyd-klab-nine.vercel.app/index.html?utm_source=instagram&utm_medium=social&utm_campaign=first_visit_nov_2026&utm_content=bio` и обновите страницу.
3. GA4 → **Admin → Data display → DebugView** → выберите своё устройство Chrome.
4. Пройдите событие, кликните по нему в ленте, раскройте **Parameters** и сохраните скриншот как `screens/ga4/<имя_события>.png`.

События: `page_view`, `scroll`, `click`, `file_download`, `form_start`, `form_submit`, `generate_lead`, `cta_click`, `service_view`, `master_view`, `works_filter`, `face_quiz_complete`, `slot_select`, `gift_card_click`, `contact_click`, `messenger_click`, `social_click`, `form_error`, `promo_copy`, `map_open`.
