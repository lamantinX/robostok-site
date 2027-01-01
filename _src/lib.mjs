import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const SRC = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.dirname(SRC);
/* Читает текст одинаково при любых переводах строк: Git в Windows может хранить файлы с CRLF. */
export const read = (f) => fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
export const F = JSON.parse(read(path.join(SRC, 'facts.json')));
export const OG_IMAGE = F.site + '/assets/img/og-u-powers.jpg?v=' + crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, 'assets/img/og-u-powers.jpg'))).digest('hex').slice(0, 8);

const box = {};
vm.runInNewContext(read(path.join(SRC, 'calc-core.js')) + ';this.RS=RS', box);
export const RS = box.RS;

/** Номер счётчика Метрики. Пусто — на страницах нет ни скрипта, ни плашки, ни запросов. */
export const YM = String(F.metrikaId || '').trim();
if (YM && !/^\d+$/.test(YM)) throw new Error('metrikaId в _src/facts.json должен состоять из цифр');
export const metrika = () => (YM ? `<script src="/assets/metrika.js?v=${hash('assets/metrika.js')}" data-id="${YM}" defer></script>\n` : '');

const MONTHS = 'января февраля марта апреля мая июня июля августа сентября октября ноября декабря'.split(' ');
export const dateRu = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${MONTHS[m - 1]} ${y}`; };
export const dateShort = (iso) => iso.split('-').reverse().join('.');
export const price = RS.num(F.price) + ' ₽';
export const plural = (n, a, b, c) => (n % 10 === 1 && n % 100 !== 11 ? a : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? b : c);
export const stock = `${F.stock} ${plural(F.stock, 'станция', 'станции', 'станций')}`;
export const STOCK_SHORT = F.stock > 0 ? `${stock} в наличии` : 'Наличие уточняйте';
export const STOCK_NOTE = F.stock > 0 ? `${STOCK_SHORT} в Донецке.` : 'Наличие уточняйте по телефону.';
export const PRODUCT = '/zaryadnaya-stanciya-8-kvt/';
/** Публичная публикация продавца о станции; это источник, а не контакт для заявки. */
export const PRODUCT_POST = 'https://t.me/robostok/13';

/** Часы работы U-Powers при средней нагрузке w, как в калькуляторе. */
export const hrs = (w) => RS.dur(RS.hours(w, 8000));

export const call = (place, text = `Позвонить ${F.phone}`, cls = 'btn', extra = '') =>
  `<a class="${cls}" href="tel:${F.tel}" data-place="${place}"${extra}>${text}</a>`;
export const tg = (place, cls = '', text = 'Написать в Telegram') =>
  `<a class="${cls}" href="https://t.me/${F.telegramContact}" rel="noopener" data-goal="tg_click" data-place="${place}">${text}</a>`;
export const seller = `${F.entity}, ИНН ${F.inn}`;
export const leadLink = (url = '') => `<a href="${url}#delivery-request">Рассчитать доставку</a>`;
export const leadForm = (place) => `<section class="sec cut" id="delivery-request" aria-labelledby="delivery-request-title">
<div class="wrap">
<div class="head"><h2 id="delivery-request-title">Заказать расчёт доставки или обратный звонок</h2><p>Введите данные, чтобы подготовить SMS продавцу. Отправьте сообщение в приложении SMS.</p></div>
<form class="lead-form ym-disable-submit" data-lead data-place="${place}" data-tel="${F.tel}" hidden>
<div class="lead-fields">
<label>Имя<input class="ym-disable-keys" data-name type="text" autocomplete="given-name" maxlength="60" required></label>
<label>Телефон<input class="ym-disable-keys" data-phone type="tel" autocomplete="tel" maxlength="24" required></label>
<label>Город<input class="ym-disable-keys" data-city type="text" autocomplete="address-level2" maxlength="80" required></label>
</div>
<div class="lead-consent"><label><input class="ym-disable-keys" type="checkbox" required> Даю согласие на обработку персональных данных</label> <a href="/privacy/#lead-consent">Текст согласия</a></div>
<button class="btn" type="submit">Подготовить SMS</button>
<div class="ym-hide-content" data-draft hidden>
<p role="status">Если текст не подставился, скопируйте его и отправьте на ${F.phone}.</p>
<label>Текст SMS<textarea class="ym-disable-keys" rows="4" readonly></textarea></label>
</div>
</form>
<noscript><p>Для подготовки SMS включите JavaScript. Вы также можете ${call('delivery-noscript', 'позвонить продавцу', '')}.</p></noscript>
</div></section>`;
export const lineup = () => `<section class="lineup" aria-labelledby="lineup-title">
<h3 id="lineup-title">Станции Blue Carbon в наличии</h3>
<ul>${[[3, F.lineupPrices[3]], [8, F.price], [16, F.lineupPrices[16]]].map(([capacity, amount]) =>
  `<li${capacity === 8 ? ' class="featured"' : ''}><strong>${capacity === 8 ? `<a href="${PRODUCT}">8 кВт·ч</a> · флагман` : `${capacity} кВт·ч`}</strong><span>${RS.num(amount)} ₽</span></li>`).join('')}</ul>
