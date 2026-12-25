/* Собрано из _src/metrika.js */
/* Яндекс Метрика. Файл подключается к страницам, только если в _src/facts.json указан metrikaId.
   Счётчик загружается после согласия. События до согласия не копятся и потом не отправляются. */
(function () {
  var me = document.currentScript, id = +(me && me.dataset.id), KEY = 'rs_metrika', on = false;
  if (!id) return;
  function saved(v) {
    try { if (v) localStorage.setItem(KEY, v); return localStorage.getItem(KEY); } catch (e) { return v || null; }
  }
  function load() {
    if (on) return;
    on = true;
    window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
    window.ym.l = +new Date();
    /* trackLinks выключен намеренно: иначе в отчёт попал бы адрес sms: вместе с текстом расчёта. */
    window.ym(id, 'init', { webvisor: false, clickmap: false, trackLinks: false, accurateTrackBounce: true });
    /* Классы ym-disable-submit и ym-disable-keys на формах закрывают введённое, даже если Вебвизор включат в кабинете. */
    var s = document.createElement('script');
    s.async = true; s.src = 'https://mc.yandex.ru/metrika/tag.js';
    document.head.appendChild(s);
  }
  /* place — только имя места кнопки на странице. Ответы, город и текст расчёта сюда не передают. */
  window.RS_goal = function (name, place) {
    if (on) window.ym(id, 'reachGoal', name, place ? { place: place } : undefined);
  };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="tel:"]');
    if (a) window.RS_goal('call_click', a.dataset.place);
  });

  function clean() {
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (n.indexOf('_ym') !== 0) return;
      ['', ';domain=' + host, ';domain=.' + host].forEach(function (d) { document.cookie = n + '=;path=/;max-age=0' + d; });
    });
    /* Метрика дублирует свой идентификатор в localStorage. */
    try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf('_ym') === 0) localStorage.removeItem(k); }); } catch (e) { /* память браузера недоступна */ }
  }
  function ask() {
    if (document.querySelector('.consent')) return;
    var box = document.createElement('section'), root = document.documentElement;
    box.className = 'consent';
    box.setAttribute('aria-label', 'Согласие на Яндекс Метрику');
    box.innerHTML = '<p>Можно включить Яндекс Метрику? Она ставит cookie и считает посещения и нажатия. <a href="/privacy/">Подробнее</a></p><div><button type="button" data-v="yes">Согласен</button><button type="button" data-v="no">Отказаться</button></div>';
    box.addEventListener('click', function (e) {
      var v = e.target.dataset.v;
      if (!v) return;
      saved(v); box.remove(); root.style.removeProperty('--consent');
      if (v === 'yes') load();
      else if (on) { clean(); location.reload(); }
    });
    document.body.appendChild(box);
    /* Место под плашку, чтобы она не закрывала конец страницы и элемент в фокусе. */
    root.style.setProperty('--consent', box.offsetHeight + 16 + 'px');
  }
  var v = saved();
  if (v === 'yes') load();
  else if (v !== 'no') ask();
  var again = document.querySelector('[data-consent]');
  if (again) { again.hidden = false; again.addEventListener('click', function () { ask(); document.querySelector('.consent button').focus(); }); }
})();
