/* Невский путеводитель — скрипт для штатных компонентов Bootstrap.
   Бизнес-логики здесь нет: проверка форм по образцу документации Bootstrap,
   закрытие мобильного меню и закрытие окон/панелей после отправки.
   Элементы с id (subscribeForm, planForm, planOk, year) подготовлены для работы № 9. */
(function () {
  'use strict';

  // 1. Мобильное меню закрывается после выбора пункта
  const navCollapse = document.getElementById('mainNav');
  const navMenu = bootstrap.Collapse.getOrCreateInstance(navCollapse, { toggle: false });
  navCollapse.querySelectorAll('.nav-link:not(.dropdown-toggle), .dropdown-item').forEach(function (link) {
    link.addEventListener('click', function () {
      if (navCollapse.classList.contains('show')) navMenu.hide();
    });
  });

  // 2. Подписка: проверка адреса и сообщение об успехе
  const subscribeForm = document.getElementById('subscribeForm');
  const subscribeOk = document.getElementById('subscribeOk');
  subscribeForm.addEventListener('submit', function (event) {
    event.preventDefault();
    subscribeForm.classList.add('was-validated');
    if (!subscribeForm.checkValidity()) return;
    const email = document.getElementById('subEmail').value.trim();
    subscribeOk.textContent = 'Готово: первый маршрут придёт на ' + email + '.';
    subscribeOk.classList.remove('d-none');
    subscribeForm.reset();
    subscribeForm.classList.remove('was-validated');
  });

  // 3. План поездки в offcanvas: обязательные поля и дата отъезда не раньше заезда
  const planForm = document.getElementById('planForm');
  const planOk = document.getElementById('planOk');
  const from = document.getElementById('planFrom');
  const to = document.getElementById('planTo');
  const toMsg = document.getElementById('planToMsg');

  function checkDates() {
    if (from.value && to.value && to.value < from.value) {
      to.setCustomValidity('Дата отъезда раньше даты заезда.');
      toMsg.textContent = 'Отъезд не может быть раньше заезда.';
    } else {
      to.setCustomValidity('');
      toMsg.textContent = 'Выберите дату.';
    }
  }
  from.addEventListener('change', function () { to.min = from.value; checkDates(); });
  to.addEventListener('change', checkDates);

  planForm.addEventListener('submit', function (event) {
    event.preventDefault();
    checkDates();
    planForm.classList.add('was-validated');
    if (!planForm.checkValidity()) {
      const firstInvalid = planForm.querySelector(':invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    const name = document.getElementById('planName').value.trim();
    const days = Math.round((new Date(to.value) - new Date(from.value)) / 86400000) + 1;
    planOk.textContent = name + ', заявка принята: маршрут на ' + days + ' дн. придёт на почту в течение суток.';
    planOk.classList.remove('d-none');
  });

  // 4. Сегодняшняя дата как минимум для заезда, год в подвале
  const today = new Date();
  const iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  from.min = iso;
  to.min = iso;
  document.getElementById('year').textContent = today.getFullYear();
})();