</section>`;
export const FONTS = ['sofia-sans-condensed-750', 'golos-text-400', 'golos-text-600'].map((n) => `<link rel="preload" href="/assets/fonts/${n}.woff2" as="font" type="font/woff2" crossorigin>`).join('\n');

const SIZES = { 'u-powers-kuhnya': [1200, 1067, [480, 800, 1200]], 'u-powers-szadi': [1200, 1067, [480, 800, 1200]], 'u-powers-v-kvartire': [900, 675, [480, 900]], 'u-powers-ruchka': [900, 900, [480, 900]], 'u-powers-ekran': [900, 1200, [480, 900]], 'u-powers-speredi': [900, 1125, [480, 900]], 'sistema-v-shchitovoy': [1200, 800, [640, 1200]], magazin: [1200, 800, [640, 1200]] };
export const img = (name, alt, sizes, eager) => {
  const [w, h, ws] = SIZES[name];
  return `<img src="/assets/img/${name}-${ws[1]}.webp" srcset="${ws.map((x) => `/assets/img/${name}-${x}.webp ${x}w`).join(', ')}" sizes="${sizes}" width="${w}" height="${h}" alt="${alt}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;
};

export const LOADS = [
  ['Холодильник', 60, 1], ['Роутер', 15, 1], ['Свет, 5 светодиодных ламп', 50, 1], ['Газовый котёл с насосом', 100, 1],
  ['Телевизор', 100, 0], ['Ноутбук', 60, 0],
];
export const LOADS_BIZ = [
  ['Холодильная витрина', 180, 1], ['Касса, терминал, компьютер', 120, 1], ['Роутер и камеры', 50, 1], ['Свет, 20 светодиодных ламп', 200, 0], ['Сервер', 350, 0],
];
const OTHERS = [
  ['FOSSiBOT F1200, 1,02 кВт·ч', 1024, 0.81], ['FOSSiBOT F2400, 2,05 кВт·ч', 2048, 0.81], ['PECRON E3800LFP, 3,84 кВт·ч', 3840, 0.81],
  ['PECRON F5000, 5 кВт·ч', 5000, 0.81], ['Стационарная система, 5,12 кВт·ч', 5120, 0.81], ['Стационарная система, 15,36 кВт·ч', 15360, 0.81],
];
export const FORMULA = '8000 Вт·ч × 0,9 × 0,9 ÷ (мощность приборов + 30 Вт)';

