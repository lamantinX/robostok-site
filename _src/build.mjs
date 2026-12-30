// Сборка сайта без зависимостей: node _src/build.mjs [--check]
// Цена, остаток и телефон лежат в _src/facts.json. Папка _src на GitHub Pages не публикуется (Jekyll пропускает имена с «_»).
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, SRC, F, price, stock, dateRu, dateShort, hrs, layout, PRODUCT, PRODUCT_POST, MARK, DELIVERY, STOCK_NOTE, PAGES, hash, read } from './lib.mjs';
import { deck } from './deck.mjs';

const check = process.argv.includes('--check');
const stale = [];
function put(file, text) {
  const to = path.join(ROOT, file), old = fs.existsSync(to) ? read(to) : null;
  text = text.replace(/\r\n/g, '\n');
  if (old === text) return;
  if (check) { stale.push(file); return; }
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.writeFileSync(to, text, 'utf8');
  console.log('записан', file);
}
put('assets/site.js', '/* Собрано из _src/calc-core.js и _src/client.js */\n' + read(path.join(SRC, 'calc-core.js')) + read(path.join(SRC, 'client.js')));
put('assets/quiz.js', '/* Собрано из _src/quiz.js */\n' + read(path.join(SRC, 'quiz.js')));
put('assets/metrika.js', '/* Собрано из _src/metrika.js */\n' + read(path.join(SRC, 'metrika.js')));
// Сохраняем старые модели и API конфигурации, общие факты берём из одного источника.
let legacy = read(path.join(ROOT, 'site-config.js'));
for (const [key, value] of Object.entries({ phoneDisplay: F.phone, phoneTel: F.tel, entityName: F.entity, inn: F.inn })) {
  legacy = legacy.replace(new RegExp(`(${key}: )"[^"]*"`), (_, prefix) => prefix + JSON.stringify(value));
}
legacy = legacy.replace(/(    price: )\d+/, (_, prefix) => prefix + F.price);
put('site-config.js', legacy);
put('price-list.txt', `Робосток — розничная цена Blue Carbon U-Powers\nОбновлено: ${dateRu(F.updated)} года\n\nBlue Carbon U-Powers 8 кВт·ч — ${price.replaceAll(String.fromCharCode(160), ' ')} за станцию.\nЕдиная розничная цена; доставку, подъём и подключение согласуют отдельно.\n${STOCK_NOTE}\n${DELIVERY}\nОплату, гарантию и возврат согласуют до покупки и фиксируют в документах.\n\n8 кВт·ч — запас энергии батареи. Максимум инвертора по каталогу 3 кВт, пиковая полная мощность 4 кВА. Длительная мощность розеток не указана.\nМасса нетто 68,6 кг; параметры упакованного груза уточняют перед отправкой.\nТовар: ${F.site}${PRODUCT}\nПокупка и получение: ${F.site}/kupit-zaryadnuyu-stanciyu/\nТелефон: ${F.phone}\n`);
put('favicon.svg', MARK.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace(' aria-hidden="true"', '') + '\n');

const pages = (await Promise.all(['home', 'product', 'guides', 'services', 'geo', 'scenarios', 'business', 'systems', 'podbor', 'privacy', '404'].map((n) => import(`./pages/${n}.mjs`)))).flatMap((m) => m.default);
for (const p of pages) put(p.file || (p.path === '/' ? 'index.html' : p.path.slice(1) + 'index.html'), layout(p));

for (const f of ['presentation.html', 'presentation/index.html']) put(f, deck(hash));

const urls = [...pages.filter((p) => !p.noindex).map((p) => [p.path, p.lastmod]), ['/presentation.html', F.updated]];
put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, d]) => `  <url><loc>${F.site}${u}</loc><lastmod>${d}</lastmod></url>`).join('\n')}
</urlset>
`);

const contentUpdated = pages.map((p) => p.lastmod || F.updated).sort().at(-1);
const llms = `# Робосток

