# Правоформа

Десять одностраничных сайтов для юристов. [Каталог на GitHub Pages](https://demyanov69.github.io/shablns/) и [просмотр всех страниц подряд](https://demyanov69.github.io/shablns/?view=all).

| Референс | Сайт | Интерактивные разделы |
| --- | --- | --- |
| 1 | [Опора](https://demyanov69.github.io/shablns/?template=opora) | Библиотека PDF с фильтром и запись на консультацию |
| 2 | [Аргумент](https://demyanov69.github.io/shablns/?template=argument) | Блог и контактная форма с темой обращения |
| 3 | [Меридиан](https://demyanov69.github.io/shablns/?template=meridian) | Аккордеон услуг, кнопка звонка и форма обратного звонка |
| 4 | [Стоик](https://demyanov69.github.io/shablns/?template=stoik) | Веер обращений, кейсы и форма отзыва с рейтингом |
| 5 | [Контур](https://demyanov69.github.io/shablns/?template=kontur) | Таймлайн карьеры и форма заказа документа с вложением |
| 6 | [Такт](https://demyanov69.github.io/shablns/?template=takt) | Календарь встреч и слайдер публикаций |
| 7 | [Лад](https://demyanov69.github.io/shablns/?template=lad) | Калькулятор стоимости и скачивание чек-листа |
| 8 | [Глосса](https://demyanov69.github.io/shablns/?template=glossa) | Блог с тегами и имитация онлайн-чата |
| 9 | [Лимит](https://demyanov69.github.io/shablns/?template=limit) | Демо личного кабинета со статусами и перетаскиванием файлов |
| 10 | [Смысл](https://demyanov69.github.io/shablns/?template=smysl) | Схема офисов с маркерами, видеовизитка и запись на вебинар с таймером |

Композиции построены по приложенным референсам и адаптированы под юридические специализации. У каждой страницы собственная анимация прокрутки. Она учитывает системную настройку ограничения движения. Формы, статусы дел, расписание и чат работают в демонстрационном режиме. Введённые данные и выбранные файлы остаются в браузере. PDF и видеовизитка входят в сборку.

## Разработка

Нужны Node.js 20.19+ или 22.12+ и npm.

```sh
npm ci
npm run dev
npm run build
```

Композиции находятся в `src/reference-pages-a.jsx`, `src/reference-pages-b.jsx` и `src/stoik.jsx`. Интерактивные блоки собраны в `src/features.jsx`. Фотографии Unsplash и локальные резервные пути заданы в `src/data.js`, новые иллюстрации для «Стоика», «Лимита» и «Смысла» находятся в `public/illustrations`. Сборка `dist` публикуется из корня ветки `gh-pages`.

Для обновления превью откройте `?template=<id>&capture` в окне 1440×900. Первые экраны хранятся в `public/previews/<id>.webp`, миниатюры целых страниц — в `public/previews/<id>-long.webp`.
