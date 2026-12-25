// Сборка сайта без зависимостей: node _src/build.mjs [--check]
// Цена, остаток и телефон лежат в _src/facts.json. Папка _src на GitHub Pages не публикуется (Jekyll пропускает имена с «_»).
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, SRC, F, price, stock, dateRu, hrs, layout, PRODUCT, PRODUCT_POST, MARK, DELIVERY, PAGES, hash, read } from './lib.mjs';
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
put('favicon.svg', MARK.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace(' aria-hidden="true"', '') + '\n');

const pages = (await Promise.all(['home', 'product', 'guides', 'services', 'podbor', 'privacy', '404'].map((n) => import(`./pages/${n}.mjs`)))).flatMap((m) => m.default);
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

> Продажа зарядных станций и подбор систем резервного электропитания. Донецк, отправка по России обсуждается по городу. Телефон ${F.phone}.

Обновлено ${dateRu(contentUpdated)} года.

## Товар
- [Blue Carbon U-Powers 8 кВт·ч](${F.site}${PRODUCT}): батарея LiFePO4, максимальная мощность инвертора по каталогу 3 кВт (длительная мощность розеток в каталоге не указана), масса 68,6 кг, размеры 480 × 347 × 536 мм.
- Цена: ${price.replace(/\u00a0/g, ' ')} за станцию. Доставку, подъём и подключение согласуют отдельно.
- Наличие: ${stock} в Донецке на ${dateRu(F.stockDate)} года. Перед поездкой остаток уточняют по телефону.
- Отправка: ${DELIVERY}
- Расчётное время работы: холодильник 60 Вт — около ${hrs(60)}; холодильник, роутер и свет, 125 Вт — около ${hrs(125)}; с газовым котлом, 225 Вт — около ${hrs(225)}. Формула: 8000 × 0,9 × 0,9 ÷ (нагрузка + 30 Вт). Это допущения, а не замер.
- [Публикация продавца о U-Powers](${PRODUCT_POST}): модель, цена и расчёт для холодильника, роутера и света. Это не независимое испытание и не подтверждение текущего остатка.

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
