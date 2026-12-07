# Практическая работа № 6. Применение CSS3

**Студент:** Суслова Мария, группа ИСТ-35  
**Вариант:** 6 — «Меню ресторана»

## Описание

Меню траттории «Соле»: hero с многослойным фоном, вкладки категорий на CSS (`:checked` + `~`, без JavaScript), карточки блюд с пунктирной линией между названием и ценой (`::after`), эффекты наведения (увеличение фото, тень, декоративная полоса, выделение цены), `text-shadow`, `@keyframes`.

## Технологии

HTML5, CSS3 (селекторы `:checked` и `~`, псевдоэлементы, transition, transform, `@keyframes`, Grid, media queries).

## Ссылки

- Репозиторий: <https://github.com/SMari-12/web-dev-practicum/tree/main/works/06-css3>
- GitHub Pages: <https://smari-12.github.io/web-dev-practicum/works/06-css3/>

## Проверка адаптивности

Контрольные точки 900 и 560 px: меню блюд перестраивается в одну колонку, навигация уходит на отдельную строку с горизонтальной прокруткой, на узком экране уменьшаются заголовки и фото блюд. Проверено в DevTools на 1440, 768 и 375 px.

## Известные ограничения

- Вкладки сделаны на радиокнопках, поэтому выбранная категория не сохраняется в адресе страницы.
- Цены и состав блюд вымышленные.

## Структура

```
works/06-css3/
├── index.html
├── css/style.css
├── images/
├── screenshots/
├── ПР_6.docx
└── README.md
```

## Изображения

Фотографии с [Unsplash](https://unsplash.com) по [лицензии Unsplash](https://unsplash.com/license) (бесплатное использование без обязательной атрибуции; авторы указаны из уважения).

| Файл | Автор | Страница |
|---|---|---|
| `arancini.jpg` | Haberdoedas II | [pXnm8TqZC08](https://unsplash.com/photos/pXnm8TqZC08) |
| `bruschetta.jpg` | Jitesh baldewa | [m90fvOCQ9CQ](https://unsplash.com/photos/m90fvOCQ9CQ) |
| `cannoli.jpg` | frogses production | [_LzeRmyIhsU](https://unsplash.com/photos/_LzeRmyIhsU) |
| `caprese.jpg` | Michelle Grande | [8pahOGXbXYc](https://unsplash.com/photos/8pahOGXbXYc) |
| `carbonara.jpg` | Nima Naseri | [QSXPD_7_kuA](https://unsplash.com/photos/QSXPD_7_kuA) |
| `espresso.jpg` | Trent Erwin | [fKImVjUwkXc](https://unsplash.com/photos/fKImVjUwkXc) |
| `gnocchi.jpg` | Shakti Rajpurohit | [FvOGEAL2GPE](https://unsplash.com/photos/FvOGEAL2GPE) |
| `hero.jpg` | Jean-claude Attipoe | [-sbE6MDlEuM](https://unsplash.com/photos/-sbE6MDlEuM) |
| `interior.jpg` | Ivan Benets | [6-zEmwjWDCQ](https://unsplash.com/photos/6-zEmwjWDCQ) |
| `limonata.jpg` | Meizhi Lang | [I1ReoDCNKw4](https://unsplash.com/photos/I1ReoDCNKw4) |
| `margherita.jpg` | Benjamin Jauregui | [BFDriRe48wg](https://unsplash.com/photos/BFDriRe48wg) |
| `pannacotta.jpg` | Karly Gomez | [lK1Q5RyD6tc](https://unsplash.com/photos/lK1Q5RyD6tc) |
| `risotto.jpg` | Sophie Van Luvanee | [nQkpuayAPSI](https://unsplash.com/photos/nQkpuayAPSI) |
| `tiramisu.jpg` | Gina's Auckland | [d-Mx494kXAg](https://unsplash.com/photos/d-Mx494kXAg) |
