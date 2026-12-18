# Проверка коротких ссылок (5.3, 18.12.2026)

Созданы через открытый API `clck.ru` (без входа в аккаунт). Обязательные по 5.3 короткие ссылки — для Telegram (U-07, U-08); для YouTube (U-05, U-06) короткие ссылки пересозданы 18.12.2026 после замены ВКонтакте на YouTube. Проверка выполнена следованием по короткой ссылке (`curl -L`): конечный адрес — страница Vercel с теми метками, что стоят в `utm.csv`; HTTP 200. Четыре метки из полной ссылки сохраняются; `utm_term=not_set` в URL не добавляется, потому что пример U-02 в разделе 5.2 содержит только четыре параметра.

| Строка | Короткая ссылка | Конечный адрес после перехода |
|---|---|---|
| U-05 | https://clck.ru/3XiiU4 | https://tz-09-barbershop-feyd-klab-nine.vercel.app/works.html?utm_source=youtube&utm_medium=social&utm_campaign=first_visit_nov_2026&utm_content=video_fade_01 |
| U-06 | https://clck.ru/3XiiUH | https://tz-09-barbershop-feyd-klab-nine.vercel.app/contacts.html?utm_source=youtube&utm_medium=social&utm_campaign=first_visit_nov_2026&utm_content=video_button_01 |
| U-07 | https://clck.ru/3XiSum | https://tz-09-barbershop-feyd-klab-nine.vercel.app/index.html?utm_source=telegram&utm_medium=social&utm_campaign=first_visit_nov_2026&utm_content=post_01 |
| U-08 | https://clck.ru/3XiSus | https://tz-09-barbershop-feyd-klab-nine.vercel.app/services.html?utm_source=telegram&utm_medium=social&utm_campaign=gift_dec_2026&utm_content=gift_post_01#gift |

Все четыре адреса вернули HTTP 200. Старые короткие ссылки U-05/U-06 (`3XiSup`, `3XiSur`) вели на метки `utm_source=vk` и больше в реестре не используются. Скриншот адресной строки в реальном браузере ещё нужно снять после публикации ссылок; пока сохранён текстовый лог проверки.
