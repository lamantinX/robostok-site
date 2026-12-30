import { F, call, img, price, stock, dateShort, LOADS, LOADS_BIZ, FORMULA, PRODUCT, STOCK_NOTE } from '../lib.mjs';

/* Ключи нужны скрипту, чтобы узнать набор «котёл, холодильник, свет» и приборы с тяжёлым пуском. */
const KEYS = { 'Холодильник': 'fridge', 'Роутер': 'router', 'Свет, 5 светодиодных ламп': 'light', 'Газовый котёл с насосом': 'boiler', 'Холодильная витрина': 'case' };
const name = (n) => n.toLowerCase().replace(/, \d.*$/, '');
const box = (n, em, key, watts, kind = '') => `<label class="pick"><input type="checkbox" value="${watts}" data-key="${key}" data-name="${name(n)}"${kind ? ` data-kind="${kind}"` : ''}><span>${n}<em>${em}</em></span></label>`;
const loads = (list, p) => list.map(([n, w], i) => box(n, `${w} Вт`, KEYS[n] || p + i, w, KEYS[n] === 'case' ? 'start' : '')).join('\n');
const radios = (group, list) => list.map(([v, n, said]) => `<label class="pick"><input type="radio" name="${group}" value="${v}" data-name="${said || n}"><span>${n}</span></label>`).join('\n');
const step = (n, title, hint, body) => `<fieldset data-step="${n}" aria-describedby="q-hint-${n}" hidden><legend><h2 tabindex="-1">${title}</h2></legend><p class="q-hint" id="q-hint-${n}">${hint}</p>
${body}
</fieldset>`;
const offer = `${price} за станцию. ${F.stock > 0 ? STOCK_NOTE : 'Наличие уточняйте по телефону.'} Показ в Донецке по договорённости, отправка ТК по России по согласованию.`;

