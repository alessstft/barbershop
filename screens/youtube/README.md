# screens/youtube — замена раздела 7 (Instagram/ManyChat → YouTube)

Instagram и ВКонтакте недоступны, поэтому по согласованию в учебной работе из соцсетей используется **только YouTube** (как пример), а Telegram остаётся мессенджером. ManyChat не поддерживает комментарии YouTube, поэтому автоматизация ManyChat не используется: ветки `СТРИЖКА` и `ПОДАРОК` перенесены в описание/закреплённый комментарий YouTube Shorts «Фейд за 40 минут: до и после» и ведут на U-02 (`style-quiz.html`, `shorts_quiz_01`) и U-03 (`services.html#gift`, `gift_dec_2026`, `shorts_gift_01`).

Снимки нужно сделать после реальной публикации YouTube Shorts/видео и постов в Telegram:

- описание и закреплённый комментарий Shorts с ветками `СТРИЖКА` и `ПОДАРОК`;
- нажатие ссылки U-02 / U-03 из описания/комментария, адресная строка со всеми четырьмя метками;
- заявка «Тест U-02» / «Тест U-03» в листе `leads` и событие `generate_lead` в GA4 Realtime/DebugView.

Сейчас в репозитории есть подтверждение замены на сайте и в реестре:

- `../site/desktop/footer-youtube.png` — подвал desktop: «Соцсети и мессенджеры», только YouTube и Telegram;
- `../site/mobile/footer-youtube.png` — подвал mobile 375 px;
- `../utm/registry-youtube.png` — локальный снимок обновлённого `docs/utm.csv` (13 строк, 6 пар `source / medium`, U-01–U-06 и U-09 на YouTube);
- `../site/youtube-check.json` — аудит: `instagramVk: 0` на всех 9 страницах, `social_click` с `network=youtube`, горизонтальной прокрутки на 375 px нет.

Папка `screens/instagram/` в ТЗ-09/2026 больше не используется; для совместимости со структурой раздела 11 в репозитории сайта оставлена только поясняющая заглушка `screens/instagram/README.md`.