export function calc(place, { loads = LOADS, title = 'Сколько часов будет работать ваш набор приборов' } = {}) {
  const w = loads.reduce((s, l) => s + (l[2] ? l[1] : 0), 0), h = RS.hours(w, 8000), id = 'c-' + place;
  return `<section class="calc-sec" id="calculator" aria-labelledby="${id}">
<div class="wrap">
<div class="head"><h2 id="${id}">${title}</h2><p>Отметьте, что должно работать без сети. Мощности усреднённые, свои значения можно вписать.</p></div>
<form class="calc ym-disable-submit" data-calc data-place="${place}">
<div>
<fieldset><legend>Приборы и средняя мощность</legend>
${loads.map(([n, p, on]) => `<label class="pick"><input type="checkbox" value="${p}"${on ? ' checked' : ''}><span>${n}<em>${p} Вт</em></span></label>`).join('\n')}
</fieldset>
<div class="fields">
<label>Другие приборы, Вт<input class="ym-disable-keys" data-extra type="number" min="0" max="50000" step="1" inputmode="numeric" placeholder="0"></label>
<label>Свет отключили в<input class="ym-disable-keys" data-start type="time" value="19:00"></label>
</div>
</div>
<div class="lcd">
<p class="sum"><span>Средняя нагрузка</span><b data-sum>${RS.num(w)} Вт</b></p>
<div aria-live="polite" aria-atomic="true"><p data-hours>≈ ${RS.dur(h)}</p>
<p data-until>примерно до ${RS.until(1140, h)}</p></div>
<div class="bar" data-bar aria-hidden="true">${RS.bar(1140, h)}</div>
<p data-safe>С запасом 20% рассчитывайте на ${RS.dur(h * 0.8)}.</p>
<p>Это запас энергии. Подойдёт ли станция вашим приборам по мощности, проверяют отдельно.</p>
<noscript><p>Показан пример для четырёх отмеченных строк. Чтобы посчитать свой набор, включите JavaScript или позвоните.</p></noscript>
${call('calc', 'Обсудить мой набор приборов')}
</div>
</form>
<div class="act calc-contact">${tg('calc-' + place, 'btn btn-secondary')}${leadLink('/kupit-zaryadnuyu-stanciyu/')}</div>
<div class="how fine"><p>Формула: ${FORMULA}. Первая 0,9 учитывает, что батарею не разряжают до нуля, вторая — потери инвертора, 30 Вт — расход самой станции. Это допущения, а не замер. Холод, возраст батареи и режим техники меняют результат. Пуск мотора проверяют отдельно, <a href="/kak-vybrat-zaryadnuyu-stanciyu/#pusk">вот почему</a>.</p><p>Калькулятор считает запас энергии, а не допустимую мощность. 3 кВт в каталоге — максимум инвертора. Сколько станция может отдавать долго, каталог не указывает, поэтому мощную технику проверьте на показе.</p></div>
</div>
</section>`;
}
/** Таблица других ёмкостей: лежит внутри формы калькулятора, поэтому пересчитывается вместе с ней. */
export function calcWithOthers(place, opt = {}) {
  const loads = opt.loads || LOADS, w = loads.reduce((s, l) => s + (l[2] ? l[1] : 0), 0);
  const t = `<details class="others"><summary>Сравнить с батареями другой ёмкости</summary><table class="tbl"><caption>Та же формула: только запас энергии. Мощность и наличие этих моделей уточняйте.</caption><thead><tr><th>Источник</th><th class="n">Расчётное время</th></tr></thead><tbody>${OTHERS.map(([n, wh, k]) => `<tr><th>${n}</th><td class="n" data-wh="${wh}" data-k="${k}">${RS.dur((wh * k) / (w + RS.own))}</td></tr>`).join('')}</tbody></table></details>`;
  return calc(place, opt).replace('</form>', t + '\n</form>');
}

export const faq = (items) => `<div class="faq">${items.map(([q, a]) => `<details><summary>${q}</summary><div>${a.startsWith('<') ? a : `<p>${a}</p>`}</div></details>`).join('\n')}</div>`;

