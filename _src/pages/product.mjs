import { F, RS, price, stock, dateRu, dateShort, call, tg, img, calc, faq, next, end, hrs, crumbs, DELIVERY, PRODUCT, ORG } from '../lib.mjs';
const h1 = 'Blue Carbon U-Powers 8 кВт·ч';
const url = F.site + PRODUCT;
const desc = `U-Powers 8 кВт·ч: батарея LiFePO4, розетки 220 В, 68,6 кг. ${price}, ${stock} в Донецке на ${dateShort(F.stockDate)}. Фото, характеристики, расчёт времени работы.`;
const spec = [
  ['Ёмкость батареи', '8 кВт·ч'], ['Максимальная мощность инвертора', '3 кВт'], ['Пиковая мощность', '4 кВА'], ['Тип батареи', 'LiFePO4, 25,6 В, 314 А·ч'],
  ['Форма напряжения', 'чистый синус'], ['Напряжение на выходе', '208/220/230/240 В'], ['Переключение на батарею', '10 мс'], ['Длительная мощность розеток', 'не указана'], ['Длительный ток батареи', 'меньше 100 А'],
  ['Ресурс батареи', 'больше 6000 циклов при токе до 0,5C'], ['Солнечный вход', 'MPPT, до 4 кВт'], ['Работа при температуре', 'от −10 до 50 °C'], ['Зарядка при температуре', 'от 0 до 45 °C'],
  ['Размеры (В × Ш × Г)', '480 × 347 × 536 мм'], ['Масса нетто', '68,6 кг'],
];
const p = { path: PRODUCT };
const body = `
<div class="hero tall"><div class="hero-in">
<div class="hero-text">
<h1>Blue Carbon <span class="nw">U-Powers</span> <span class="nw">8 кВт·ч</span></h1>
<p class="lead">Станция резервного питания с батареей LiFePO4. Холодильник 60 Вт, роутер 15 Вт и свет 50 Вт дают среднюю нагрузку 125 Вт. На ней заряда хватает по расчёту примерно на ${hrs(125)}.</p>
<p class="price"><b>${price}</b><span>${stock} в Донецке на ${dateShort(F.stockDate)}</span></p>
<div class="act" data-hero-call>${call('product-hero')}${tg('product-hero')}<a href="/podbor/">Подобрать за 5 вопросов</a></div>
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
<div><h3>Подойдёт</h3><ul class="list"><li>Свет отключают на часы, и нужно сохранить продукты, связь и освещение.</li><li>Нужны холодильник, роутер, свет и другие приборы небольшой мощности, которые включаются в розетку.</li><li>Есть место на ровном полу в сухом помещении с плюсовой температурой.</li></ul></div>
<div><h3>Нужен другой вариант</h3><ul class="list"><li>Электрическое отопление, проточный водонагреватель, варочная панель: они слишком быстро расходуют заряд.</li><li>Трёхфазная техника.</li><li>Скважинный насос или сварка без проверки пускового тока. Для насоса чаще берут <a href="/rezervnoe-pitanie-doma/">систему в щите</a>.</li></ul></div>
</div></div></section>
<section class="sec tint" id="conditions"><div class="wrap">
<div class="head"><h2>Цена, показ и отправка</h2></div>
<div class="two">
<div class="prose"><p><strong>${price} за станцию.</strong> На ${dateRu(F.stockDate)} года в Донецке ${stock}. Перед поездкой позвоните и уточните остаток.</p><p>${DELIVERY}</p></div>
<div><h3>До оплаты согласуем</h3><ul class="list"><li>комплект и проверку станции на показе;</li><li>доставку и подъём: масса 68,6 кг;</li><li>подключение, если оно нужно;</li><li>оплату, гарантию и возврат.</li></ul></div>
</div></div></section>
<section class="sec cut" id="safety"><div class="wrap">
<div class="head"><h2>Как подключать безопасно</h2></div>
<div class="prose"><ul>
<li>Приборы включайте в розетки самой станции. Удлинитель берите с заземлением и сечением под вашу нагрузку.</li>
<li>Не соединяйте станцию с домашней розеткой кабелем с двумя вилками. Напряжение уйдёт в общую сеть и может убить электромонтёра или соседа.</li>
<li>К электрощиту станцию подключает электрик, через переключатель, который не даёт соединить её с городской сетью.</li>
<li>Не заряжайте станцию при температуре ниже 0 °C. После холода дайте ей согреться в помещении.</li>
<li>Не закрывайте решётки и не ставьте станцию вплотную к батарее отопления, в ванную или на открытый балкон.</li>
<li>Медицинские аппараты, от которых зависит жизнь, подключайте только по согласованию с врачом и производителем.</li>
</ul></div></div></section>
<section class="sec tint" id="faq"><div class="wrap">
<div class="head"><h2>Вопросы о U-Powers</h2></div>
${faq([
  ['На сколько часов хватит заряда?', `<p>Только холодильник, 60 Вт в среднем: около ${hrs(60)}. Холодильник, роутер и свет, 125 Вт: около ${hrs(125)}. С газовым котлом, 225 Вт: около ${hrs(225)}.</p><p>Это расчёт с допущениями, а не замер. <a href="/vremya-raboty-ot-stancii/">Как мы считаем</a></p>`],
  ['Можно ли включить чайник, микроволновку или стиральную машину?', 'Проверьте свой прибор на показе. Каталог даёт максимум инвертора, 3 кВт, но не говорит, сколько станция держит такую нагрузку. Мощные приборы включайте по одному. По расходу энергии чайник на 2 кВт за пять минут берёт около 0,17 кВт·ч, это примерно 2% ёмкости.'],
  ['Подойдёт ли станция для котла или насоса?', 'Для котла важны заземление, фазировка и требования производителя. Для насоса главный вопрос в пусковом токе. Назовите модели до покупки, обсудим способ проверки.'],
  ['Можно ли заряжать от солнечных панелей?', 'Вход для панелей есть, по каталогу до 4 кВт. Напряжение и схему соединения панелей должен рассчитать специалист: ошибка в напряжении выводит инвертор из строя. Сколько энергии реально дают панели, <a href="/solnechnye-elektrostancii-pod-klyuch/">смотрите по месяцам</a>.'],
  ['Как записаться на показ?', `Позвоните ${F.phone}, договоримся о времени в Донецке. Подготовьте список приборов: модель и мощность с шильдика.`],
])}
<div style="margin-top:56px">${next(['/kak-vybrat-zaryadnuyu-stanciyu/', '/vremya-raboty-ot-stancii/', '/rezervnoe-pitanie-kvartiry/'])}</div>
</div></section>
${end('Посмотреть станцию или узнать об отправке', `Скажите город и список приборов. Проверим остаток, посчитаем время работы и ответим по доставке. ${price} за станцию.`, 'product-end')}`;
export default {
  path: PRODUCT, h1, desc, lastmod: F.updated, og: 'website',
  title: `Blue Carbon U-Powers 8 кВт·ч: цена ${price}, характеристики | Робосток`,
  body,
  ld: [{
    '@type': 'Product', '@id': url + '#u-powers-8', name: 'Зарядная станция Blue Carbon U-Powers 8 кВт·ч', url, model: 'U-Powers 25.6V/8kWh', category: 'Зарядные станции',
    brand: { '@type': 'Brand', name: 'Blue Carbon' },
    description: `Станция резервного питания с батареей LiFePO4 на 8 кВт·ч и розетками 220 В. Максимальная мощность инвертора по каталогу 3 кВт. Масса 68,6 кг. Доставку, подъём и подключение согласуют отдельно.`,
    image: ['u-powers-kuhnya', 'u-powers-kuhnya-1x1', 'u-powers-speredi', 'u-powers-szadi', 'u-powers-ekran'].map((n) => `${F.site}/assets/img/${n}.jpg`),
    weight: { '@type': 'QuantitativeValue', value: 68.6, unitCode: 'KGM' },
    height: { '@type': 'QuantitativeValue', value: 480, unitCode: 'MMT' }, width: { '@type': 'QuantitativeValue', value: 347, unitCode: 'MMT' }, depth: { '@type': 'QuantitativeValue', value: 536, unitCode: 'MMT' },
    additionalProperty: spec.slice(0, 7).map(([name, value]) => ({ '@type': 'PropertyValue', name, value })),
    offers: { '@type': 'Offer', url, price: String(F.price), priceCurrency: 'RUB', availability: F.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock', availableAtOrFrom: { '@type': 'Place', name: 'Донецк' }, inventoryLevel: { '@type': 'QuantitativeValue', value: F.stock }, seller: { '@id': ORG['@id'] } },
  }],
};
