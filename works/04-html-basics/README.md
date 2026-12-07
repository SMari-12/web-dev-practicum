# Практическая работа № 4. Основы HTML

**Студент:** Суслова Мария, группа ИСТ-35  
**Вариант:** не предусмотрен

## Описание

Базовые теги HTML. Точка входа `index.html`: навигация по страницам заданий, таблица выполненных заданий, списки, форма обратной связи и метатеги.

| Файл | Задание |
|---|---|
| `welcome.html` | 1. Текстовый контент: `h1`, `p`, `strong`, `time` |
| `signs.html` | 2. Дорожные знаки с подсказками jQuery UI Tooltip |
| `404_page.html` | 3. Страница 404 учебного портала с фоновой графикой |
| `todo_list.html` | 4. Список дел — базовая версия по методичке |
| `todo_list_v2.html` | 4. Список дел — улучшенная версия (фон-фото, SVG-иконки, своя палитра) |

Изображения знаков — из учебного архива `signs.zip` (`images/signs/`), фон 404 — SVG (`images/404-bg.svg`), фон списка дел — фото с Unsplash (`images/todo-bg.jpg`).

## Технологии

HTML5, CSS3, JavaScript, jQuery и jQuery UI (подключены с CDN).

## Ссылки

- Репозиторий: <https://github.com/SMari-12/web-dev-practicum/tree/main/works/04-html-basics>
- GitHub Pages: <https://smari-12.github.io/web-dev-practicum/works/04-html-basics/>

## Проверка адаптивности

Во всех страницах есть метатег `viewport`. Главная страница резиновая (`max-width: 860px`), улучшенный список дел перестраивается при ширине до 520 px. Проверено в DevTools на ширине 375 px.

## Известные ограничения

- Форма на `index.html` учебная: данные никуда не отправляются.
- `signs.html` и `todo_list.html` загружают jQuery с CDN и без интернета работают не полностью.
- Задачи в списке дел хранятся только до перезагрузки страницы.

## Структура

```
works/04-html-basics/
├── index.html
├── welcome.html, signs.html, 404_page.html
├── todo_list.html, todo_list_v2.html
├── css/
├── js/
├── images/
├── screenshots/
├── ПР_4.docx
└── README.md
```

## Изображения

Фотографии с [Unsplash](https://unsplash.com) по [лицензии Unsplash](https://unsplash.com/license) (бесплатное использование без обязательной атрибуции; авторы указаны из уважения).

| Файл | Автор | Страница |
|---|---|---|
| `todo-bg.jpg` | Minh Pham | [IisDPFNUS4k](https://unsplash.com/photos/IisDPFNUS4k) |
