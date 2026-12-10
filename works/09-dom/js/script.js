/* Галерея путешествий — логика приложения.
   Данные хранятся в массивах и объектах (data.js + state), интерфейс строится через DOM.
   Любое изменение состояния заканчивается вызовом render(), поэтому страница всегда
   совпадает с данными. */
(function () {
  'use strict';

  // ---------- Константы ----------
  const STORAGE_KEY = 'travel-gallery-v1';
  const MAX_FILE_MB = 3;
  const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
  const MONTHS = ['янв.', 'февр.', 'мар.', 'апр.', 'мая', 'июня', 'июля', 'авг.', 'сент.', 'окт.', 'нояб.', 'дек.'];
  const VIEW_TEXT = {
    all: { title: 'Все фото', sub: 'Места, где мы были, и места, куда хочется вернуться.' },
    fav: { title: 'Избранное', sub: 'Снимки, отмеченные сердечком.' },
    mine: { title: 'Мои снимки', sub: 'Фотографии, которые вы добавили сами.' }
  };

  // ---------- Состояние ----------
  const state = {
    photos: PHOTOS.map((p) => Object.assign({ mine: false }, p)), // копия исходного массива
    favorites: ['p06', 'p03'],    // id избранных фото
    view: 'all',                  // all | fav | mine
    category: 'all',
    country: 'all',
    sort: 'new',
    query: '',
    viewer: { ids: [], index: -1 },  // выборка, которую листает просмотр
    pendingFile: null                // dataURL выбранного в форме файла
  };

  // ---------- Поиск элементов ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const ui = {
    sidebar: $('#sidebar'), menuBtn: $('#menuBtn'),
    navItems: $$('.side-nav__item'),
    countAll: $('#countAll'), countFav: $('#countFav'), countMine: $('#countMine'),
    statCountries: $('#statCountries'), favMeter: $('#favMeter'), favHint: $('#favHint'),
    viewTitle: $('#viewTitle'), viewSub: $('#viewSub'),
    chips: $('#categoryChips'), country: $('#countrySelect'), sort: $('#sortSelect'), search: $('#searchInput'),
    resultLine: $('#resultLine'), grid: $('#grid'),
    empty: $('#emptyState'), emptyTitle: $('#emptyTitle'), emptyText: $('#emptyText'),
    resetBtn: $('#resetBtn'), emptyAddBtn: $('#emptyAddBtn'), addBtn: $('#addBtn'),
    viewer: $('#viewer'), vImg: $('#vImg'), vPrev: $('#vPrev'), vNext: $('#vNext'), vCounter: $('#vCounter'), vEdge: $('#vEdge'),
    vCat: $('#vCat'), vTitle: $('#vTitle'), vCountry: $('#vCountry'), vDate: $('#vDate'), vDesc: $('#vDesc'),
    vFav: $('#vFav'), vDelete: $('#vDelete'), vStrip: $('#vStrip'), vClose: $('#vClose'),
    addDialog: $('#addDialog'), addForm: $('#addForm'), addClose: $('#addClose'), addCancel: $('#addCancel'),
    drop: $('#drop'), dropPreview: $('#dropPreview'), dropHint: $('#dropHint'),
    fFile: $('#fFile'), fTitle: $('#fTitle'), fCountry: $('#fCountry'), fCategory: $('#fCategory'), fDate: $('#fDate'), fDesc: $('#fDesc'),
    descCounter: $('#descCounter'), countryList: $('#countryList'),
    toasts: $('#toasts')
  };

  // ---------- Вспомогательные функции ----------
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function icon(name) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'ico');
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', '#i-' + name);
    svg.append(use);
    return svg;
  }
  const byId = (id) => state.photos.find((p) => p.id === id);
  const catById = (id) => CATEGORIES.find((c) => c.id === id);
  const isFav = (id) => state.favorites.includes(id);
  function formatDate(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    return d + ' ' + MONTHS[m - 1] + ' ' + y;
  }
  function plural(n, one, few, many) {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
    return many;
  }

  // ---------- Сохранение (необязательная часть) ----------
  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        favorites: state.favorites,
        mine: state.photos.filter((p) => p.mine)
      }));
    } catch (e) {
      toast('Не удалось сохранить данные в браузере: снимок слишком большой для хранилища.', 'error');
    }
  }
  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (Array.isArray(data.mine)) {
        data.mine
          .filter((p) => p && p.id && p.src && p.title && catById(p.category))
          .forEach((p) => { if (!byId(p.id)) state.photos.push(Object.assign({}, p, { mine: true })); });
      }
      if (Array.isArray(data.favorites)) {
        state.favorites = data.favorites.filter((id, i, arr) => byId(id) && arr.indexOf(id) === i);
      }
    } catch (e) { /* хранилище недоступно или повреждено — работаем с исходными данными */ }
  }

  // ---------- Выборка ----------
  function inView(p) {
    if (state.view === 'fav') return isFav(p.id);
    if (state.view === 'mine') return p.mine;
    return true;
  }
  function getSelection() {
    const q = state.query.trim().toLowerCase();
    const list = state.photos.filter((p) => {
      if (!inView(p)) return false;
      if (state.category !== 'all' && p.category !== state.category) return false;
      if (state.country !== 'all' && p.country !== state.country) return false;
      if (q && !(p.title + ' ' + p.country).toLowerCase().includes(q)) return false;
      return true;
    });
    const sorters = {
      new: (a, b) => b.date.localeCompare(a.date),
      old: (a, b) => a.date.localeCompare(b.date),
      az: (a, b) => a.title.localeCompare(b.title, 'ru')
    };
    return list.sort(sorters[state.sort]);
  }

  // ---------- Отрисовка ----------
  function renderChips() {
    const base = state.photos.filter(inView);
    ui.chips.textContent = '';
    [{ id: 'all', name: 'Все категории' }].concat(CATEGORIES).forEach((cat) => {
      const count = cat.id === 'all' ? base.length : base.filter((p) => p.category === cat.id).length;
      const chip = el('button', 'chip');
      chip.type = 'button';
      chip.dataset.cat = cat.id;
      const active = state.category === cat.id;
      chip.classList.toggle('is-active', active);
      chip.classList.toggle('is-empty', count === 0);
      chip.setAttribute('aria-pressed', String(active));
      if (cat.color) {
        const dot = el('span', 'chip__dot');
        dot.style.background = cat.color;
        chip.append(dot);
      }
      chip.append(document.createTextNode(cat.name), el('span', 'chip__count', String(count)));
      ui.chips.append(chip);
    });
  }

  function renderCountries() {
    const countries = [...new Set(state.photos.map((p) => p.country))].sort((a, b) => a.localeCompare(b, 'ru'));
    if (state.country !== 'all' && !countries.includes(state.country)) state.country = 'all';
    ui.country.textContent = '';
    ui.country.append(new Option('Все страны', 'all'));
    countries.forEach((c) => ui.country.append(new Option(c, c)));
    ui.country.value = state.country;
    ui.countryList.textContent = '';
    countries.forEach((c) => ui.countryList.append(new Option(c)));
  }

  function makeCard(p) {
    const card = el('article', 'card');
    card.dataset.id = p.id;
    card.classList.toggle('is-fav', isFav(p.id));

    const open = el('button', 'card__open');
    open.type = 'button';
    open.setAttribute('aria-label', 'Открыть фото «' + p.title + '»');
    const img = el('img', 'card__img');
    img.src = p.src;
    img.alt = p.title + ', ' + p.country;
    img.loading = 'lazy';
    const cat = catById(p.category);
    const tag = el('span', 'tag tag--on-photo', cat.name);
    tag.style.setProperty('--tag', cat.color);
    open.append(img, tag);

    const fav = el('button', 'fav-btn');
    fav.type = 'button';
    fav.dataset.fav = p.id;
    fav.setAttribute('aria-pressed', String(isFav(p.id)));
    fav.setAttribute('aria-label', (isFav(p.id) ? 'Убрать из избранного: ' : 'В избранное: ') + p.title);
    fav.append(icon('heart'));

    const body = el('div', 'card__body');
    body.append(el('h3', 'card__title', p.title));
    const meta = el('p', 'card__meta');
    meta.append(icon('pin'), document.createTextNode(p.country), el('span', 'card__sep', '·'), document.createTextNode(formatDate(p.date)));
    body.append(meta);
    if (p.mine) body.append(el('span', 'badge-mine', 'Мой снимок'));

    card.append(open, fav, body);
    return card;
  }

  function renderGrid() {
    const list = getSelection();
    const shownIds = list.map((p) => p.id);

    // Удаляем карточки, которых больше нет в выборке
    $$('.card', ui.grid).forEach((card) => {
      if (!shownIds.includes(card.dataset.id)) card.remove();
    });
    // Добавляем новые и переставляем существующие в порядке сортировки
    list.forEach((p, i) => {
      let card = $('.card[data-id="' + p.id + '"]', ui.grid);
      if (!card) {
        card = makeCard(p);
        card.classList.add('is-entering');
        card.style.animationDelay = Math.min(i, 12) * 30 + 'ms';
        card.addEventListener('animationend', () => card.classList.remove('is-entering'), { once: true });
      } else {
        syncCard(card, p);
      }
      if (ui.grid.children[i] !== card) ui.grid.insertBefore(card, ui.grid.children[i] || null);
    });

    // Пустое состояние
    const empty = list.length === 0;
    ui.empty.hidden = !empty;
    ui.grid.hidden = empty;
    if (empty) fillEmpty();

    const n = list.length;
    ui.resultLine.textContent = n ? 'Показано ' + n + ' ' + plural(n, 'фото', 'фото', 'фото') + ' из ' + state.photos.length : '';
  }

  function syncCard(card, p) {
    const fav = isFav(p.id);
    card.classList.toggle('is-fav', fav);
    const btn = $('.fav-btn', card);
    btn.setAttribute('aria-pressed', String(fav));
    btn.setAttribute('aria-label', (fav ? 'Убрать из избранного: ' : 'В избранное: ') + p.title);
  }

  function fillEmpty() {
    const cat = catById(state.category);
    const q = state.query.trim();
    let title = 'Здесь пока нет фотографий';
    let text = 'Попробуйте другую категорию или сбросьте фильтры.';
    if (state.view === 'fav' && !state.favorites.length) {
      title = 'В избранном пусто';
      text = 'Нажмите на сердечко на карточке или в просмотре, и снимок появится здесь.';
    } else if (state.view === 'mine' && !state.photos.some((p) => p.mine)) {
      title = 'Вы ещё не добавили ни одного снимка';
      text = 'Загрузите фото со своей поездки, оно появится в общей галерее.';
    } else if (q) {
      title = 'По запросу «' + q + '» ничего не найдено';
      text = 'Проверьте написание или поищите по стране.';
    } else if (cat) {
      title = 'В категории «' + cat.name + '» нет фотографий';
      text = state.country !== 'all'
        ? 'Для страны «' + state.country + '» в этой категории снимков нет. Выберите другую страну.'
        : 'Добавьте первый снимок в эту категорию или выберите другую.';
    }
    ui.emptyTitle.textContent = title;
    ui.emptyText.textContent = text;
    const filtered = state.category !== 'all' || state.country !== 'all' || q;
    ui.resetBtn.hidden = !filtered;
  }

  function renderSidebar() {
    ui.navItems.forEach((b) => {
      const on = b.dataset.view === state.view;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    ui.countAll.textContent = state.photos.length;
    ui.countFav.textContent = state.favorites.length;
    ui.countMine.textContent = state.photos.filter((p) => p.mine).length;
    const countries = new Set(state.photos.map((p) => p.country)).size;
    ui.statCountries.textContent = countries;
    ui.statCountries.nextSibling.textContent = ' ' + plural(countries, 'страна', 'страны', 'стран');
    const pct = state.photos.length ? Math.round(state.favorites.length / state.photos.length * 100) : 0;
    ui.favMeter.style.width = pct + '%';
    ui.favHint.textContent = state.favorites.length
      ? 'В избранном ' + pct + ' % снимков'
      : 'В избранном пока пусто';
    ui.viewTitle.textContent = VIEW_TEXT[state.view].title;
    ui.viewSub.textContent = VIEW_TEXT[state.view].sub;
  }

  function render() {
    renderSidebar();
    renderChips();
    renderGrid();
  }

  // ---------- Избранное ----------
  function toggleFav(id) {
    const photo = byId(id);
    if (!photo) return;                       // операция над отсутствующим элементом
    const i = state.favorites.indexOf(id);
    if (i === -1) {
      state.favorites.push(id);
      toast('«' + photo.title + '» в избранном.', 'ok');
    } else {
      state.favorites.splice(i, 1);
      toast('«' + photo.title + '» убрано из избранного.');
    }
    save();
    render();
    const card = $('.card[data-id="' + id + '"]', ui.grid);
    if (card) {
      const btn = $('.fav-btn', card);
      btn.classList.remove('is-pop');
      void btn.offsetWidth;                   // перезапуск анимации
      btn.classList.add('is-pop');
    }
    if (ui.viewer.open) renderViewer();
  }

  // ---------- Просмотр ----------
  function openViewer(id) {
    const ids = getSelection().map((p) => p.id);
    const index = ids.indexOf(id);
    if (index === -1) return;
    state.viewer = { ids, index };
    renderViewer(true);
    if (!ui.viewer.open) ui.viewer.showModal();
  }

  function renderViewer(rebuildStrip) {
    const { ids, index } = state.viewer;
    const p = byId(ids[index]);
    if (!p) { closeViewer(); return; }
    const cat = catById(p.category);

    ui.vImg.classList.remove('is-shown');
    ui.vImg.src = p.src;
    ui.vImg.alt = p.title + ', ' + p.country;
    requestAnimationFrame(() => ui.vImg.classList.add('is-shown'));

    ui.vCat.textContent = cat.name;
    ui.vCat.style.setProperty('--tag', cat.color);
    ui.vTitle.textContent = p.title;
    ui.vCountry.textContent = p.country;
    ui.vDate.textContent = formatDate(p.date);
    ui.vDesc.textContent = p.description || 'Описание не добавлено.';
    ui.vCounter.textContent = (index + 1) + ' из ' + ids.length;

    // На первом и последнем фото кнопки недоступны
    ui.vPrev.disabled = index === 0;
    ui.vNext.disabled = index === ids.length - 1;

    const fav = isFav(p.id);
    ui.vFav.classList.toggle('is-on', fav);
    ui.vFav.setAttribute('aria-pressed', String(fav));
    ui.vFav.lastElementChild.textContent = fav ? 'В избранном' : 'В избранное';
    resetDelete();

    if (rebuildStrip) buildStrip();
    $$('.strip__item', ui.vStrip).forEach((t, i) => {
      const on = i === index;
      t.classList.toggle('is-current', on);
      t.classList.toggle('is-fav', isFav(t.dataset.id));
      if (on) {
        t.setAttribute('aria-current', 'true');
        t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
      } else t.removeAttribute('aria-current');
    });
  }

  function buildStrip() {
    ui.vStrip.textContent = '';
    state.viewer.ids.forEach((id, i) => {
      const p = byId(id);
      const b = el('button', 'strip__item');
      b.type = 'button';
      b.dataset.id = id;
      b.dataset.index = i;
      b.setAttribute('aria-label', (i + 1) + '. ' + p.title);
      const img = el('img');
      img.src = p.src;
      img.alt = '';
      b.append(img);
      ui.vStrip.append(b);
    });
  }

  function step(dir) {
    const next = state.viewer.index + dir;
    if (next < 0 || next >= state.viewer.ids.length) {
      showEdge(next < 0 ? 'Это первое фото в подборке' : 'Это последнее фото в подборке');
      return;
    }
    state.viewer.index = next;
    renderViewer();
  }

  let edgeTimer;
  function showEdge(text) {
    ui.vEdge.textContent = text;
    ui.vEdge.classList.add('is-visible');
    clearTimeout(edgeTimer);
    edgeTimer = setTimeout(() => ui.vEdge.classList.remove('is-visible'), 1600);
  }

  function closeViewer() {
    if (ui.viewer.open) ui.viewer.close();
  }

  // Удаление в два нажатия
  let deleteArmed = false, deleteTimer;
  function resetDelete() {
    deleteArmed = false;
    clearTimeout(deleteTimer);
    ui.vDelete.classList.remove('is-armed');
    ui.vDelete.lastElementChild.textContent = 'Удалить';
  }
  function deleteCurrent() {
    if (!deleteArmed) {
      deleteArmed = true;
      ui.vDelete.classList.add('is-armed');
      ui.vDelete.lastElementChild.textContent = 'Точно удалить?';
      deleteTimer = setTimeout(resetDelete, 3000);
      return;
    }
    const id = state.viewer.ids[state.viewer.index];
    const photo = byId(id);
    if (!photo) return;
    state.photos = state.photos.filter((p) => p.id !== id);
    state.favorites = state.favorites.filter((f) => f !== id);
    state.viewer.ids = state.viewer.ids.filter((v) => v !== id);
    save();
    renderCountries();
    const card = $('.card[data-id="' + id + '"]', ui.grid);
    if (card) card.classList.add('is-leaving');
    setTimeout(render, card ? 260 : 0);
    toast('Фото «' + photo.title + '» удалено.');
    if (!state.viewer.ids.length) { closeViewer(); return; }
    state.viewer.index = Math.min(state.viewer.index, state.viewer.ids.length - 1);
    renderViewer(true);
  }

  // ---------- Форма добавления ----------
  function openAdd() {
    ui.addForm.reset();
    state.pendingFile = null;
    ui.dropPreview.hidden = true;
    ui.dropHint.hidden = false;
    ui.drop.classList.remove('has-file');
    $$('.err', ui.addForm).forEach((e) => { e.textContent = ''; });
    $$('.is-invalid', ui.addForm).forEach((e) => { e.classList.remove('is-invalid'); e.removeAttribute('aria-invalid'); });
    if (state.category !== 'all') ui.fCategory.value = state.category;
    ui.fDate.max = todayIso();
    ui.descCounter.textContent = '0 / 200';
    ui.addDialog.showModal();
    ui.fTitle.focus();
  }

  function todayIso() {
    const d = new Date();
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }

  function setError(input, errId, text) {
    const box = $('#' + errId);
    box.textContent = text || '';
    const target = input === ui.fFile ? ui.drop : input;
    target.classList.toggle('is-invalid', Boolean(text));
    if (text) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
  }

  function readFile(file) {
    if (!file) return;
    if (!ALLOWED_TYPES.includes(file.type)) {
      setError(ui.fFile, 'errFile', 'Нужен файл JPG, PNG или WebP, а выбран «' + file.name + '».');
      return;
    }
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setError(ui.fFile, 'errFile', 'Файл весит ' + (file.size / 1048576).toFixed(1) + ' МБ, а можно не больше ' + MAX_FILE_MB + ' МБ.');
      return;
    }
    const reader = new FileReader();
    reader.addEventListener('load', () => {
      state.pendingFile = reader.result;
      ui.dropPreview.src = reader.result;
      ui.dropPreview.hidden = false;
      ui.dropHint.hidden = true;
      ui.drop.classList.add('has-file');
      setError(ui.fFile, 'errFile', '');
      if (!ui.fTitle.value.trim()) ui.fTitle.value = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').slice(0, 40);
    });
    reader.readAsDataURL(file);
  }

  function validate() {
    const title = ui.fTitle.value.trim().replace(/\s+/g, ' ');
    const country = ui.fCountry.value.trim().replace(/\s+/g, ' ');
    const errors = [];

    if (!state.pendingFile) errors.push([ui.fFile, 'errFile', 'Выберите фотографию.']);
    else setError(ui.fFile, 'errFile', '');

    if (!title) errors.push([ui.fTitle, 'errTitle', 'Введите название места.']);
    else if (title.length < 2) errors.push([ui.fTitle, 'errTitle', 'Слишком коротко: нужно хотя бы 2 символа.']);
    else if (state.photos.some((p) => p.title.toLowerCase() === title.toLowerCase())) {
      errors.push([ui.fTitle, 'errTitle', 'Фото «' + title + '» уже есть в галерее. Уточните название.']);
    } else setError(ui.fTitle, 'errTitle', '');

    if (!country) errors.push([ui.fCountry, 'errCountry', 'Укажите страну.']);
    else if (!/^[A-Za-zА-Яа-яЁё][A-Za-zА-Яа-яЁё .-]+$/.test(country)) errors.push([ui.fCountry, 'errCountry', 'Только буквы, пробел и дефис.']);
    else setError(ui.fCountry, 'errCountry', '');

    if (!catById(ui.fCategory.value)) errors.push([ui.fCategory, 'errCategory', 'Выберите категорию.']);
    else setError(ui.fCategory, 'errCategory', '');

    const date = ui.fDate.value;
    if (!date) errors.push([ui.fDate, 'errDate', 'Укажите дату съёмки.']);
    else if (date > todayIso()) errors.push([ui.fDate, 'errDate', 'Дата съёмки не может быть в будущем.']);
    else if (date < '1900-01-01') errors.push([ui.fDate, 'errDate', 'Слишком ранняя дата.']);
    else setError(ui.fDate, 'errDate', '');

    errors.forEach(([input, id, text]) => setError(input, id, text));
    if (errors.length) {
      (errors[0][0] === ui.fFile ? ui.fFile : errors[0][0]).focus();
      return null;
    }
    return { title, country, category: ui.fCategory.value, date, description: ui.fDesc.value.trim() };
  }

  function submitAdd(e) {
    e.preventDefault();
    const data = validate();
    if (!data) return;
    const photo = Object.assign({ id: 'u' + Date.now(), src: state.pendingFile, mine: true }, data);
    state.photos.push(photo);
    save();
    ui.addDialog.close();
    renderCountries();
    render();
    const visible = getSelection().some((p) => p.id === photo.id);
    toast(visible ? 'Фото «' + photo.title + '» добавлено.' : 'Фото добавлено, но скрыто фильтрами. Сбросьте их, чтобы увидеть.', 'ok');
    const card = $('.card[data-id="' + photo.id + '"]', ui.grid);
    if (card) card.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }

  // ---------- Уведомления ----------
  function toast(text, type) {
    const t = el('div', 'toast' + (type ? ' toast--' + type : ''), text);
    ui.toasts.append(t);
    while (ui.toasts.children.length > 3) ui.toasts.firstElementChild.remove();
    setTimeout(() => {
      t.classList.add('is-leaving');
      t.addEventListener('animationend', () => t.remove(), { once: true });
    }, 2800);
  }

  // ---------- Сброс фильтров ----------
  function resetFilters() {
    state.category = 'all';
    state.country = 'all';
    state.query = '';
    ui.search.value = '';
    ui.country.value = 'all';
    render();
  }

  // ---------- События ----------
  ui.navItems.forEach((b) => b.addEventListener('click', () => {
    state.view = b.dataset.view;
    state.category = 'all';
    render();
    ui.sidebar.classList.remove('is-open');
    ui.menuBtn.setAttribute('aria-expanded', 'false');
  }));

  ui.menuBtn.addEventListener('click', () => {
    const open = ui.sidebar.classList.toggle('is-open');
    ui.menuBtn.setAttribute('aria-expanded', String(open));
  });

  ui.chips.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    state.category = chip.dataset.cat;
    render();
  });

  ui.country.addEventListener('change', () => { state.country = ui.country.value; render(); });
  ui.sort.addEventListener('change', () => { state.sort = ui.sort.value; render(); });

  let searchTimer;
  ui.search.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { state.query = ui.search.value; render(); }, 200);
  });

  // Делегирование: один обработчик на всю сетку
  ui.grid.addEventListener('click', (e) => {
    const fav = e.target.closest('.fav-btn');
    if (fav) { toggleFav(fav.dataset.fav); return; }
    const open = e.target.closest('.card__open');
    if (open) openViewer(open.closest('.card').dataset.id);
  });

  ui.resetBtn.addEventListener('click', resetFilters);
  ui.addBtn.addEventListener('click', openAdd);
  ui.emptyAddBtn.addEventListener('click', openAdd);

  ui.vPrev.addEventListener('click', () => step(-1));
  ui.vNext.addEventListener('click', () => step(1));
  ui.vClose.addEventListener('click', closeViewer);
  ui.vFav.addEventListener('click', () => toggleFav(state.viewer.ids[state.viewer.index]));
  ui.vDelete.addEventListener('click', deleteCurrent);
  ui.vStrip.addEventListener('click', (e) => {
    const t = e.target.closest('.strip__item');
    if (!t) return;
    state.viewer.index = Number(t.dataset.index);
    renderViewer();
  });
  ui.viewer.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key.toLowerCase() === 'f' || e.key.toLowerCase() === 'а') ui.vFav.click();
  });
  ui.viewer.addEventListener('click', (e) => { if (e.target === ui.viewer) closeViewer(); });
  ui.viewer.addEventListener('close', resetDelete);

  ui.addForm.addEventListener('submit', submitAdd);
  ui.addClose.addEventListener('click', () => ui.addDialog.close());
  ui.addCancel.addEventListener('click', () => ui.addDialog.close());
  ui.fFile.addEventListener('change', () => readFile(ui.fFile.files[0]));
  ['dragenter', 'dragover'].forEach((t) => ui.drop.addEventListener(t, (e) => { e.preventDefault(); ui.drop.classList.add('is-drag'); }));
  ['dragleave', 'drop'].forEach((t) => ui.drop.addEventListener(t, () => ui.drop.classList.remove('is-drag')));
  ui.drop.addEventListener('drop', (e) => { e.preventDefault(); readFile(e.dataTransfer.files[0]); });
  ui.fDesc.addEventListener('input', () => { ui.descCounter.textContent = ui.fDesc.value.length + ' / 200'; });
  [ui.fTitle, ui.fCountry, ui.fCategory, ui.fDate].forEach((input) => input.addEventListener('input', () => {
    input.classList.remove('is-invalid');
    input.removeAttribute('aria-invalid');
    const err = $('#' + input.getAttribute('aria-describedby'));
    if (err) err.textContent = '';
  }));

  // ---------- Запуск ----------
  ui.fCategory.append(new Option('Выберите категорию', ''));
  CATEGORIES.forEach((c) => ui.fCategory.append(new Option(c.name, c.id)));
  load();
  renderCountries();
  render();

  // Для проверки из консоли
  window.gallery = { state, toggleFav, openViewer, step, getSelection };
})();
