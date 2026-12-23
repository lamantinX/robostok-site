(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var all = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  all('[data-calc]').forEach(function (f) {
    var out = $('[data-hours]', f), till = $('[data-until]', f), sum = $('[data-sum]', f), bar = $('[data-bar]', f),
        safe = $('[data-safe]', f), extra = $('[data-extra]', f), start = $('[data-start]', f), touched = false;
    function empty(msg) {
      out.textContent = '—'; till.textContent = msg; safe.textContent = ''; bar.innerHTML = '';
      all('[data-wh]', f).forEach(function (c) { c.textContent = '—'; });
    }
    function run() {
      var w = 0;
      all('input[type=checkbox]', f).forEach(function (c) { if (c.checked) w += +c.value; });
      if (!extra.validity.valid) { sum.textContent = '—'; return empty('Впишите мощность целым числом от 0 до 50 000 Вт.'); }
      w += +extra.value || 0;
      sum.textContent = RS.num(w) + '\u00a0Вт';
      if (!w) return empty('Отметьте хотя бы один прибор.');
      all('[data-wh]', f).forEach(function (c) {
        c.textContent = RS.dur(+c.dataset.wh * +c.dataset.k / (w + RS.own));
      });
      if (w > RS.max) {
        empty('Это выше 3 кВт, максимальной мощности инвертора по каталогу. Уберите часть приборов.');
        return;
      }
      var h = RS.hours(w, 8000), t = (start.value || '19:00').split(':'), s = t[0] * 60 + +t[1];
      out.textContent = '≈\u00a0' + RS.dur(h);
      till.textContent = 'примерно до ' + RS.until(s, h);
      safe.textContent = 'С запасом 20% рассчитывайте на ' + RS.dur(h * 0.8) + '.';
      bar.innerHTML = RS.bar(s, h);
    }
    f.addEventListener('input', function () { run(); if (!touched) { touched = true; goal('calc', f.dataset.place); } });
    f.addEventListener('submit', function (e) { e.preventDefault(); });
    run();
  });

  /* Нижняя панель звонка прячется, пока на экране видна основная кнопка. */
  var dock = $('.dock'), hero = $('[data-hero-call]');
  if (dock && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { dock.classList.toggle('off', e[0].isIntersecting); }).observe(hero);
  }

  /* Меню закрывается по Escape и по нажатию вне его. */
  var menu = $('.menu');
  if (menu) {
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.open) { menu.open = false; $('summary', menu).focus(); } });
    document.addEventListener('click', function (e) { if (menu.open && (!menu.contains(e.target) || e.target.closest('.menu a'))) menu.open = false; });
  }

  /* Цели Яндекс Метрики. Работают только если в _src/facts.json указан номер счётчика. */
  function goal(name, place) {
    if (window.ym && window.RS_YM) window.ym(window.RS_YM, 'reachGoal', name, { place: place || '', page: location.pathname });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-goal]');
    if (a) goal(a.dataset.goal, a.dataset.place);
  });
})();
