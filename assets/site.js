/* Собрано из _src/calc-core.js и _src/client.js */
/* Расчёт времени работы. Один и тот же код считает примеры при сборке и калькулятор в браузере. */
var RS = {
  dod: 0.9, eff: 0.9, own: 30, max: 3000,
  hours: function (watts, wh, k) { return wh * (k || RS.dod * RS.eff) / (watts + RS.own); },
  num: function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); },
  dur: function (h) {
    if (h < 1) return Math.floor(h * 60) + '\u00a0мин';
    if (h < 10) return (Math.floor(h * 10) / 10).toFixed(1).replace('.', ',').replace(',0', '') + '\u00a0ч';
    return Math.floor(h) + '\u00a0ч';
  },
  until: function (start, h) {
    var t = start + (h < 10 ? Math.floor(h * 60) : Math.floor(h) * 60), d = Math.floor(t / 1440), m = t % 1440;
    var c = ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + m % 60).slice(-2);
    return c + (d === 0 ? ' того же дня' : d === 1 ? ' следующего дня' : ' на ' + d + '-й день после отключения');
  },
  /* Шкала: светлые участки — день (8:00–17:00), тёмные — вечер и ночь, полоса — время работы. */
  bar: function (start, h) {
    var span = h <= 22 ? 24 : h <= 46 ? 48 : h <= 92 ? 96 : Math.ceil((h + 4) / 24) * 24;
    var s = start / 60, out = '', step = span <= 24 ? 6 : span <= 48 ? 12 : 24, p = function (x) { return (x / span * 100).toFixed(2) + '%'; };
    for (var d = 0; d * 24 <= span + 24; d++) {
      var a = Math.max(0, d * 24 + 8 - s), b = Math.min(span, d * 24 + 17 - s);
      if (b > a) out += '<i class="day" style="left:' + p(a) + ';width:' + p(b - a) + '"></i>';
    }
    out += '<i class="run" style="width:' + p(Math.min(h, span)) + '"></i>';
    for (var t = Math.ceil((s + 0.01) / step) * step; t - s < span; t += step) {
      if (t - s < span * 0.05 || t - s > span * 0.95) continue;
      var mid = t % 24 === 0;
      if (span > 192 && (t / 24) % 2) continue;
      out += '<b style="left:' + p(t - s) + '">' + (span > 48 ? 'день\u00a0' + (t / 24 + 1) : (mid ? '00' : ('0' + t % 24).slice(-2)) + ':00') + '</b>';
    }
    return out;
  }
};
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

  all('[data-lead]').forEach(function (form) {
    var name = $('[data-name]', form), phone = $('[data-phone]', form), city = $('[data-city]', form);
    var draft = $('[data-draft]', form), draftText = $('textarea', draft);
    form.addEventListener('input', function (event) {
      if (event.target.matches('input')) event.target.setCustomValidity('');
      draft.hidden = true;
      draftText.value = '';
    });
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var number = phone.value.trim(), digits = number.replace(/\D/g, '').length;
      name.setCustomValidity(name.value.trim() ? '' : 'Укажите имя.');
      city.setCustomValidity(city.value.trim() ? '' : 'Укажите город.');
      phone.setCustomValidity(/^\+?[\d ()-]+$/.test(number) && digits >= 7 && digits <= 15 ? '' : 'Укажите номер телефона.');
      if (!form.reportValidity()) return;

      var message = [
        'Здравствуйте! Нужен расчёт доставки или обратный звонок.',
        'Имя: ' + name.value.trim(),
        'Телефон: ' + number,
        'Город: ' + city.value.trim(),
        'Даю согласие на обработку этих данных для ответа на запрос.'
      ].join('\n');
      draftText.value = message;
      draft.hidden = false;
      goal('lead_form', form.dataset.place);
      window.location.href = 'sms:' + form.dataset.tel + '?body=' + encodeURIComponent(message);
    });
    form.hidden = false;
  });

  /* Панель связи прячется, пока основные кнопки целиком видны. */
  var dock = $('.dock'), hero = $('[data-hero-call]');
  if (dock && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { dock.classList.toggle('off', e[0].intersectionRatio >= 1); },
      { rootMargin: '-70px 0px 0px', threshold: 1 }).observe(hero);
  }

  /* Меню закрывается по Escape и по нажатию вне его. */
  var menu = $('.menu');
  if (menu) {
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.open) { menu.open = false; $('summary', menu).focus(); } });
    document.addEventListener('click', function (e) { if (menu.open && (!menu.contains(e.target) || e.target.closest('.menu a'))) menu.open = false; });
  }

  /* RS_goal доступна при включённой Метрике. */
  function goal(name, place) { if (window.RS_goal) window.RS_goal(name, place); }
})();
