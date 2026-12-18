# Источники изображений · ТЗ-09/2026 · docs/images.md

Генератор изображений нейросети в этой сессии был недоступен (сервис вернул ошибку баланса), поэтому по разделу 3.3 ТЗ-09/2026 использованы **фотографии с бесплатного фотостока Unsplash** (лицензия Unsplash License, бесплатное использование). Все файлы локально пережаты в WebP/JPEG, размер каждого — меньше 300 КБ, у каждого `<img>` на сайте заполнен `alt`. Ниже — соответствие файлов и исходных ссылок.

**Проверка размеров:** максимум по папке `img/` — 112 196 байт (`img/og/og-index.jpg`), все остальные меньше; лимит ТЗ 300 КБ соблюдён.

## Hero и OG-картинки

| Файл | Источник | Примечание |
|---|---|---|
| `img/hero.webp` | https://images.unsplash.com/photo-1585747860715-2ba37e788b70 | интерьер барбершопа, кадрирован 1200 × 700, приглушённая яркость |
| `img/og/og-index.jpg` … `og-404.jpg` (9 файлов) | https://images.unsplash.com/photo-1585747860715-2ba37e788b70 | фон 1200 × 630, затемнение и заголовок страницы; сделаны локально скриптом PIL |
| `img/favicon.svg`, `img/favicon.ico` | — | нарисованы локально (ножницы и буквы «ФК» в цветах #141414 / #B8862B) |

## Мастера (8 карточек)

| Файл | Исходное фото Unsplash | Alt на сайте |
|---|---|---|
| `img/masters/master-1.webp` | https://images.unsplash.com/photo-1583864697784-a0efc8379f70 | Барбер №1 — Барбер |
| `img/masters/master-2.webp` | https://images.unsplash.com/photo-1618077360395-f3068be8e001 | Барбер №2 — Барбер |
| `img/masters/master-3.webp` | https://images.unsplash.com/photo-1506794778202-cad84cf45f1d | Барбер №3 — Барбер |
| `img/masters/master-4.webp` | https://images.unsplash.com/photo-1500648767791-00dcc994a43e | Топ-барбер №1 — Топ-барбер |
| `img/masters/master-5.webp` | https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d | Топ-барбер №2 — Топ-барбер |
| `img/masters/master-6.webp` | https://images.unsplash.com/photo-1504257432389-52343af06ae3 | Топ-барбер №3 — Топ-барбер |
| `img/masters/master-7.webp` | https://images.unsplash.com/photo-1560250097-0b93528c311a | Бренд-барбер №1 — Бренд-барбер |
| `img/masters/master-8.webp` | https://images.unsplash.com/photo-1519085360753-af0119f7cbe7 | Бренд-барбер №2 — Бренд-барбер |

## Галерея работ (24 файла)

Все фото взяты с Unsplash и кадрированы под квадрат 700 × 700; часть исходников используется в разных категориях с разным кадрированием. Файлы и исходные ссылки:

| Файлы | Исходное фото Unsplash |
|---|---|
| `work-01.webp`, `work-12.webp`, `work-21.webp` | https://images.unsplash.com/photo-1599351431202-1e0f0137899a |
| `work-02.webp`, `work-09.webp` | https://images.unsplash.com/photo-1622286342621-4bd786c2447c |
| `work-03.webp`, `work-10.webp` | https://images.unsplash.com/photo-1593702288056-7927b442d0fa |
| `work-04.webp`, `work-08.webp` | https://images.unsplash.com/photo-1622296089863-eb7fc530daa8 |
| `work-05.webp`, `work-07.webp` | https://images.unsplash.com/photo-1605497788044-5a32c7078486 |
| `work-06.webp`, `work-11.webp` | https://images.unsplash.com/photo-1503951914875-452162b0f3f1 |
| `work-13.webp` | https://images.unsplash.com/photo-1583864697784-a0efc8379f70 |
| `work-14.webp` | https://images.unsplash.com/photo-1506794778202-cad84cf45f1d |
| `work-15.webp` | https://images.unsplash.com/photo-1500648767791-00dcc994a43e |
| `work-16.webp` | https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d |
| `work-17.webp`, `work-23.webp` | https://images.unsplash.com/photo-1504257432389-52343af06ae3 |
| `work-18.webp` | https://images.unsplash.com/photo-1560250097-0b93528c311a |
| `work-19.webp` | https://images.unsplash.com/photo-1517832606299-7ae9b720a186 |
| `work-20.webp` | https://images.unsplash.com/photo-1596728325488-58c87691e9af |
| `work-22.webp` | https://images.unsplash.com/photo-1618077360395-f3068be8e001 |
| `work-24.webp` | https://images.unsplash.com/photo-1519085360753-af0119f7cbe7 |

В рекомендациях теста `style-quiz.html` используются те же файлы `work-01`, `work-07`, `work-13` и т. д. (без отдельных копий).

## Документы и QR

| Файл | Как сделан |
|---|---|
| `site/files/price.pdf` | собран локально PyMuPDF по данным раздела 2 ТЗ (цены, сертификаты, режим работы); скачивается по ссылке с `download` |
| `pair-03/docs/qr-u-12.png` | QR-код полной ссылки U-12 с итоговым адресом Vercel (`https://tz-09-barbershop-feyd-klab-nine.vercel.app/contacts.html?utm_source=card_qr&utm_medium=qr&utm_campaign=repeat_visit_2026&utm_content=master_card`) через API qrserver.com; перегенерирован 18.12.2026 после публикации на Vercel |
| `pair-03/docs/afisha.pdf` | афиша A4 с QR-кодом U-12, акцией «Первая стрижка −20 %», адресом и ссылкой https://tz-09-barbershop-feyd-klab-nine.vercel.app/, собрана локально PIL + PyMuPDF; пересобрана 18.12.2026 под домен Vercel |

Все изображения — учебные, организация и реквизиты в ТЗ вымышлены; фото с Unsplash не являются фотографиями реальных мастеров «Фейд Клаб».
