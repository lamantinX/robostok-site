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