> Робосток продаёт зарядные станции Blue Carbon U-Powers 8 кВт·ч и подбирает системы резервного электропитания. Показ и самовывоз в Донецке по договорённости, отправка транспортной компанией по России по согласованию. Телефон ${F.phone}.

Обновлено ${dateRu(contentUpdated)} года.

## Товар
- [Blue Carbon U-Powers 8 кВт·ч](${F.site}${PRODUCT}): батарея LiFePO4 25,6 В / 314 А·ч, максимальная мощность инвертора по каталогу 3 кВт, пиковая 4 кВА, чистый синус, переключение 10 мс. Длительная мощность розеток в каталоге не указана. Масса 68,6 кг, размеры 480 × 347 × 536 мм.
- Цена: ${price.replace(/\u00a0/g, ' ')} за станцию. Доставку, подъём и подключение согласуют отдельно; оплату, гарантию и возврат — до покупки.
- [Прайс U-Powers](${F.site}/price-list.txt): единая розничная цена и условия получения, собирается из того же источника фактов.
- Наличие: ${STOCK_NOTE}
- Расчётное время работы: холодильник 60 Вт — около ${hrs(60)}; холодильник, роутер и свет, 125 Вт — около ${hrs(125)}; с газовым котлом, 225 Вт — около ${hrs(225)}. Формула: 8000 × 0,9 × 0,9 ÷ (нагрузка + 30 Вт). Это допущения, а не замер. Ёмкость 8 кВт·ч — запас энергии, а не мощность инвертора.
- [Публикация продавца о U-Powers](${PRODUCT_POST}): модель и расчёт для холодильника, роутера и света. Это не независимое испытание и не подтверждение текущей цены или остатка.

## Сценарии
- Квартира: холодильник, роутер, свет и зарядка телефонов; приборы включают в розетки станции. Обогреватель, бойлер и варочная панель слишком быстро расходуют заряд.
- Дом и дача: котёл, холодильник, связь, свет. Для скважинного насоса, септика и трёх фаз нужна стационарная система в щите после замера пусковых токов.
- Котёл: газовой автоматике с насосом нужно около 100 Вт; проверяют заземление, фазировку и требования производителя.
- Холодильник: в среднем 60 Вт; пуск компрессора проверяют на станции.
- Связь и офис: роутер, терминал оптики, телефон, рабочие места, сервер и камеры.
- Торговля и общепит: касса, терминал, свет, холод. Витрины и морозильные лари требуют замера пускового тока; электрические плиты и мощная вытяжка не резервируются станцией.
- Монтажники: подбор и поставка оборудования для электриков и монтажных бригад, условия сотрудничества обсуждают индивидуально.
- Солнечные и более мощные решения: гибридный инвертор с панелями и батареей; стационарные системы 5–30 кВт·ч, одна или три фазы, связка с генератором. Состав и цена — по смете после обследования.

## География
- Показ и самовывоз: Донецк, по договорённости.
- Отправка транспортной компанией по России по согласованию: Донецк, ДНР (Макеевка, Мариуполь и другие города), ЛНР (Луганск и другие города), Запорожская область (Мелитополь, Бердянск и другие города), Херсонская область, юг России (Ростовская область, Краснодарский и Ставропольский края, Крым и другие регионы), Москва, Санкт-Петербург и другие регионы России.
- Для согласования отправки назовите населённый пункт и удобный терминал, если уже выбрали его. До оплаты уточняются приём груза перевозчиком, тариф и сроки.

## Страницы
${Object.entries(PAGES).map(([u, [n, d]]) => `- [${n}](${F.site}${u}): ${d}`).join('\n')}

## Контакты
- Телефон: ${F.phone}
${F.telegram ? `- Telegram: https://t.me/${F.telegram}\n` : ''}- Продавец: ${F.entity}, ИНН ${F.inn}
`.replace(/\u00a0/g, ' ');
put('llms.txt', llms); put('llm.txt', llms);

if (check) {
  if (stale.length) { console.error('Не совпадает со сборкой:', stale.join(', ')); process.exit(1); }
  console.log('Все файлы совпадают со сборкой');
}