const p = { path: '/podbor/', h1: 'Сколько часов ваш дом проработает без света?' };
const body = `<div class="quiz" data-quiz data-state="start" data-tel="${F.tel}" data-phone="${F.phone}" data-site="${F.site.replace('https://', '')}">
<div class="hero q-hero"><div class="hero-in">
<div class="hero-text">
<h1>${p.h1}</h1>
<p class="lead">Пять вопросов, и вы сразу увидите личный расчёт для станции на 8 кВт·ч. Телефон вводить не нужно.</p>
<div class="act"><a class="btn" href="/#calculator" data-start>Посчитать</a></div>
<noscript><p>Подбор работает с включённым JavaScript. Без него позвоните ${call('quiz-noscript', F.phone, 'nw')} или откройте <a href="/#calculator">калькулятор с готовым примером</a>.</p></noscript>
</div>
<figure class="hero-photo">${img('u-powers-kuhnya', 'Станция Blue Carbon U-Powers 8 кВт·ч на кухне, экран включён', '(max-width:860px) 100vw, 50vw', true)}<figcaption>Blue Carbon U-Powers 8 кВт·ч, реальная станция.</figcaption></figure>
</div></div>
<div class="wrap">
<form class="q-form ym-disable-submit" novalidate autocomplete="off" hidden>
<div class="q-top"><p data-count aria-live="polite">Шаг 1 из 5</p><div class="q-line" aria-hidden="true"><i data-fill></i></div></div>
${step(1, 'Где нужен резерв?', 'От этого зависит список приборов.', radios('place', [['flat', 'Квартира', 'квартира'], ['house', 'Дом', 'дом'], ['shop', 'Магазин или офис', 'магазин или офис']]))}
${step(2, 'Что должно работать без света?', 'Отметьте всё нужное. Мощности средние, как в калькуляторе сайта.', `<fieldset class="q-set" data-set="home"><legend class="vh">Приборы для дома</legend>${loads(LOADS, 'h')}</fieldset>
<fieldset class="q-set" data-set="biz" hidden disabled><legend class="vh">Оборудование магазина или офиса</legend>${loads(LOADS_BIZ, 'b')}</fieldset>
${box('Насос', 'проверим пуск', 'pump', 0, 'start')}
${box('Электрообогрев или бойлер', 'большой расход', 'heat', 0, 'heat')}
<label class="q-num">Другое, Вт<input class="ym-disable-keys" data-extra type="number" min="0" max="50000" step="1" inputmode="numeric" placeholder="0" aria-describedby="q-err"></label>`)}
${step(3, 'На сколько часов нужен резерв?', 'Сколько обычно нет света подряд.', radios('need', [[4, '4 часа'], [8, '8 часов'], [12, '12 часов'], [24, '24 часа'], ['other', 'Другое время']]) + `
<label class="q-num">Другое время, часов<input class="ym-disable-keys" data-other type="number" min="1" max="240" step="1" inputmode="numeric" placeholder="36" aria-describedby="q-err"></label>`)}
${step(4, 'В каком вы городе?', 'Станции находятся в Донецке; показ и самовывоз — по договорённости, отправка ТК по России по согласованию.', radios('city', [['donetsk', 'Донецк'], ['makeevka', 'Макеевка'], ['mariupol', 'Мариуполь'], ['lugansk', 'Луганск'], ['melitopol', 'Мелитополь'], ['berdyansk', 'Бердянск'], ['zaporozhye', 'Запорожская область'], ['kherson', 'Херсонская область'], ['south', 'Юг России'], ['russia', 'Другой регион России']]))}
${step(5, 'Когда нужна станция?', 'Последний вопрос, дальше расчёт.', radios('when', [['now', 'Сейчас', 'станция нужна сейчас'], ['month', 'В этом месяце', 'станция нужна в этом месяце'], ['later', 'Присматриваюсь', 'пока присматриваюсь']]))}
<p class="q-err" id="q-err" data-err role="alert"></p>
<div class="q-nav"><button class="q-back" type="button" data-back>Назад</button><button class="btn" type="button" data-next>Дальше</button></div>
</form>

<div class="q-result" data-result hidden>
<div class="q-main">
<h2 tabindex="-1" data-r="title"></h2>
<div class="lcd">
<p class="sum"><span>Средняя нагрузка</span><b data-r="load"></b></p>
<p class="q-hours" data-r="hours"></p>
<p data-r="without"></p>
<div class="q-bar" data-r="bar" aria-hidden="true"><i data-run></i><b data-mark></b></div>
<p class="sum q-need"><span>Вам нужно</span><b data-r="need"></b></p>
<p data-r="safe"></p>
</div>
<div class="q-side">
<div class="q-why" data-r="why"></div>
<p class="note" data-r="case">Пример расчёта: котёл, холодильник, роутер и свет, 225 Вт — около 25 ч без подзарядки. Это оценка, а не результат испытания.</p>
<p data-r="system" hidden><a href="/sistemy-rezervnogo-pitaniya/">Системы резервного питания большей мощности</a></p>
<p class="price"><b>${price}</b><span>${F.stock > 0 ? `всего ${stock} на ${dateShort(F.stockDate)}, остаток общий` : 'наличие уточняйте по телефону'}</span></p>
<div class="q-act" data-hero-call>
<a class="btn" href="tel:${F.tel}" data-place="quiz" data-call>Позвонить и записаться на показ</a>
<a class="q-btn" href="sms:${F.tel}" data-sms>Отправить расчёт по SMS</a>
<button class="q-btn" type="button" data-copy>Скопировать расчёт</button>
</div>
<p class="fine" role="status" data-copied></p>
<p class="fine"><span data-r="where"></span> <span data-r="when"></span> SMS откроется в вашем телефоне с готовым текстом, отправляете его вы сами.</p>
</div>
</div>
<section class="q-check" aria-labelledby="q-check">
<h2 id="q-check">Что проверить до покупки</h2>
<p class="fine">Ваши приборы: <span data-r="devices"></span></p>
<ul class="list" data-list>
<li>Мощность на шильдике каждого прибора. Всё, что включается одновременно, должно быть меньше 3 кВт, это максимум инвертора по каталогу.</li>
<li>Мощную технику включите на показе: сколько станция может отдавать долго, каталог не указывает.</li>
<li data-if="fridge">Запуск холодильника от станции: компрессор при пуске берёт больше обычного.</li>
<li data-if="case">Пусковой ток каждой холодильной витрины.</li>
<li data-if="pump">Пусковой ток насоса: его измеряет электрик.</li>
<li data-if="boiler">Заземление, фазировку и требования производителя котла.</li>
<li>Место: ровный пол, сухо, температура выше 0 °C, решётки ничем не закрыты.</li>
<li>Подъём: станция весит 68,6 кг, по лестнице её несут вдвоём или с грузчиками.</li>
<li>Остаток на день поездки, доставку, подключение, оплату и возврат. Всё это согласуйте до оплаты.</li>
</ul>
<div class="q-tools"><button class="q-back" type="button" data-print>Распечатать</button><button class="q-back" type="button" data-back>Изменить ответы</button><button class="q-back" type="button" data-again>Начать заново</button></div>
<p class="fine">Формула: ${FORMULA}. Это оценка запаса энергии, а не замер. Подойдёт ли станция вашим приборам по мощности, проверяют отдельно. <a href="${PRODUCT}">Фото и характеристики станции</a></p>
<p class="q-print" data-offer>${offer}</p>
<p class="q-print">Робосток, ${F.phone}, ${F.site.replace('https://', '')}</p>
</section>
</div>
</div>
</div>`;
export default { ...p, body, lastmod: F.updated, scripts: ['assets/quiz.js'],
  title: 'Подбор зарядной станции: на сколько часов хватит 8 кВт·ч | Робосток',
  desc: `Пять вопросов о ваших приборах, и вы увидите, на сколько часов хватит станции U-Powers 8 кВт·ч. Без ввода телефона. ${price}. Показ в Донецке, отправка ТК по России по согласованию.` };
