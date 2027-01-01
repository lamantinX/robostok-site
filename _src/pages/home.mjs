import { F, RS, price, call, tg, img, calcWithOthers, faq, faqLd, next, end, hrs, DELIVERY, STOCK_NOTE, STOCK_SHORT, PRODUCT, AREA_SERVED, regionList, scenarioMatrix, PICKUP, SHIPPING_SHORT, leadLink, leadForm, lineup, seller } from '../lib.mjs';
const updated = F.updated;

const faqs = [
  ['Сколько стоит станция и что входит в цену?', `${price} за станцию Blue Carbon U-Powers 8 кВт·ч. Доставку, подъём и подключение согласуем отдельно до покупки.`],
  ['Есть ли станция в наличии?', `${STOCK_NOTE}`],
  ['Отправляете ли в другие города?', `${DELIVERY} Отправка обсуждается для Донецка, ДНР (Макеевка, Мариуполь), ЛНР (Луганск), Запорожской области (Мелитополь, Бердянск), Херсонской области, юга России и других регионов РФ. <a href="/kupit-zaryadnuyu-stanciyu/">Подробные условия</a>.`],
  ['Можно ли держать станцию в квартире?', 'Да, у батарейной станции нет выхлопа и топлива. Поставьте её на ровный пол в сухом месте при плюсовой температуре, не закрывайте вентиляционные решётки. Подробнее на странице <a href="/rezervnoe-pitanie-kvartiry/">о резервном питании квартиры</a>.'],
  ['Потянет ли станция газовый котёл?', 'По мощности обычно да: котлу с насосом нужно около 100 Вт. Отдельно проверяют заземление и фазировку, к ним чувствительна автоматика. Пришлите модель котла, а подключение доверьте специалисту по этому котлу и электрику. <a href="/rezervnoe-pitanie-kotla/">Подробнее о котлах</a>.'],
  ['Подойдёт ли станция для дачи, кафе или офиса?', 'Да, если нагрузка небольшая и приборы включаются в розетки: холодильник, свет, связь, касса, компьютер. Для витрин с компрессорами, насосов и трёхфазной техники сначала считают пусковые токи. Смотрите <a href="/rezervnoe-pitanie-dachi/">дачу</a>, <a href="/rezervnoe-pitanie-kafe/">кафе</a>, <a href="/rezervnoe-pitanie-ofisa/">офис</a> и <a href="/sistemy-rezervnogo-pitaniya/">системы большей мощности</a>.'],
  ['Как договориться об оплате?', 'Условия оплаты, гарантию и возврат обсуждаем до покупки и фиксируем в документах.'],
];