export const PAGES = {
  '/zaryadnaya-stanciya-8-kvt/': ['Станция 8 кВт·ч', 'Фото, характеристики, цена и условия покупки U-Powers.'],
  '/kak-vybrat-zaryadnuyu-stanciyu/': ['Как выбрать станцию', 'Чем ёмкость отличается от мощности и почему важен пусковой ток.'],
  '/vremya-raboty-ot-stancii/': ['Время работы приборов', 'Холодильник, роутер, свет, котёл: часы и способ пересчитать под себя.'],
  '/rezervnoe-pitanie-kvartiry/': ['Для квартиры', 'Что реально запитать в многоэтажке и где поставить станцию.'],
  '/rezervnoe-pitanie-doma/': ['Для дома', 'Котёл, насос, септик: когда хватит станции, а когда нужна система в щите.'],
  '/rezervnoe-pitanie-dlya-biznesa/': ['Для бизнеса', 'Кассы, витрины, аптечный холод, общепит и офисы.'],
  '/solnechnye-elektrostancii-pod-klyuch/': ['Солнечные станции', 'Сколько вырабатывают панели в Донецке зимой и летом.'],
  '/podbor/': ['Подбор за 5 вопросов', 'Личный расчёт часов для ваших приборов без ввода телефона.'],
  '/kupit-zaryadnuyu-stanciyu/': ['Купить и доставка', 'Донецк, ДНР, ЛНР, Запорожская и Херсонская области, юг России и вся РФ.'],
  '/rezervnoe-pitanie-dachi/': ['Для дачи', 'Холодильник, свет, связь и котёл на даче: что увезти на зиму.'],
  '/rezervnoe-pitanie-kotla/': ['Для котла', 'Газовая автоматика и насос: мощность, фазировка и запас энергии.'],
  '/rezervnoe-pitanie-nasosov/': ['Для насосов', 'Пусковой ток скважинного и циркуляционного насоса, проверка до покупки.'],
  '/rezervnoe-pitanie-kafe/': ['Для кафе и общепита', 'Касса, холод, свет и вентиляция: что реально запитать от станции.'],
  '/rezervnoe-pitanie-ofisa/': ['Для офиса и связи', 'Серверы, рабочие места, интернет и видеонаблюдение без сети.'],
  '/sistemy-rezervnogo-pitaniya/': ['Системы большей мощности', 'Стационарные системы 5–30 кВт·ч, три фазы, генератор и солнце.'],
  '/montazhnikam/': ['Монтажникам', 'Подбор и поставка оборудования для электриков и монтажных бригад.'],
};
/* Короткие названия для шапки; страницы без него остаются в меню и подвале. */
const NAV = ['Станция 8 кВт·ч', 'Как выбрать', 'Время работы', 'Квартира', 'Дом', 'Бизнес', 'Солнце'];
export const next = (paths) => `<ul class="next">${paths.map((p) => `<li><a href="${p}">${PAGES[p][0]}</a><p>${PAGES[p][1]}</p></li>`).join('')}</ul>`;

export const PICKUP = 'Показ и проверка под нагрузкой в Донецке по договорённости.';
export const SHIPPING_SHORT = 'Отправка ТК по всей России (Белгород, Краснодар, Крым, Ростов, Москва и другие направления).';
export const SHIPPING = `${SHIPPING_SHORT} Отправляем в обрешётке. До оплаты согласуем с вами тариф и сроки и уточняем приём груза у перевозчика.`;
export const DELIVERY = `${PICKUP} ${SHIPPING}`;

export const AREA_SERVED = [
  { '@type': 'City', name: 'Донецк' },
  { '@type': 'AdministrativeArea', name: 'Донецкая Народная Республика' },
  { '@type': 'City', name: 'Макеевка' },
  { '@type': 'City', name: 'Мариуполь' },
  { '@type': 'AdministrativeArea', name: 'Луганская Народная Республика' },
  { '@type': 'City', name: 'Луганск' },
  { '@type': 'City', name: 'Мелитополь' },
  { '@type': 'City', name: 'Бердянск' },
  { '@type': 'AdministrativeArea', name: 'Запорожская область' },
  { '@type': 'AdministrativeArea', name: 'Херсонская область' },
  { '@type': 'AdministrativeArea', name: 'Ростовская область' },
  { '@type': 'AdministrativeArea', name: 'Краснодарский край' },
  { '@type': 'AdministrativeArea', name: 'Ставропольский край' },
  { '@type': 'Country', name: 'Россия' },
];

const REGIONS = [
  'Донецк',
  'ДНР — Макеевка, Мариуполь и другие города',
  'ЛНР — Луганск и другие города',
  'Запорожская область — Мелитополь, Бердянск и другие города',
  'Херсонская область',
  'Юг России — Ростовская область, Краснодарский и Ставропольский края, Крым и другие регионы',
  'Москва, Санкт-Петербург и другие регионы России',
];

export const regionList = () => `<ul class="list">${REGIONS.map((region) => `<li>${region}</li>`).join('\n')}</ul>`;

