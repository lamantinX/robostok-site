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
export const PRODUCT = '/zaryadnaya-stanciya-8-kvt/';
/** Публичная публикация продавца о станции; это источник, а не контакт для заявки. */
export const PRODUCT_POST = 'https://t.me/robostok/13';

/** Часы работы U-Powers при средней нагрузке w, как в калькуляторе. */
export const hrs = (w) => RS.dur(RS.hours(w, 8000));

export const call = (place, text = `Позвонить ${F.phone}`, cls = 'btn', extra = '') =>
  `<a class="${cls}" href="tel:${F.tel}" data-place="${place}"${extra}>${text}</a>`;
/** Вторая ссылка рядом со звонком. Telegram показываем, только если владелец подтвердил контакт и вписал его в facts.json; иначе ведём в калькулятор. */
export const tg = (place) => F.telegram
  ? `<a href="https://t.me/${F.telegram}" rel="noopener" data-goal="telegram" data-place="${place}">Написать в Telegram</a>`
  : '<a href="/#calculator">Рассчитать время работы</a>';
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
<label>Свет отключили в<input data-start type="time" value="19:00"></label>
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
  '/rezervnoe-pitanie-dlya-biznesa/': ['Для бизнеса', 'Кассы, витрины, аптечный холод и серверы.'],
  '/solnechnye-elektrostancii-pod-klyuch/': ['Солнечные станции', 'Сколько вырабатывают панели в Донецке зимой и летом.'],
  '/podbor/': ['Подбор за 5 вопросов', 'Личный расчёт часов для ваших приборов без ввода телефона.'],
};
/* Короткие названия для шапки; страницы без него остаются в меню и подвале. */
const NAV = ['Станция 8 кВт·ч', 'Как выбрать', 'Время работы', 'Квартира', 'Дом', 'Бизнес', 'Солнце'];
export const next = (paths) => `<ul class="next">${paths.map((p) => `<li><a href="${p}">${PAGES[p][0]}</a><p>${PAGES[p][1]}</p></li>`).join('')}</ul>`;

export const DELIVERY = 'Станции стоят в Донецке. Отправку транспортной компанией по России обсуждаем по вашему городу: до оплаты выясняем, примет ли перевозчик груз, сколько это стоит и сколько займёт.';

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
  logo: F.site + '/assets/img/logo-512.png', telephone: F.tel, legalName: F.entity, taxID: F.inn,
  address: { '@type': 'PostalAddress', addressLocality: 'Донецк', addressCountry: 'RU' },
  contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: F.tel, availableLanguage: 'ru' },
  ...(F.telegram ? { sameAs: ['https://t.me/' + F.telegram] } : {}),
};
export const article = (p) => ({ '@type': 'Article', '@id': F.site + p.path + '#article', headline: p.h1, description: p.desc, inLanguage: 'ru', datePublished: p.published || F.updated, dateModified: F.updated, image: F.site + '/assets/img/u-powers-kuhnya.jpg', author: { '@id': F.site + '/#organization' }, publisher: { '@id': F.site + '/#organization' }, mainEntityOfPage: F.site + p.path });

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
<meta property="og:image" content="${F.site}/assets/img/og-u-powers.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">
${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 1)}
</script>
`}</head>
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
<p class="legal">${nbsp(`${F.entity}, ИНН ${F.inn}. Страница обновлена ${dateRu(p.updated || F.updated)} года.`)}</p></div>
<div><ul>${links}</ul></div>
<div><ul><li>${call('footer', F.phone, '')}</li><li>${tg('footer')}</li><li><a href="/presentation.html">Презентация решений</a></li><li><a href="/privacy/"${p.path === '/privacy/' ? ' aria-current="page"' : ''}>Конфиденциальность и cookie</a></li></ul></div>
</div></div></footer>
<aside class="dock" aria-label="Цена и звонок"><b>${price}</b>${call('dock', 'Позвонить')}</aside>
${['assets/site.js', ...(p.scripts || [])].map((f) => `<script src="/${f}?v=${hash(f)}" defer></script>`).join('\n')}
${metrika()}</body>
</html>
`.replace(/ class=""/g, '');
}
