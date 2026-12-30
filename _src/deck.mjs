import { F, RS, price, stock, dateShort, call, tg, img, nbsp, MARK, FONTS, metrika, hrs, PRODUCT, DELIVERY, OG_IMAGE } from './lib.mjs';
const KITS = [['U-Powers, 8 кВт·ч', 8000], ['FOSSiBOT F1200, 1,02 кВт·ч', 1024], ['FOSSiBOT F2400, 2,05 кВт·ч', 2048], ['PECRON E3800LFP, 3,84 кВт·ч', 3840], ['PECRON F5000, 5 кВт·ч', 5000], ['Система 5,12 кВт·ч', 5120], ['Система 15,36 кВт·ч', 15360]];
const ITEMS = [['Холодильник или витрина', 180, 1], ['Касса, компьютер, терминал', 120, 1], ['Котёл с насосом', 150, 1], ['Роутер и камеры', 50, 1], ['Свет, 20 светодиодных ламп', 200, 0], ['Сервер', 350, 0]];
const sys = (wh, w) => RS.dur(RS.hours(w, wh));
const photo = (n, alt, cap) => `<figure class="d-photo">${img(n, alt, '(max-width:860px) 100vw, 45vw')}<figcaption>${cap}</figcaption></figure>`;
const split = (text, fig) => `<div class="d-split"><div>${text}</div>${fig}</div>`;
const slides = [
  split(`<h2 class="slide-title d-title">Резервное питание при отключениях света</h2><p class="d-lead">Зарядные станции и стационарные системы резервного питания. Робосток, Донецк.</p>`, photo('u-powers-kuhnya', 'Станция Blue Carbon U-Powers', 'Blue Carbon U-Powers 8 кВт·ч, реальная станция')),
  `<h2 class="slide-title">Что останавливается без света</h2><div class="three"><div><h3>Дома</h3><p>Котёл и насос отопления, холодильник, интернет, освещение, ворота и охрана.</p></div><div><h3>В магазине и аптеке</h3><p>Кассы и терминалы, витрины, морозильные лари, холодильники с препаратами.</p></div><div><h3>В офисе</h3><p>Серверы, связь, видеонаблюдение и рабочие места.</p></div></div>`,
  `<h2 class="slide-title">Батарея или генератор</h2><table class="tbl stack"><thead><tr><th>Что важно</th><th>Батарея с инвертором</th><th>Бензиновый генератор</th></tr></thead><tbody><tr><th>Где стоит</th><td data-l="Батарея">В помещении, сухо и выше 0 °C</td><td data-l="Генератор">Только на улице: угарный газ смертельно опасен</td></tr><tr><th>Запуск</th><td data-l="Батарея">Сам, за миллисекунды</td><td data-l="Генератор">Вручную или через автоматику, с паузой</td></tr><tr><th>Долгие отключения</th><td data-l="Батарея">Ограничены ёмкостью</td><td data-l="Генератор">Пока есть топливо</td></tr><tr><th>Обслуживание</th><td data-l="Батарея">Минимальное</td><td data-l="Генератор">Масло, свечи, фильтры</td></tr></tbody></table><p class="d-note">Для долгих аварий их соединяют: генератор на улице подзаряжает батарею несколько часов в день.</p>`,
  split(`<h2 class="slide-title">Станция U-Powers 8 кВт·ч</h2><p class="price"><b>${price}</b><span>всего ${stock} на ${dateShort(F.stockDate)}, остаток общий</span></p><ul class="list"><li>Батарея LiFePO4, две розетки 220 В</li><li>Холодильник, роутер и свет, 125 Вт в среднем: по расчёту около ${hrs(125)}</li><li>Максимум инвертора по каталогу 3 кВт, длительная мощность не указана</li><li>68,6 кг, колёса и ручки</li><li>Показ и самовывоз в Донецке по договорённости; доставку, подъём и подключение согласуем отдельно</li></ul><p><a href="${PRODUCT}">Фото и характеристики</a></p>`, photo('u-powers-speredi', 'U-Powers, вид спереди', 'На экране 0 В на входе и 230 В на выходе')),
  split(`<h2 class="slide-title">Система в электрощите</h2><p class="d-lead">Инвертор и батареи питают выбранные линии дома или магазина.</p><ul class="list"><li>Подходит для насосов, септика и трёх фаз</li><li>Мощность берут с запасом на пуск моторов</li><li>Можно добавить солнечные панели</li><li>Нужны обследование, проект и электрик</li></ul>`, photo('sistema-v-shchitovoy', 'Пример стационарной системы: инвертор и батарея на стене', 'Иллюстрация. Состав зависит от объекта')),
  `<h2 class="slide-title">Солнечные панели: лето и зима</h2><div class="three"><div><h3>Июль, 23,7 кВт·ч в сутки</h3><p>Хватает на обычное потребление дома, излишек заряжает батарею.</p></div><div><h3>Март, 14,9 кВт·ч в сутки</h3><p>Часть энергии приходится брать из сети.</p></div><div><h3>Декабрь, 4,7 кВт·ч в сутки</h3><p>Без сети или генератора не обойтись.</p></div></div><p class="d-note">Панели 5 кВт, Донецк, юг, наклон 35°. Данные PVGIS 5.3. <a href="/solnechnye-elektrostancii-pod-klyuch/">Все месяцы</a></p>`,
  `<h2 class="slide-title">Сколько часов держит заряд</h2><table class="tbl stack"><thead><tr><th>Оборудование</th><th class="n">Нагрузка</th><th class="n">5,12 кВт·ч</th><th class="n">8 кВт·ч</th><th class="n">15,36 кВт·ч</th></tr></thead><tbody>${[['Касса, компьютер, роутер', 170], ['Витрина', 180], ['Холодильник, котёл, роутер, свет', 225], ['Сервер и камеры', 400]].map(([n, w]) => `<tr><th>${n}</th><td class="n" data-l="Нагрузка">${w} Вт</td><td class="n" data-l="5,12 кВт·ч">${sys(5120, w)}</td><td class="n" data-l="8 кВт·ч">${sys(8000, w)}</td><td class="n" data-l="15,36 кВт·ч">${sys(15360, w)}</td></tr>`).join('')}</tbody></table><p class="d-note">Расчёт: ёмкость × 0,9 × 0,9 ÷ (нагрузка + 30 Вт). Это допущения, а не замер.</p>`,
  `<h2 class="slide-title">Посчитаем ваш объект</h2><div class="d-split"><div class="d-items">${ITEMS.map(([n, w, on]) => `<button type="button" class="calc-checkbox-item${on ? ' checked' : ''}" data-watts="${w}" aria-pressed="${!!on}"><span>${n}</span><em>${w} Вт</em></button>`).join('')}</div><div class="lcd"><p class="sum"><span>Средняя нагрузка</span><b id="calcTotalWatts">500 Вт</b></p><dl aria-live="polite">${KITS.map(([n, wh]) => `<div><dt>${n}</dt><dd data-wh="${wh}">${sys(wh, 500)}</dd></div>`).join('')}</dl><p>Только запас энергии. Допустимую мощность проверяют отдельно.</p></div></div>`,
  `<h2 class="slide-title">Как проходит установка системы</h2><ol class="steps"><li><h3>Обследование</h3><p>Щит, заземление, пусковые токи.</p></li><li><h3>Договор</h3><p>Схема, смета, гарантия и порядок оплаты.</p></li><li><h3>Монтаж</h3><p>Инвертор, батареи, защита, обходной переключатель.</p></li><li><h3>Проверка</h3><p>Отключаем ввод и смотрим работу под вашей нагрузкой.</p></li></ol><p class="d-note">Зарядной станции монтаж не нужен: приборы включают в её розетки.</p>`,
  split(`<h2 class="slide-title">Для каких объектов</h2><ul class="list"><li><strong>Квартира и дом:</strong> связь, свет, холодильник, котёл</li><li><strong>Дача:</strong> холодильник, свет, связь, газовая автоматика</li><li><strong>Магазин, аптека, кафе:</strong> касса, холод, свет; витрины — после замера пуска</li><li><strong>Офис:</strong> серверы, связь, камеры и рабочие места</li><li><strong>Насосы:</strong> скважинный и циркуляционный — после проверки пускового тока</li><li><strong>Монтажники, солнечные и более мощные решения:</strong> системы 5–30 кВт·ч</li></ul>`, photo('magazin', 'Магазин с освещением и витринами', 'Иллюстрация')),
  `<h2 class="slide-title">География и получение</h2><table class="tbl stack"><thead><tr><th>Регион</th><th>Показ и самовывоз</th><th>Отправка</th></tr></thead><tbody>${[['Донецк', 'По договорённости'], ['ДНР: Макеевка, Мариуполь и другие города', 'В Донецке'], ['ЛНР: Луганск и другие города', 'В Донецке'], ['Запорожская область: Мелитополь, Бердянск', 'В Донецке'], ['Херсонская область', 'В Донецке'], ['Юг России и другие регионы РФ', 'В Донецке']].map(([r, s]) => `<tr><th>${r}</th><td data-l="Показ">${s}</td><td data-l="Отправка">ТК по России по согласованию</td></tr>`).join('')}</tbody></table><p class="d-note">${DELIVERY} Складов, офисов и показов в других городах нет. Тариф и срок уточняются до оплаты.</p>`,
  split(`<h2 class="slide-title">Назовите приборы, посчитаем часы</h2><p class="d-lead">${DELIVERY}</p><div class="act">${call('deck')}${tg('deck')}</div><p class="d-note">${F.entity}, ИНН ${F.inn}</p>`, photo('u-powers-v-kvartire', 'U-Powers в квартире', 'Показ станции в Донецке по договорённости')),
];
export function deck(hash) {
  return `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Презентация: зарядные станции и резервное питание | Робосток</title>
<meta name="description" content="Презентация Робостока: U-Powers 8 кВт·ч — ${price}, системы в электрощите, солнечные панели и расчёт времени работы. Показ в Донецке, отправка ТК по РФ по согласованию.">
<link rel="canonical" href="${F.site}/presentation.html">
<meta property="og:type" content="website">
<meta property="og:locale" content="ru_RU">
<meta property="og:url" content="${F.site}/presentation.html">
<meta property="og:title" content="Робосток: U-Powers 8 кВт·ч — ${price} и резервное питание">
<meta property="og:description" content="Показ в Донецке по договорённости. Отправка транспортной компанией по России по согласованию; тариф и сроки уточняются.">
<meta property="og:image" content="${OG_IMAGE}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
${FONTS}
<link rel="stylesheet" href="/assets/site.css?v=${hash('assets/site.css')}">
<link rel="stylesheet" href="/presentation.css?v=${hash('presentation.css')}">
<script>document.documentElement.className='js'</script>
</head>
<body class="deck">
<div class="d-progress"><div id="progressBar"></div></div>
<header class="d-top"><a class="logo" href="/">${MARK}Робосток</a><h1>Презентация</h1><button id="btnJump" type="button" title="Список слайдов (G)">Слайды</button><button id="btnFullscreen" type="button" title="На весь экран (F)">Весь экран</button></header>
<main class="slides-canvas" tabindex="0" aria-label="Слайд презентации">
${nbsp(slides.map((s, i) => `<section class="slide${i ? '' : ' active'}" data-slide="${i + 1}">${s}</section>`).join('\n'))}
</main>
<footer class="d-nav"><button id="btnPrev" type="button" aria-label="Предыдущий слайд">Назад</button><span id="slideCounter" aria-live="polite">01 / ${slides.length}</span><button id="btnNext" type="button" aria-label="Следующий слайд">Дальше</button></footer>
<div class="d-modal" id="modalGrid" role="dialog" aria-modal="true" aria-label="Список слайдов"><div class="d-modal-top"><h2>Слайды</h2><button id="btnCloseModal" type="button">Закрыть</button></div><div id="jumpGridContainer"></div></div>
<script src="/presentation.js?v=${hash('presentation.js')}"></script>
${metrika()}</body>
</html>
`;
}