export const SCENARIO_ROWS = [
  ['Квартира', `Холодильник, роутер, свет, зарядка телефонов; при 125 Вт — около ${hrs(125)} по расчёту`, 'Обогреватель, бойлер, варочная панель; при долгих отключениях нужен запас или подзарядка', '/rezervnoe-pitanie-kvartiry/'],
  ['Дом', `Котёл, холодильник, роутер и свет; при 225 Вт — около ${hrs(225)} по расчёту`, 'Скважинный насос, септик, три фазы — система в щите после замера пусковых токов', '/rezervnoe-pitanie-doma/'],
  ['Дача', 'Холодильник, свет, связь, газовая автоматика; станцию можно перевезти', 'Электрическое отопление, насос без проверки пуска; зимой батарею не заряжают при минусе', '/rezervnoe-pitanie-dachi/'],
  ['Котёл', 'Газовая автоматика с насосом около 100 Вт; нужны заземление, фазировка и проверка требований производителя', 'Электрокотёл и электрический обогрев; мощные насосные группы', '/rezervnoe-pitanie-kotla/'],
  ['Насосы', 'Циркуляционный или бытовой насос малой мощности после проверки пуска', 'Скважинный, дренажный или канализационный насос с большим пусковым током: нужно измерение и система в щите', '/rezervnoe-pitanie-nasosov/'],
  ['Холодильник', '60 Вт в среднем — около 72 ч; пуск компрессора проверяют на станции', 'Морозильные лари и витрины с частым пуском — замер и запас инвертора', '/vremya-raboty-ot-stancii/'],
  ['Связь', 'Роутер, терминал оптики, телефон и зарядка: 15–30 Вт; часы считают по формуле', 'Серверная стойка, мощные передатчики и оборудование с большим потреблением', '/rezervnoe-pitanie-ofisa/#svyaz'],
  ['Офисы', 'Рабочие места, сервер, коммутатор, камеры; 8 кВт·ч хватает на несколько часов', 'Серверная с кондиционированием и много стоек — стационарная система', '/rezervnoe-pitanie-ofisa/'],
  ['Торговля', 'Касса, терминал, связь, свет; витрины — после замера пускового тока', 'Много витрин и морозильных ларей, одновременный пуск компрессоров — система в щите', '/rezervnoe-pitanie-dlya-biznesa/'],
  ['Общепит', 'Касса, холодильники, свет, Wi-Fi, камеры; мощность кухонной техники уточняют по шильдику', 'Электрические плиты, духовки, проточные нагреватели и мощная вытяжка', '/rezervnoe-pitanie-kafe/'],
  ['Другие предприятия', 'Склад, салон, клиника, производственный участок — после расчёта нагрузок', 'Станки, компрессоры, трёхфазное оборудование — стационарная система по проекту', '/rezervnoe-pitanie-dlya-biznesa/#drugie'],
  ['Монтажники', 'Подбор U-Powers и стационарных систем, спецификации, условия сотрудничества', 'Проектные и монтажные работы согласуют отдельно; партнёрские условия обсуждают индивидуально', '/montazhnikam/'],
  ['Солнечные решения', 'У U-Powers есть вход MPPT до 4 кВт; панели подбирают по допустимому напряжению и току', 'Обычный сетевой инвертор отключается вместе с сетью; для резерва подбирают подходящую гибридную схему', '/solnechnye-elektrostancii-pod-klyuch/'],
  ['Более мощные решения', 'U-Powers: батарея 8 кВт·ч, максимум инвертора по каталогу 3 кВт; длительная мощность не указана', 'Стационарный инвертор нужной мощности и батареи 5–30 кВт·ч и выше; одна или три фазы. Состав и цена по смете', '/sistemy-rezervnogo-pitaniya/'],
];

export const scenarioMatrix = () => `<table class="tbl stack">
<caption>Выбор по отдельным нагрузкам. Часы — расчётная оценка по формуле 8000 × 0,9 × 0,9 ÷ (нагрузка + 30 Вт), без подзарядки. Совместимость и пуск проверяют отдельно.</caption>
<thead><tr><th>Задача</th><th>U-Powers и отдельные нагрузки</th><th>Что проверить или подобрать отдельно</th><th>Подробнее</th></tr></thead>
<tbody>${SCENARIO_ROWS.map(([s, a, b, u]) => `<tr><th>${s}</th><td data-l="U-Powers 8 кВт·ч">${a}</td><td data-l="Другое решение">${b}</td><td data-l="Подробнее"><a href="${u}">${PAGES[u.split('#')[0].split('?')[0]] ? PAGES[u.split('#')[0].split('?')[0]][0] : 'Открыть'}</a></td></tr>`).join('\n')}</tbody>
</table>`;

