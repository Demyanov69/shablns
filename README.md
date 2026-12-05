# Правоформа

Десять одностраничных сайтов для юристов. Каталог [доступен на GitHub Pages](https://demyanov69.github.io/shablns/), а в режиме [«Листать все»](https://demyanov69.github.io/shablns/?view=all) макеты идут подряд в полном размере.

| Шаблон | Специализация | Раздел для сопровождения |
| --- | --- | --- |
| [Контур](https://demyanov69.github.io/shablns/?template=kontur) | Договорное право | Памятки и PDF |
| [Лад](https://demyanov69.github.io/shablns/?template=lad) | Семейное право | Вопросы перед консультацией |
| [Опора](https://demyanov69.github.io/shablns/?template=opora) | Недвижимость | Чек-листы |
| [Такт](https://demyanov69.github.io/shablns/?template=takt) | Трудовые споры | Разборы практики |
| [Стоик](https://demyanov69.github.io/shablns/?template=stoik) | Уголовное право | Процессуальный гид |
| [Глосса](https://demyanov69.github.io/shablns/?template=glossa) | Интеллектуальные права | Авторский журнал |
| [Лимит](https://demyanov69.github.io/shablns/?template=limit) | Банкротство | Экран оценки дела |
| [Аргумент](https://demyanov69.github.io/shablns/?template=argument) | Коммерческие споры | Картотека кейсов |
| [Меридиан](https://demyanov69.github.io/shablns/?template=meridian) | Международные сделки | Расписание консультаций |
| [Смысл](https://demyanov69.github.io/shablns/?template=smysl) | Налоговое право | Библиотека материалов |

Первые пять входят в базовую коллекцию, следующие пять — в премиум. У каждого макета есть герой-блок с переходом к контактам, блок доверия, разделы «Обо мне» и «Связаться». Имена, цифры и контакты демонстрационные. Календарь, оценка и другие премиум-элементы показывают внешний вид и состояния интерфейса. Запись, отправка данных, расчёты и загрузка документов не реализованы.

## Разработка

Нужны Node.js 20.19+ или 22.12+ и npm.

```sh
npm ci
npm run dev
npm run build
```

Проект использует HTML, CSS, React и Vite. Тексты и фотографии заданы в `src/data.js` и `src/stories.js`. У каждого сайта своя композиция разделов в `src/editions.jsx`. Стили каталога, общие стили макетов и оформление отдельных страниц находятся в `src/gallery.css`, `src/templates.css` и `src/editions.css`. Фотографии Unsplash загружаются по прямым ссылкам. В `public/photos` лежат резервные копии для случая ошибки загрузки. Шрифты с кириллицей поставляются через Fontsource. Статическая сборка из `dist` публикуется из корня ветки `gh-pages`.

Для обновления превью после правок откройте `?template=<id>&capture` в окне 1440×900. Снимок первого экрана сохраните в `public/previews/<id>.webp` с размерами 1200×750. Уменьшенный снимок целой страницы сохраните в `public/previews/<id>-long.webp`.