const body = `
<div class="hero sales-hero"><div class="hero-in">
<div class="hero-text">
<h1>Резервное питание при отключениях: станция на <span class="nw">8 кВт·ч</span></h1>
<p class="lead">Blue Carbon U-Powers питает приборы, включённые в её розетки: холодильник, роутер, свет. При средней нагрузке 125 Вт заряда хватает по расчёту примерно на ${hrs(125)}.</p>
<p class="price"><b>${price}</b><span>${STOCK_SHORT}</span></p>
<div class="act sales-actions" data-hero-call>${call('hero')}${tg('hero', 'btn btn-secondary')}</div>
<div class="act sales-links"><a href="#calculator">Рассчитать время работы</a><a href="/podbor/">Подобрать за 5 вопросов</a>${leadLink()}</div>
<p class="fine sales-delivery">${PICKUP} ${SHIPPING_SHORT}</p>
</div>
<figure class="hero-photo">${img('u-powers-kuhnya', 'Станция Blue Carbon U-Powers 8 кВт·ч на кухне, экран включён', '(max-width:860px) 100vw, 50vw', true)}<figcaption>Реальная станция. На экране: вход 0 В, выход 230 В, питание идёт от батареи.</figcaption></figure>
</div></div>

${calcWithOthers('home')}

<section class="sec"><div class="wrap">
<div class="head"><h2>На что хватает полного заряда</h2><p>Расчёт для средней нагрузки, без подзарядки. Точные часы зависят от ваших приборов.</p></div>
<table class="tbl">
<thead><tr><th>Что включено</th><th class="n">Нагрузка</th><th class="n">Время</th></tr></thead>
<tbody>
${[['Роутер и свет', 65], ['Холодильник, роутер и свет', 125], ['То же и газовый котёл с насосом', 225], ['То же, телевизор и ноутбук', 385], ['Обогреватель 1500 Вт', 1500]].map(([n, w]) => `<tr><th>${n}</th><td class="n" data-l="Нагрузка">${RS.num(w)} Вт</td><td class="n" data-l="Время">${hrs(w)}</td></tr>`).join('\n')}
</tbody></table>
<p class="fine" style="margin-top:18px">Последняя строка показывает только расход энергии: обогреватель съедает заряд за вечер. Может ли станция долго держать такую мощность, каталог не указывает. <a href="/vremya-raboty-ot-stancii/">Как посчитать время для своей техники</a></p>
</div></section>

<section class="sec tint"><div class="wrap">
<div class="head"><h2>Рассмотрите её до звонка</h2><p>Снимки той модели, которую мы продаём: кадры из видео, без дорисовки. На показе включим станцию при вас.</p></div>
<div class="shots">
<figure><div class="ph">${img('u-powers-szadi', 'Задняя панель U-Powers: две розетки AC OUT, выключатель, вход PV IN', '(max-width:700px) 100vw, 55vw')}</div><figcaption>Сзади две розетки 220 В, выключатель и вход для солнечных панелей (PV IN).</figcaption></figure>
<figure><div class="ph">${img('u-powers-v-kvartire', 'Станция U-Powers в квартире рядом с включённой мини-печью', '(max-width:700px) 100vw, 40vw')}</div><figcaption>В квартире, рядом с включённой мини-печью. По каталогу корпус 48 × 35 × 54 см.</figcaption></figure>
<figure><div class="ph">${img('u-powers-ruchka', 'Складная металлическая ручка и колёса станции', '(max-width:700px) 100vw, 40vw')}</div><figcaption>Ручки по бокам, снизу колёса. Станция весит 68,6 кг, по лестнице её несут вдвоём или с грузчиками.</figcaption></figure>
</div>
<p style="margin-top:28px"><a href="${PRODUCT}">Характеристики и условия покупки U-Powers</a></p>
</div></section>

<section class="sec"><div class="wrap">
<div class="head"><h2>Три числа, по которым выбирают станцию</h2></div>
<div class="three">
<div><h3>Ёмкость, кВт·ч</h3><p>Сколько энергии внутри. От неё зависят часы работы. У U-Powers 8 кВт·ч.</p></div>
<div><h3>Мощность, кВт</h3><p>Сколько приборов можно включить сразу. У инвертора U-Powers по каталогу максимум 3 кВт. Это предел, а не режим для долгой работы.</p></div>
<div><h3>Пусковой ток</h3><p>Холодильник и насос в момент старта берут в несколько раз больше обычного. Этот рывок станция тоже должна выдержать, его проверяют на конкретной технике.</p></div>
</div>
<p style="margin-top:30px"><a href="/kak-vybrat-zaryadnuyu-stanciyu/">Как выбрать зарядную станцию: пример расчёта</a></p>
</div></section>

<section class="sec tint" id="comparison"><div class="wrap">
<div class="head"><h2>Станция, генератор или система в щите</h2><p>У каждого варианта своя задача. Для недель без света одной батареи мало.</p></div>
<table class="tbl stack">
<thead><tr><th>Вариант</th><th>Когда подходит</th><th>Что учесть</th></tr></thead>
<tbody>
<tr><th>Зарядная станция</th><td data-l="Подходит">Отключения на часы, квартира, съёмное жильё, дача, дом с розеточными приборами</td><td data-l="Учесть">Заряд конечен. Между отключениями станцию нужно успеть зарядить</td></tr>
<tr><th>Бензиновый генератор</th><td data-l="Подходит">Долгие отключения и большая нагрузка, когда есть место на улице</td><td data-l="Учесть">Угарный газ смертельно опасен: в доме, гараже и на балконе генератор запускать нельзя. Нужны топливо и обслуживание</td></tr>
<tr><th>Система в электрощите</th><td data-l="Подходит">Дом с котлом, насосом и септиком, магазин, аптека, кафе, офис</td><td data-l="Учесть">Нужны обследование, проект и монтаж электриком</td></tr>
</tbody></table>
</div></section>

<section class="sec cut" id="geo"><div class="wrap">
<div class="head"><h2>Покупка и получение станции</h2><p>${DELIVERY}</p><p>${seller}</p></div>
<div class="two">
<div><h3>Направления для согласования</h3>${regionList()}</div>
<div class="prose">
<h3>Что сообщить при звонке</h3>
<p>Назовите город и удобный терминал, если уже выбрали его. Для подбора добавьте список приборов и желаемое время работы.</p>
<p><a href="/kupit-zaryadnuyu-stanciyu/">Условия покупки и порядок отправки</a></p>
</div>
</div>
${lineup()}
</div></section>
${leadForm('home')}

<section class="sec" id="scenarios"><div class="wrap">
<div class="head"><h2>Для квартиры, дома, дачи и бизнеса</h2><p>Одна станция закрывает несколько задач, но не все. Найдите свой сегмент в матрице сценариев.</p></div>
${scenarioMatrix()}
<div style="margin-top:28px">${next(['/rezervnoe-pitanie-kvartiry/', '/rezervnoe-pitanie-doma/', '/rezervnoe-pitanie-dachi/', '/rezervnoe-pitanie-dlya-biznesa/', '/sistemy-rezervnogo-pitaniya/', '/montazhnikam/'])}</div>
</div></section>

<section class="sec tint" id="protocol"><div class="wrap">
<div class="head"><h2>Как купить станцию</h2></div>
<ol class="steps">
<li><h3>Позвоните</h3><p>${call('steps', F.phone, 'nw')}. Назовите город и приборы, которые должны работать. Уточним остаток и подойдёт ли вам U-Powers.</p></li>
<li><h3>Посмотрите</h3><p>В Донецке договоримся о показе: проверите экран, розетки и комплект. Запись ни к чему не обязывает.</p></li>
<li><h3>Согласуйте условия</h3><p>До оплаты обсуждаем доставку, подъём, подключение, гарантию и возврат, чтобы не было сюрпризов.</p></li>
</ol>
<p class="fine" style="margin-top:34px">${DELIVERY}</p>
</div></section>

<section class="sec cut" id="configurations"><div class="wrap">
<div class="head"><h2>Если нужно больше, чем розетка</h2><p>Для дома с насосом, магазина с витринами или кафе с холодом Робосток подбирает стационарные системы: инвертор, батареи и защита в электрощите. Состав и цену считаем после обследования.</p></div>
${next(['/rezervnoe-pitanie-doma/', '/rezervnoe-pitanie-dlya-biznesa/', '/solnechnye-elektrostancii-pod-klyuch/', '/sistemy-rezervnogo-pitaniya/'])}
</div></section>

<section class="sec tint" id="faq"><div class="wrap">
<div class="head"><h2>Что спрашивают перед покупкой</h2></div>
${faq(faqs)}
</div></section>

${end('Назовите приборы, посчитаем часы', `Звонок займёт несколько минут. Скажите, что должно работать без света и в каком вы городе. ${price} за станцию, показ в Донецке, отправка ТК по России по согласованию.`)}`;

export default {
  path: '/', h1: 'Резервное питание при отключениях: станция на 8 кВт·ч', lastmod: updated, updated,
  title: 'Робосток — зарядные станции и резервное питание: Донецк и доставка по РФ',
  desc: `Blue Carbon U-Powers 8 кВт·ч — ${price}. Показ в Донецке по договорённости, отправка ТК по России по согласованию. Наличие: ${STOCK_SHORT}.`,
  body,
  ld: [
    { '@type': 'WebPage', '@id': F.site + '/#webpage', url: F.site + '/', name: 'Робосток — зарядные станции и резервное питание', description: `Blue Carbon U-Powers 8 кВт·ч — ${price}. Показ в Донецке, отправка ТК по России по согласованию.`, inLanguage: 'ru', about: { '@id': F.site + PRODUCT + '#u-powers-8' }, spatialCoverage: AREA_SERVED },
    faqLd('/', faqs),
  ],
};
