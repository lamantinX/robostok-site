/* Собрано из _src/quiz.js */
/* Подбор станции. Ответы живут только в этой вкладке: ничего не отправляется и не сохраняется. */
(function () {
  var root = document.querySelector('[data-quiz]');
  if (!root) return;
  var $ = function (s) { return root.querySelector(s); };
  var all = function (s) { return Array.prototype.slice.call(root.querySelectorAll(s)); };
  var form = $('form'), steps = all('[data-step]'), LAST = steps.length, result = $('[data-result]'), extra = $('[data-extra]'),
      other = $('[data-other]'), err = $('[data-err]'), WH = 8000, NB = '\u00a0', now = 0, sent = {}, text = '';

  /* Каждая цель квиза уходит один раз за просмотр, даже если человек возвращался назад. */
  function once(name) { if (!sent[name]) { sent[name] = 1; goal(name); } }
  function goal(name) { if (window.RS_goal) window.RS_goal(name, 'quiz'); }
  function radio(name) { return $('input[name=' + name + ']:checked'); }
  function set(slot, value) { var e = $('[data-r=' + slot + ']'); e.textContent = value || ''; e.hidden = !value; }

  function sync() {
    var p = radio('place'), shop = !!p && p.value === 'shop';
    all('[data-set]').forEach(function (g) { g.hidden = g.disabled = (g.dataset.set === 'biz') !== shop; });
  }
  function check(n) {
    if (n === 1) return radio('place') ? '' : 'Выберите, где нужен резерв.';
    if (n === 2) {
      if (!extra.validity.valid) return 'Впишите мощность целым числом от 0 до 50' + NB + '000' + NB + 'Вт.';
      return all('[data-step="2"] input[type=checkbox]:checked').some(function (c) { return !c.matches(':disabled'); }) || +extra.value ? '' : 'Отметьте хотя бы один прибор или впишите мощность.';
    }
    if (n === 3) {
      if (!radio('need')) return 'Выберите, на сколько часов нужен резерв.';
      return radio('need').value !== 'other' || (other.value && other.validity.valid) ? '' : 'Впишите часы целым числом от 1 до 240.';
    }
    if (n === 4) return radio('city') ? '' : 'Выберите город.';
    return radio('when') ? '' : 'Выберите, когда нужна станция.';
  }
  /* Дальше первого шага без ответа уйти нельзя, в том числе кнопкой «Вперёд» браузера. */
  function allowed(n) {
    for (var i = 1; i < n && i <= LAST; i++) if (check(i)) return i;
    return n;
  }
  function error(msg) {
    err.textContent = msg;
    var bad = now === 2 && !extra.validity.valid ? extra : now === 3 && radio('need') && radio('need').value === 'other' ? other : null;
    [extra, other].forEach(function (i) { if (i === bad && msg) i.setAttribute('aria-invalid', 'true'); else i.removeAttribute('aria-invalid'); });
    if (msg) (bad || steps[now - 1].querySelector('input:not(:disabled)')).focus();
  }
  function show(n, quiet) {
    now = n;
    root.dataset.state = n === 0 ? 'start' : n > LAST ? 'result' : 'steps';
    form.hidden = n === 0 || n > LAST;
    result.hidden = n <= LAST;
    steps.forEach(function (s, i) { s.hidden = i !== n - 1; });
    err.textContent = '';
    if (n > 0 && n <= LAST) {
      $('[data-count]').textContent = 'Шаг ' + n + ' из ' + LAST;
      $('[data-fill]').style.width = n / LAST * 100 + '%';
      $('[data-next]').textContent = n === LAST ? 'Показать расчёт' : 'Дальше';
    }
    if (n > LAST) render();
    if (quiet) return;
    window.scrollTo(0, 0);
    (n === 0 ? $('[data-start]') : n > LAST ? $('[data-r=title]') : steps[n - 1].querySelector('h2')).focus({ preventScroll: true });
  }
  function go(n) { history.pushState({ q: n }, ''); show(n); }

  function answers() {
    var a = { w: 0, names: [], has: {}, starts: [], heat: false };
    all('[data-step="2"] input[type=checkbox]:checked').forEach(function (c) {
      if (c.matches(':disabled')) return;
      a.w += +c.value; a.has[c.dataset.key] = 1; a.names.push(c.dataset.name);
      if (c.dataset.kind === 'heat') a.heat = true;
      if (c.dataset.kind === 'start') a.starts.push(c.dataset.key);
    });
    if (+extra.value) { a.w += +extra.value; a.names.push('другое ' + RS.num(+extra.value) + NB + 'Вт'); a.has.other = 1; }
    a.need = radio('need').value === 'other' ? +other.value : +radio('need').value;
    a.place = radio('place'); a.city = radio('city'); a.when = radio('when');
    return a;
  }
  function verdict(a) {
    a.over = a.w > RS.max;
    a.h = a.w && !a.over ? RS.hours(a.w, WH) : 0;
    a.kind = a.heat || a.over ? 'no' : a.starts.length ? 'start' : a.h < a.need ? 'less' : 'fit';
    return a;
  }

  function render() {
    var a = verdict(answers()), pump = a.has.pump, enough = a.h >= a.need, t, why = [], need = a.need + NB + 'ч', got = RS.dur(a.h), rest;
    var short = 'Нужно ' + need + ', а по расчёту выходит около ' + got + '.';
    if (a.kind === 'fit') {
      t = 'Подходит: заряда хватит на ' + need;
      why.push('По расчёту станция проработает около ' + got + ', вам нужно ' + need + '.');
      if (a.h * 0.8 < a.need) why.push('Запас небольшой: если приборы возьмут больше среднего, часов станет меньше.');
    } else if (a.kind === 'less') {
      t = 'Хватит на меньше часов, чем нужно';
      why.push(short);
    } else if (a.kind === 'start') {
      t = pump ? 'Сначала нужно проверить пусковой ток насоса' : 'Сначала нужно проверить пусковой ток витрины';
      why.push(pump
        ? 'При пуске насос берёт в несколько раз больше, чем в работе. До покупки его пусковой ток измеряет электрик, иначе у станции может сработать защита.'
        : 'При пуске компрессор витрины берёт в несколько раз больше паспортной мощности. Проверьте это до покупки, иначе у станции может сработать защита.');
      if (pump && a.has.case) why.push('Пуск холодильной витрины проверяют так же.');
      if (pump) why.push(a.w ? 'Насос в часах не учтён: с ним заряда хватит на меньшее время.' : 'Часы посчитаем, когда станет известна мощность насоса и сколько он работает.');
      if (a.w) why.push(enough ? (pump ? 'Остальным приборам' : 'По запасу энергии') + ' заряда хватает: нужно ' + need + ', по расчёту около ' + got + '.' : short);
    } else {
      t = 'Станция не подходит для этого набора';
      if (a.heat) why.push('Обогрев и бойлер слишком быстро расходуют заряд: один обогреватель на 1500' + NB + 'Вт разрядит станцию примерно за ' + RS.dur(RS.hours(1500, WH)) + '.');
      if (a.over) why.push('Нагрузка ' + RS.num(a.w) + NB + 'Вт выше 3' + NB + 'кВт, максимальной мощности инвертора по каталогу.');
      if (a.heat && a.h) why.push('Без обогрева и бойлера остальным приборам хватит примерно на ' + got + '. Вам нужно ' + need + '.');
      if (pump) why.push('Для насоса отдельно проверяют пусковой ток.');
    }
    if (a.h && !enough && a.kind !== 'no') {
      rest = Math.floor(WH * RS.dod * RS.eff / a.need - RS.own);
      why.push(rest >= 10 ? 'Чтобы хватило на ' + need + ', средняя нагрузка должна быть не больше ' + RS.num(rest) + NB + 'Вт. Уберите часть приборов или посмотрите системы большей ёмкости.' : 'Для такого срока одной станции мало, нужна подзарядка или система большей ёмкости.');
    }
    result.dataset.kind = a.kind;
    set('title', t);
    var box = $('[data-r=why]'); box.textContent = '';
    why.forEach(function (s) { var p = document.createElement('p'); p.textContent = s; box.appendChild(p); });

    set('load', a.w ? RS.num(a.w) + NB + 'Вт' : 'не посчитана');
    set('hours', a.h ? '≈' + NB + got : '—');
    var note = [a.heat && 'обогрева и бойлера', pump && 'насоса'].filter(Boolean).join(', ');
    set('without', note && a.w ? 'Без учёта: ' + note : '');
    set('need', need);
    set('safe', a.h ? 'С запасом 20% рассчитывайте на ' + RS.dur(a.h * 0.8) + '.' : '');
    var span = Math.max(a.h, a.need) * 1.08;
    $('[data-r=bar]').hidden = !a.h;
    $('[data-run]').style.width = a.h / span * 100 + '%';
    $('[data-mark]').style.left = a.need / span * 100 + '%';

    /* Реальный случай показываем только для такого же набора; роутер почти не меняет нагрузку. */
    var base = a.has.boiler && a.has.fridge && a.has.light, same = Object.keys(a.has).every(function (k) { return /^(boiler|fridge|light|router)$/.test(k); });
    $('[data-r=case]').hidden = !(a.kind === 'fit' && base && same);

    var sys = $('[data-r=system]'), biz = a.place.value === 'shop';
    sys.hidden = a.kind === 'fit';
    sys.firstElementChild.href = biz ? '/rezervnoe-pitanie-dlya-biznesa/' : '/rezervnoe-pitanie-doma/';
    sys.firstElementChild.textContent = biz ? 'Системы резервного питания для бизнеса' : 'Системы резервного питания для дома';
    $('[data-call]').textContent = a.kind === 'no' ? 'Позвонить и обсудить систему' : 'Позвонить и записаться на показ';
    set('where', { donetsk: 'Показ в Донецке по договорённости.', region: 'Показ в Донецке. Отправку в ваш город обсудим по телефону.' }[a.city.value] || 'Показ в Донецке. Доставку в ваш город и подъём обсудим по телефону.');
    set('when', { now: 'Перед поездкой уточните остаток по телефону.', later: 'Не спешите: сохраните расчёт и проверьте приборы по списку ниже.' }[a.when.value] || 'Перед поездкой уточните остаток и договоритесь о времени.');

    all('[data-if]').forEach(function (li) { li.hidden = !li.dataset.if.split(' ').some(function (k) { return a.has[k]; }); });

    var plain = function (s) { return s.replace(/[\u00a0\u202f]/g, ' ').replace(/\u2011/g, '-').replace(/\s+/g, ' ').trim(); };
    var hoursLine = a.h ? 'по расчёту около ' + got + (note ? ' (без учёта: ' + note + ')' : '') : a.over ? 'мощность выше 3 кВт' : 'часы не посчитаны';
    var phone = root.dataset.phone, site = root.dataset.site;
    var brief = { fit: 'станция подходит', less: 'часов меньше, чем нужно', start: 'нужно проверить пусковой ток', no: 'станция не подходит' }[a.kind];
    $('[data-sms]').href = 'sms:' + root.dataset.tel + '?&body=' + encodeURIComponent(plain('Здравствуйте! Мой расчёт на ' + site + ': ' + a.place.dataset.name + '; ' + a.names.join(', ') + '. Нагрузка ' + (a.w ? RS.num(a.w) + ' Вт' : 'не посчитана') + ', нужно ' + need + ', ' + hoursLine + '. Итог: ' + brief + '. Город: ' + a.city.dataset.name + ', ' + a.when.dataset.name + '.'));
    text = ['Расчёт для станции Blue Carbon U-Powers 8 кВт·ч', 'Где: ' + a.place.dataset.name, 'Приборы: ' + a.names.join(', '), 'Средняя нагрузка: ' + (a.w ? RS.num(a.w) + ' Вт' : 'не посчитана'), 'Нужно: ' + need + '; ' + hoursLine, 'Итог: ' + t + '.']
      .concat(why, $('[data-r=case]').hidden ? [] : [$('[data-r=case]').textContent], '', 'Что проверить до покупки:', all('[data-list] li').filter(function (li) { return !li.hidden; }).map(function (li) { return '- ' + li.textContent; }), '', $('[data-offer]').textContent, 'Робосток, ' + phone + ', ' + site)
      .map(plain).join('\n');
    set('devices', a.names.join(', '));
    $('[data-copied]').textContent = '';
  }

  function copy() {
    var said = function (ok) { $('[data-copied]').textContent = ok ? 'Расчёт скопирован.' : 'Не получилось скопировать. Выделите текст на странице или распечатайте его.'; };
    var old = function () {
      var t = document.createElement('textarea'), ok = false, back = document.activeElement;
      t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;top:0;opacity:0';
      document.body.appendChild(t); t.select();
      try { ok = document.execCommand('copy'); } catch (e) { /* ниже сообщим, что не вышло */ }
      t.remove(); if (back) back.focus();
      said(ok);
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { said(true); }, old);
    else old();
  }

  $('[data-start]').addEventListener('click', function (e) { e.preventDefault(); once('quiz_start'); go(1); });
  /* Кнопка не отправляет форму: иначе Метрика на каждом шаге считала бы «отправку формы». Enter работает как «Дальше». */
  function next() {
    var msg = check(now);
    if (msg) return error(msg);
    once('quiz_step_' + now);
    if (now === LAST) once('quiz_finish');
    go(now + 1);
  }
  $('[data-next]').addEventListener('click', next);
  form.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.repeat && e.target.matches('input')) { e.preventDefault(); next(); }
  });
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  form.addEventListener('input', function (e) {
    if (e.target.name === 'place') sync();
    if (e.target === other) $('input[name=need][value=other]').checked = true;
    error('');
  });
  all('[data-back]').forEach(function (b) { b.addEventListener('click', function () { history.back(); }); });
  $('[data-again]').addEventListener('click', function () { form.reset(); sync(); go(1); });
  $('[data-copy]').addEventListener('click', function () { goal('copy_click'); copy(); });
  $('[data-sms]').addEventListener('click', function () { goal('sms_click'); });
  $('[data-print]').addEventListener('click', function () { window.print(); });
  window.addEventListener('popstate', function (e) { if (e.state && e.state.q != null) show(allowed(e.state.q)); });

  form.reset(); sync();
  history.replaceState({ q: 0 }, '');
  show(0, true);
})();