const mark = '<svg viewBox="0 0 34 38" aria-hidden="true"><path d="M14.6 1.2a4.8 4.8 0 0 1 4.8 0l11.7 6.7a4.8 4.8 0 0 1 2.4 4.2v13.8a4.8 4.8 0 0 1-2.4 4.2l-11.7 6.7a4.8 4.8 0 0 1-4.8 0L2.9 30.100a4.800 4.800 0 0 1-2.400-4.200V12.100a4.800 4.800 0 0 1 2.400-4.200z" fill="#17605c"/><path d="M8.500 11.500h11.300a5.200 5.200 0 0 1 0 10.400h-3.600l9 9.600M10.700 16.500v13" fill="none" stroke="#fff" stroke-width="4.200"/></svg>'.replace(/(\.\d)00/g, '$1');
export const MARK = mark;

export const hash = (f) => crypto.createHash('sha1').update(read(path.join(ROOT, f))).digest('hex').slice(0, 8);

/** Неразрывные пробелы между числом и единицей и после коротких предлогов. Скрипты, стили и атрибуты не трогает. */
export function nbsp(html) {
  return html.split(/(<script[\s\S]*?<\/script>|<[^>]+>)/).map((t, i) => (i % 2 ? t : t
    .replace(/\+7 949 538-23-46/g, '+7\u00a0949\u00a0538\u201123\u201146')
    .replace(/(\d) (?=(кВт|Вт|ч(?![а-яё])|₽|кг|мм|мс|В(?![а-яё])|А(?![а-яё])|мин|лет|стан|дек|\d{3}(?!\d)))/g, '$1\u00a0')
    .replace(/(^|[\s(«])(в|во|на|к|с|со|и|а|о|об|от|до|по|за|из|у|не|для|без|при|под) (?=\S)/giu, '$1$2\u00a0')
    .replace(/ —/g, '\u00a0—')
    .replace(/U-Powers/g, '<span class="nw">U-Powers</span>'))).join('');
}

export const ORG = {
  '@type': 'Organization', '@id': F.site + '/#organization', name: F.brand, alternateName: 'Robostok', url: F.site + '/',
  description: 'Продажа зарядных станций Blue Carbon U-Powers и подбор систем резервного электропитания. Показ в Донецке, отправка транспортной компанией по России по согласованию.',
  logo: F.site + '/assets/img/logo-512.png', telephone: F.tel, legalName: F.entity, taxID: F.inn,
  areaServed: AREA_SERVED,
  knowsAbout: ['зарядные станции', 'резервное электропитание', 'аккумуляторы LiFePO4', 'инверторы', 'солнечные электростанции', 'газовые котлы', 'скважинные насосы'],
  contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: F.tel, availableLanguage: 'ru' },
};
export const article = (p) => ({ '@type': 'Article', '@id': F.site + p.path + '#article', headline: p.h1, description: p.desc, inLanguage: 'ru', datePublished: p.published || F.updated, dateModified: F.updated, image: F.site + '/assets/img/u-powers-kuhnya.jpg', author: { '@id': F.site + '/#organization' }, publisher: { '@id': F.site + '/#organization' }, mainEntityOfPage: F.site + p.path, spatialCoverage: AREA_SERVED });
export const plain = (s) => String(s).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&laquo;/g, '«').replace(/&raquo;/g, '»').replace(/&mdash;/g, '—').replace(/&minus;/g, '−').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
/** FAQPage для поисковых и ИИ-систем: те же вопросы и ответы, что видны на странице. */
export const faqLd = (path, items) => ({ '@type': 'FAQPage', '@id': F.site + path + '#faq', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) });
export const serviceLd = (p, type) => ({ '@type': 'Service', '@id': F.site + p.path + '#service', name: p.h1, serviceType: type, description: p.desc, url: F.site + p.path, provider: { '@id': F.site + '/#organization' }, areaServed: AREA_SERVED });

