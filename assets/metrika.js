/* Собрано из _src/metrika.js */
/* Яндекс Метрика. Номер счётчика задаётся в _src/facts.json. */
(function () {
  var script = document.currentScript, id = +(script && script.dataset.id), key = 'rs_metrika';
  if (!id) return;

  function choice() {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  var enabled = choice() !== 'no';
  var toggle = document.querySelector('[data-metrika-toggle]');
  if (toggle) {
    toggle.hidden = false;
    toggle.textContent = enabled ? 'Отключить Метрику' : 'Включить Метрику';
    toggle.addEventListener('click', function () {
      try {
        localStorage.setItem(key, enabled ? 'no' : 'yes');
        if (enabled) {
          Object.keys(localStorage).filter(function (name) { return name.indexOf('_ym') === 0; })
            .forEach(function (name) { localStorage.removeItem(name); });
        }
      } catch (e) {
        document.querySelector('[data-metrika-status]').textContent = 'Браузер заблокировал сохранение выбора.';
        return;
      }
      if (enabled) {
        var host = location.hostname.replace(/^www\./, '');
        document.cookie.split(';').forEach(function (cookie) {
          var name = cookie.split('=')[0].trim();
          if (name.indexOf('_ym') !== 0) return;
          ['', ';domain=' + host].forEach(function (domain) {
            document.cookie = name + '=;path=/;max-age=0' + domain;
          });
        });
      }
      location.reload();
    });
  }
  if (!enabled) return;

  window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
  window.ym.l = Date.now();
  window.ym(id, 'init', { webvisor: true, clickmap: true, trackLinks: true, accurateTrackBounce: true });

  var tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://mc.yandex.ru/metrika/tag.js';
  document.head.appendChild(tag);

  /* В цели передаём только место кнопки. */
  window.RS_goal = function (name, place) {
    window.ym(id, 'reachGoal', name, place ? { place: place } : undefined);
  };
  document.addEventListener('click', function (event) {
    var link = event.target.closest && event.target.closest('a[href^="tel:"], a[data-goal]');
    if (link) window.RS_goal(link.dataset.goal || 'call_click', link.dataset.place);
  }, true);
})();
