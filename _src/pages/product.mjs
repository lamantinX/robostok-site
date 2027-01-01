import { F, price, call, tg, img, calc, faq, faqLd, next, end, hrs, DELIVERY, STOCK_NOTE, STOCK_SHORT, PRODUCT, PRODUCT_POST, ORG, AREA_SERVED, regionList, scenarioMatrix, PICKUP, SHIPPING_SHORT, leadLink, leadForm, seller } from '../lib.mjs';
const h1 = 'Blue Carbon U-Powers 8 кВт·ч';
const updated = F.updated;
const url = F.site + PRODUCT;
const desc = `Blue Carbon U-Powers 8 кВт·ч — ${price}. LiFePO4, максимум инвертора 3 кВт, 68,6 кг. Показ в Донецке по договорённости. Наличие: ${STOCK_SHORT}.`;
const spec = [
  ['Ёмкость батареи', '8 кВт·ч'], ['Максимальная мощность инвертора', '3 кВт'], ['Пиковая полная мощность', '4 кВА'], ['Тип батареи', 'LiFePO4, 25,6 В, 314 А·ч'],
  ['Форма напряжения', 'чистый синус'], ['Напряжение на выходе', '208/220/230/240 В'], ['Переключение на батарею', '10 мс'], ['Длительная мощность розеток', 'не указана'], ['Длительный ток батареи', 'меньше 100 А'],
  ['Ресурс батареи', 'больше 6000 циклов при токе до 0,5C'], ['Солнечный вход', 'MPPT, до 4 кВт'], ['Работа при температуре', 'от −10 до 50 °C'], ['Зарядка при температуре', 'от 0 до 45 °C'],
  ['Размеры (В × Ш × Г)', '480 × 347 × 536 мм'], ['Масса нетто', '68,6 кг'],
];
const faqs = [
  ['Это станция на 8 кВт или на 3 кВт?', '8 кВт·ч — ёмкость батареи, то есть запас энергии. 3 кВт — максимальная мощность инвертора по каталогу, а не ёмкость и не подтверждённая длительная мощность розеток. Для часов работы считают среднюю нагрузку, для совместимости — одновременную мощность и пуск приборов. <a href="/kak-vybrat-zaryadnuyu-stanciyu/">Разбор на примерах</a>.'],
  ['На сколько часов хватит заряда?', `<p>Только холодильник, 60 Вт в среднем: около ${hrs(60)}. Холодильник, роутер и свет, 125 Вт: около ${hrs(125)}. С газовым котлом, 225 Вт: около ${hrs(225)}.</p><p>Это расчёт с допущениями, а не замер. <a href="/vremya-raboty-ot-stancii/">Как мы считаем</a></p>`],
  ['Можно ли включить чайник, микроволновку или стиральную машину?', 'Проверьте свой прибор на показе. Каталог даёт максимум инвертора, 3 кВт, но не говорит, сколько станция держит такую нагрузку. Мощные приборы включайте по одному. По расходу энергии чайник на 2 кВт за пять минут берёт около 0,17 кВт·ч, это примерно 2% ёмкости.'],
  ['Подойдёт ли станция для котла или насоса?', 'Для котла важны заземление, фазировка и требования производителя. Для насоса главный вопрос в пусковом токе. Назовите модели до покупки, обсудим способ проверки. <a href="/rezervnoe-pitanie-kotla/">О котле</a> и <a href="/rezervnoe-pitanie-nasosov/">о насосах</a>.'],
  ['Можно ли заряжать от солнечных панелей?', 'Вход для панелей есть, по каталогу до 4 кВт. Напряжение и схему соединения панелей должен рассчитать специалист: ошибка в напряжении выводит инвертор из строя. Сколько энергии реально дают панели, <a href="/solnechnye-elektrostancii-pod-klyuch/">смотрите по месяцам</a>.'],
  ['Куда вы отправляете и сколько стоит доставка?', `${DELIVERY} <a href="/kupit-zaryadnuyu-stanciyu/#geo">Направления и порядок отправки</a>.`],
  ['Сколько станций в наличии?', STOCK_NOTE],
  ['Как записаться на показ?', `Позвоните ${F.phone}, договоримся о времени в Донецке. Подготовьте список приборов: модель и мощность с шильдика.`],
  ['Что подготовить для расчёта резервного питания?', 'Запишите модели приборов, их мощность и сколько часов обычно нет света. Для холодильника полезен расход за сутки, для насоса — пусковой ток. Проверьте совместимость техники и условия покупки на показе.'],
];
const p = { path: PRODUCT };
const body = `
<div class="hero tall sales-hero"><div class="hero-in">
<div class="hero-text">
<h1>Blue Carbon <span class="nw">U-Powers</span> <span class="nw">8 кВт·ч</span></h1>
<p class="lead">Станция резервного питания с батареей LiFePO4. Холодильник 60 Вт, роутер 15 Вт и свет 50 Вт дают среднюю нагрузку 125 Вт. На ней заряда хватает по расчёту примерно на ${hrs(125)}.</p>
<p class="price"><b>${price}</b><span>${STOCK_SHORT}</span></p>
<div class="act sales-actions" data-hero-call>${call('product-hero')}${tg('product-hero', 'btn btn-secondary')}</div>
<div class="act sales-links"><a href="/podbor/">Подобрать за 5 вопросов</a>${leadLink()}</div>
<p class="fine sales-delivery">${PICKUP} ${SHIPPING_SHORT}</p>
<p class="fine">Расчёт: 8000 Вт·ч × 0,9 × 0,9 ÷ (125 + 30) Вт. Это оценка, а не замер. Цена за станцию. Доставку, подъём и подключение согласуем отдельно, оплату, гарантию и возврат — до покупки.</p>
</div>
<figure class="hero-photo">${img('u-powers-speredi', 'Blue Carbon U-Powers 8 кВт·ч, вид спереди: экран, выходы 24 В, колёса', '(max-width:860px) 100vw, 50vw', true)}<figcaption>Реальная станция в работе. Экран показывает 0 В на входе и 230 В на выходе.</figcaption></figure>
</div></div>
${calc('product', { title: 'Посчитайте время для своих приборов' })}
<section class="sec"><div class="wrap" id="specs">
<div class="head"><h2>Характеристики</h2><p>По каталогу Blue Carbon на U-Powers 25,6 В / 8 кВт·ч, апрель 2026 года.</p></div>
<dl class="spec">${spec.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
<p class="note" style="margin-top:32px">3 кВт и 4 кВА взяты из таблицы инвертора. Это максимум и пик, а не обещание долгой работы на такой мощности. Длительную мощность розеток каталог не указывает, а на его схеме розеток стоят другие числа. До покупки сверьте табличку на станции и проверьте мощную технику на показе.</p>
</div></section>
<section class="sec tint"><div class="wrap">
<div class="head"><h2>Что где находится</h2><p>Кадры из видео с реальной станцией.</p></div>
<div class="shots">
<figure><div class="ph">${img('u-powers-szadi', 'Задняя панель станции U-Powers с розетками и выключателем', '(max-width:700px) 100vw, 55vw')}</div><figcaption>Задняя панель: две розетки AC OUT, выключатель OFF/ON, вход солнечных панелей PV IN, дополнительный силовой выход, разъём BMS.</figcaption></figure>
<figure><div class="ph">${img('u-powers-ekran', 'Экран станции U-Powers: вход 0 В, выход 230 В', '(max-width:700px) 100vw, 40vw')}</div><figcaption>Экран, кнопки и четыре выхода 24 В под крышками. К выходам 24 В подключают только технику на 24 В.</figcaption></figure>
<figure><div class="ph">${img('u-powers-ruchka', 'Боковая ручка и колёса станции U-Powers', '(max-width:700px) 100vw, 40vw')}</div><figcaption>Боковая ручка и колёса: по квартире станцию катят, на этаж поднимают вдвоём или с грузчиками.</figcaption></figure>
</div></div></section>
<section class="sec cut"><div class="wrap">
<div class="head"><h2>Подойдёт ли она вам</h2></div>
<div class="two">
<div><h3>Подойдёт</h3><ul class="list"><li>Свет отключают на часы, и нужно сохранить продукты, связь и освещение.</li><li>Нужны холодильник, роутер, свет и другие приборы небольшой мощности, которые включаются в розетку.</li><li>Есть место на ровном полу в сухом помещении с плюсовой температурой.</li><li>Подходит для квартиры, дома, дачи, котла с насосом малой мощности, холодильника, связи и небольшого офиса.</li></ul></div>
<div><h3>Нужен другой вариант</h3><ul class="list"><li>Электрическое отопление, проточный водонагреватель, варочная панель: они слишком быстро расходуют заряд.</li><li>Трёхфазная техника.</li><li>Скважинный насос или сварка без проверки пускового тока. Для насоса чаще берут <a href="/rezervnoe-pitanie-nasosov/">систему в щите</a>.</li><li>Нужно больше энергии или три фазы — смотрите <a href="/sistemy-rezervnogo-pitaniya/">системы большей мощности</a>.</li></ul></div>
</div></div></section>
<section class="sec tint" id="geo"><div class="wrap">
<div class="head"><h2>Показ, самовывоз и отправка</h2><p>${DELIVERY}</p></div>
<div class="two">
<div><h3>Направления для согласования</h3>${regionList()}</div>
<div class="prose"><h3>Что влияет на тариф</h3><p>Назовите населённый пункт и удобный терминал, если уже выбрали его. Для расчёта перевозки уточняются вес и размеры станции с упаковкой. Вес без упаковки — 68,6 кг.</p><p><a href="/kupit-zaryadnuyu-stanciyu/#geo">Порядок согласования отправки</a></p></div>
</div>
</div></section>
<section class="sec cut" id="conditions"><div class="wrap">
<div class="head"><h2>Цена, наличие и показ</h2><p>${seller}</p></div>
<div class="two">
<div class="prose"><p><strong>${price} за станцию.</strong> ${STOCK_NOTE}</p><p><a href="/price-list.txt">Прайс U-Powers и условия получения в текстовом виде</a>.</p><p>${DELIVERY}</p><p>В <a href="${PRODUCT_POST}" rel="noopener">публикации Робостока о U-Powers</a> — эта модель и пример для холодильника, роутера и света. Публикация продавца не подтверждает текущую цену или остаток. Действующие условия указаны на этой странице; время работы — расчётное, а не результат испытания.</p></div>
<div><h3>Что уточнить при звонке</h3><ul class="list"><li>город и удобный терминал транспортной компании;</li><li>список приборов и сколько часов обычно нет света;</li><li>нужен ли показ в Донецке или отправка;</li><li>есть ли насос, котёл или трёхфазный ввод.</li></ul></div>
</div></div></section>
${leadForm('product')}
<section class="sec tint" id="safety"><div class="wrap">
<div class="head"><h2>Как подключать безопасно</h2></div>
<div class="prose"><ul>
<li>Приборы включайте в розетки самой станции. Удлинитель берите с заземлением и сечением под вашу нагрузку.</li>
<li>Не соединяйте станцию с домашней розеткой кабелем с двумя вилками. Напряжение уйдёт в общую сеть и может убить электромонтёра или соседа.</li>
<li>К электрощиту станцию подключает электрик, через переключатель, который не даёт соединить её с городской сетью.</li>
<li>Не заряжайте станцию при температуре ниже 0 °C. После холода дайте ей согреться в помещении.</li>
<li>Не закрывайте решётки и не ставьте станцию вплотную к батарее отопления, в ванную или на открытый балкон.</li>
<li>Медицинские аппараты, от которых зависит жизнь, подключайте только по согласованию с врачом и производителем.</li>
</ul></div></div></section>
<section class="sec cut"><div class="wrap">
<div class="head"><h2>Другие сценарии</h2><p>Если объектов или задач несколько, начните с расчёта нагрузки, а не с выбора модели.</p></div>
${scenarioMatrix()}
<div style="margin-top:28px">${next(['/rezervnoe-pitanie-dachi/', '/rezervnoe-pitanie-kotla/', '/rezervnoe-pitanie-nasosov/', '/rezervnoe-pitanie-kafe/', '/rezervnoe-pitanie-ofisa/', '/sistemy-rezervnogo-pitaniya/', '/montazhnikam/'])}</div>
</div></section>
<section class="sec tint" id="faq"><div class="wrap">
<div class="head"><h2>Вопросы о U-Powers</h2></div>
${faq(faqs)}
<div style="margin-top:56px">${next(['/kak-vybrat-zaryadnuyu-stanciyu/', '/vremya-raboty-ot-stancii/', '/rezervnoe-pitanie-kvartiry/'])}</div>
</div></section>
${end('Посмотреть станцию или узнать об отправке', `Скажите город и список приборов. Проверим остаток, посчитаем время работы и ответим по доставке. ${price} за станцию.`, 'product-end')}`;
export default {
  path: PRODUCT, h1, desc, lastmod: updated, updated, og: 'website',
  title: 'Blue Carbon U-Powers 8 кВт·ч: купить в Донецке | Робосток',
  body,
  ld: [{
    '@type': 'Product', '@id': url + '#u-powers-8', name: 'Зарядная станция Blue Carbon U-Powers 8 кВт·ч', url, model: 'U-Powers 25.6V/8kWh', category: 'Зарядные станции',
    brand: { '@type': 'Brand', name: 'Blue Carbon' },
    description: `Станция резервного питания с батареей LiFePO4 на 8 кВт·ч и розетками 220 В. Максимальная мощность инвертора по каталогу 3 кВт, длительная мощность розеток не указана. Масса 68,6 кг. Доставку, подъём и подключение согласуют отдельно.`,
    image: ['u-powers-kuhnya', 'u-powers-kuhnya-1x1', 'u-powers-speredi', 'u-powers-szadi', 'u-powers-ekran'].map((n) => `${F.site}/assets/img/${n}.jpg`),
    weight: { '@type': 'QuantitativeValue', value: 68.6, unitCode: 'KGM' },
    height: { '@type': 'QuantitativeValue', value: 480, unitCode: 'MMT' }, width: { '@type': 'QuantitativeValue', value: 347, unitCode: 'MMT' }, depth: { '@type': 'QuantitativeValue', value: 536, unitCode: 'MMT' },
    additionalProperty: spec.map(([name, value]) => ({ '@type': 'PropertyValue', name, value })),
    offers: { '@type': 'Offer', url, price: String(F.price), priceCurrency: 'RUB', description: `${STOCK_NOTE} ${DELIVERY}`, availability: F.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock', inventoryLevel: { '@type': 'QuantitativeValue', value: F.stock }, itemCondition: 'https://schema.org/NewCondition', seller: { '@id': ORG['@id'] }, areaServed: AREA_SERVED },
  }, faqLd(PRODUCT, faqs)],
};
