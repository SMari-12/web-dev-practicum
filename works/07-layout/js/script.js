// переключение Desktop / Mobile: кнопками в шапке или само при ширине 768px
// меняется только вид, введенные данные и прокрутка остаются
(function () {
  var BREAKPOINT = '(max-width: 768px)';
  var mq = window.matchMedia(BREAKPOINT);
  var buttons = document.querySelectorAll('[data-view]');

  function apply(view) {
    document.body.classList.toggle('is-mobile', view === 'mobile');
    document.body.classList.toggle('is-desktop', view === 'desktop');
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.view === view));
    });
  }

  // запоминаем выбор в localStorage, если выбора нет - смотрим на ширину окна
  var saved = localStorage.getItem('view');
  apply(saved || (mq.matches ? 'mobile' : 'desktop'));

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      localStorage.setItem('view', b.dataset.view);
      apply(b.dataset.view);
    });
  });

  // при переходе через 768px вид меняется сам, ручной выбор сбрасывается
  mq.addEventListener('change', function (e) {
    localStorage.removeItem('view');
    apply(e.matches ? 'mobile' : 'desktop');
  });
})();