export const crumbs = (p) => `<nav class="crumbs" aria-label="Путь"><a href="/">Главная</a> / <span aria-current="page">${PAGES[p.path][0]}</span></nav>`;
export const pageHead = (p, lead, act = '') => `<div class="page-head"><div class="wrap">${crumbs(p)}<h1>${p.h1}</h1><p class="answer">${lead}</p>${act}</div></div>`;
export const actions = (place) => `<div class="act" data-hero-call>${call(place)}${tg(place)}</div>`;
export const end = (h, t, place = 'end') => `<section class="end"><div class="wrap"><h2>${h}</h2><p>${t}</p><div class="act">${call(place)}${tg(place)}</div></div></section>`;

export function layout(p) {
  const url = F.site + p.path, li = (name) => Object.entries(PAGES).map(([u, v], i) => name(v, i) && `<li><a href="${u}"${u === p.path ? ' aria-current="page"' : ''}>${name(v, i)}</a></li>`).filter(Boolean).join('');
  const links = li((v) => v[0]), short = li((v, i) => NAV[i]);
  const graph = [ORG, { '@type': 'WebSite', '@id': F.site + '/#website', url: F.site + '/', name: F.brand, inLanguage: 'ru', publisher: { '@id': ORG['@id'] } }, ...(p.ld || [])];
  if (PAGES[p.path]) graph.push({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Главная', item: F.site + '/' }, { '@type': 'ListItem', position: 2, name: PAGES[p.path][0], item: url }] });
  return `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title}</title>
<meta name="description" content="${p.desc}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">`}
<meta name="theme-color" content="#17605c">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
${FONTS}
<link rel="stylesheet" href="/assets/site.css?v=${hash('assets/site.css')}">
${p.noindex ? '' : `<meta property="og:type" content="${p.og || 'website'}">
<meta property="og:locale" content="ru_RU">
<meta property="og:site_name" content="${F.brand}">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${p.title.replace(/ \| Робосток$/, '')}">
<meta property="og:description" content="${p.desc}">
<meta property="og:image" content="${OG_IMAGE}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">
${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 1)}
</script>
`}${metrika()}</head>
<body>
<a class="skip" href="#main">К содержанию</a>
<header class="top"><div class="wrap">
<a class="logo" href="/"${p.path === '/' ? ' aria-current="page"' : ''}>${mark}Робосток</a>
<nav aria-label="Разделы"><ul class="links">${short}</ul></nav>
${call('header', `<span class="long">${F.phone}</span><span class="short">Позвонить</span>`, 'top-call', ` aria-label="Позвонить ${F.phone}"`)}
<details class="menu"><summary>Меню</summary><ul>${links}</ul></details>
</div></header>
<main id="main">
${nbsp(p.body.includes('id="calculator"') ? p.body.replaceAll('href="/#calculator"', 'href="#calculator"') : p.body)}
</main>
<footer><div class="wrap"><div class="cols">
<div><a class="logo" href="/">${mark}Робосток</a><p>${nbsp('Зарядные станции и резервное электропитание. Донецк, отправка по России обсуждается по городу.')}</p>
<p class="legal">${nbsp(seller)}</p><p class="legal">${nbsp(`Страница обновлена ${dateRu(p.updated || F.updated)} года.`)}</p></div>
<div><ul>${links}</ul></div>
<div><ul><li>${call('footer', F.phone, '')}</li><li>${tg('footer')}</li><li><a href="/presentation.html">Презентация решений</a></li><li><a href="/privacy/"${p.path === '/privacy/' ? ' aria-current="page"' : ''}>Конфиденциальность и cookie</a></li></ul></div>
</div>${YM ? '<p class="cookie-note">Сайт использует <a href="/privacy/#cookies">cookie Яндекс Метрики</a>.</p>' : ''}</div></footer>
<aside class="dock" aria-label="Цена и связь"><b>${price}</b>${call('dock', 'Позвонить')}${tg('dock', 'btn btn-secondary', 'Telegram<span class="vh"> — написать</span>')}</aside>
${['assets/site.js', ...(p.scripts || [])].map((f) => `<script src="/${f}?v=${hash(f)}" defer></script>`).join('\n')}
</body>
</html>
`.replace(/ class=""/g, '');
}
