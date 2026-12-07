# Практическая работа № 7. Компоновка: Flexbox, Grid, адаптивность

**Студент:** Суслова Мария, группа ИСТ-35  
**Вариант:** 9 — «Ресторан»

## Описание

Главная страница гриль-ресторана «Угли». Шапка, кнопки и подвал — Flexbox; герой, блюда, бронирование и отзывы — CSS Grid. Переключатель Desktop/Mobile в шапке (`js/script.js`): ручной выбор сохраняется в `localStorage`, при пересечении 768 px вид переключается автоматически. Кнопка «наверх» закреплена через `position: fixed`, размер заголовков задан `clamp()`.

> В методичке после макета варианта 9 приведено описание электронной библиотеки; страница сделана по макету ресторана.

## Технологии

HTML5, CSS3 (Flexbox, Grid, `@container`, `@media`, `clamp()`), JavaScript.

## Ссылки

- Репозиторий: <https://github.com/SMari-12/web-dev-practicum/tree/main/works/07-layout>
- GitHub Pages: <https://smari-12.github.io/web-dev-practicum/works/07-layout/>

## Проверка адаптивности

Мобильная компоновка задана через `@container page (max-width: 768px)`, поэтому одинаково работает и в узком окне, и в ручном режиме Mobile. Проверено в DevTools на 1440, 1100, 768 и 375 px.

## Известные ограничения

- Форма бронирования учебная (`action="#"`), заявки никуда не отправляются.
- Для `@container` нужен браузер 2023 года или новее.

## Структура

```
works/07-layout/
├── index.html
├── css/style.css
├── js/script.js
├── images/
├── screenshots/
├── ПР_7.docx
└── README.md
```

## Изображения

Фотографии с [Unsplash](https://unsplash.com) по [лицензии Unsplash](https://unsplash.com/license) (бесплатное использование без обязательной атрибуции; авторы указаны из уважения).

| Файл | Автор | Страница |
|---|---|---|
| `avatar-1.jpg` | Craig Tidball | [n85E2Sz4OLk](https://unsplash.com/photos/n85E2Sz4OLk) |
| `avatar-2.jpg` | Ivan Serediuk | [1mEKyDTmTaw](https://unsplash.com/photos/1mEKyDTmTaw) |
| `avatar-3.jpg` | Ivan Kazlouskij | [iZzw-GqzTCM](https://unsplash.com/photos/iZzw-GqzTCM) |
| `dish-1.jpg` | engin akyurt | [S9VyNETmOlw](https://unsplash.com/photos/S9VyNETmOlw) |
| `dish-2.jpg` | Loija Nguyen | [NYBnDWeOX2c](https://unsplash.com/photos/NYBnDWeOX2c) |
| `dish-3.jpg` | Aleksandra Dementeva | [CbFPehB4ygU](https://unsplash.com/photos/CbFPehB4ygU) |
| `dish-4.jpg` | Tina Guina | [s8_7AqkzCWY](https://unsplash.com/photos/s8_7AqkzCWY) |
| `hero.jpg` | Tim Toomey | [pe9dvM1rQkM](https://unsplash.com/photos/pe9dvM1rQkM) |
| `interior.jpg` | Oliver Guhr | [EjHiN2KxTO4](https://unsplash.com/photos/EjHiN2KxTO4) |
