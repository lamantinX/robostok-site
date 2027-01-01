"""Проверка собранного сайта без сторонних зависимостей: python _src/verify.py."""
import json
import re
import subprocess
import sys
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from urllib.robotparser import RobotFileParser
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parent.parent
sys.stdout.reconfigure(encoding='utf-8')
sys.stderr.reconfigure(encoding='utf-8')
FACTS = json.loads((ROOT / '_src/facts.json').read_text(encoding='utf-8'))
SITE = FACTS['site']
errors = []


def require(ok, message):
    if not ok:
        errors.append(message)


def retail_prices(text):
    amounts = re.findall(r'(\d+(?:[^\S\r\n]\d{3})*)[^\S\r\n]*₽', text)
    return [int(re.sub(r'\s', '', amount)) for amount in amounts]


class Page(HTMLParser):
    def __init__(self, file):
        super().__init__(convert_charrefs=True)
        self.file = file
        self.ids, self.refs, self.ld, self.canonicals = [], [], [], []
        self.h1 = 0
        self.title, self.desc, self.text = '', '', ''
        self.in_title = False
        self.script = None
        self.noindex = False
        self.feed(file.read_text(encoding='utf-8'))
        self.close()

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a:
            self.ids.append(a['id'])
        if tag == 'h1':
            self.h1 += 1
        if tag == 'title':
            self.in_title = True
        if tag == 'link' and a.get('rel') == 'canonical':
            self.canonicals.append(a.get('href'))
        if tag == 'meta':
            if a.get('name') == 'description':
                self.desc = a.get('content', '')
            if a.get('name') == 'robots':
                self.noindex = 'noindex' in a.get('content', '')
        if tag == 'script':
            self.script = [] if a.get('type') == 'application/ld+json' else False
        for attr in ['src', 'href']:
            if a.get(attr):
                self.refs.append(a[attr])
        if a.get('srcset'):
            self.refs.extend(item.strip().split()[0] for item in a['srcset'].split(','))
        if tag == 'img':
            require(bool(a.get('alt')), f'{self.file}: отсутствует alt изображения')

    def handle_endtag(self, tag):
        if tag == 'title':
            self.in_title = False
        if tag == 'script':
            if isinstance(self.script, list):
                try:
                    self.ld.append(json.loads(''.join(self.script)))
                except ValueError as e:
                    errors.append(f'{self.file}: JSON-LD: {e}')
            self.script = None

    def handle_data(self, data):
        if self.in_title:
            self.title += data
        if isinstance(self.script, list):
            self.script.append(data)
        elif self.script is None:
            self.text += data


def local_file(path):
    return ROOT / (path.lstrip('/') + ('index.html' if path.endswith('/') else ''))


tracked = subprocess.check_output(
    ['git', 'ls-files', '--cached', '--others', '--exclude-standard', '-z'], cwd=ROOT
).decode('utf-8').split(chr(0))
text_files = 0
for name in filter(None, tracked):
    file = ROOT / name
    if file.suffix not in {'.html', '.css', '.js', '.mjs', '.json', '.txt', '.xml', '.md', '.svg', '.py'}:
        continue
    data = file.read_bytes()
    require(not data.startswith(bytes([239, 187, 191])), f'{name}: BOM')
    try:
        text = data.decode('utf-8', errors='strict')
        require(chr(65533) not in text, f'{name}: повреждённый Unicode')
        text_files += 1
    except UnicodeDecodeError:
        errors.append(f'{name}: файл не UTF-8')

ns = {'s': 'http://www.sitemaps.org/schemas/sitemap/0.9'}
sitemap = ElementTree.parse(ROOT / 'sitemap.xml')
urls = [node.text for node in sitemap.findall('s:url/s:loc', ns)]
require(len(urls) == len(set(urls)), 'sitemap: повторяющиеся URL')
baseline_xml = subprocess.check_output(['git', 'show', 'origin/master:sitemap.xml'], cwd=ROOT)
baseline_urls = [node.text for node in ElementTree.fromstring(baseline_xml).findall('s:url/s:loc', ns)]
require(set(baseline_urls).issubset(urls), 'Удалён действующий URL из sitemap origin/master')

pages = {}
for url in urls:
    require(url.startswith(SITE + '/'), f'sitemap: чужой домен {url}')
    file = local_file(urlsplit(url).path)
    require(file.is_file(), f'sitemap: нет {file}')
    if file.is_file():
        p = pages[url] = Page(file)
        require(p.canonicals == [url], f'{file}: canonical {p.canonicals}')
        require(not p.noindex, f'{file}: noindex в sitemap')
        require(p.h1 == 1, f'{file}: H1 = {p.h1}')
        require(p.title and p.desc, f'{file}: нет title или description')
        require(len(p.ids) == len(set(p.ids)), f'{file}: повторяющиеся id')
        require('Робосток' in p.text, f'{file}: нет бренда или повреждена кириллица')

for field in ['title', 'desc']:
    counts = Counter(getattr(p, field) for p in pages.values())
    require(all(n == 1 for n in counts.values()), f'Повторяющийся {field}')

link_count = 0
for url, p in pages.items():
    for ref in p.refs:
        target = urlsplit(urljoin(url, ref))
        if target.scheme not in ['https', 'http'] or target.netloc != urlsplit(SITE).netloc:
            continue
        file = local_file(unquote(target.path))
        require(file.is_file(), f'{p.file}: нет цели {ref}')
        if file.is_file() and target.fragment and file.suffix == '.html':
            target_url = SITE + target.path
            other = pages.get(target_url) or Page(file)
            require(unquote(target.fragment) in other.ids, f'{p.file}: нет якоря {ref}')
        link_count += 1

product = pages[SITE + '/zaryadnaya-stanciya-8-kvt/']
graph = [node for doc in product.ld for node in doc.get('@graph', [])]
offer = next(node for node in graph if node.get('@type') == 'Product')['offers']
require(offer['price'] == str(FACTS['price']) and offer['priceCurrency'] == 'RUB', 'Offer: неверная цена')
require(offer['inventoryLevel']['value'] == FACTS['stock'], 'Offer: неверный общий остаток')
require(f"{FACTS['stock']} станций в наличии в Донецке" in offer['description'], 'Offer: неверное описание наличия')

for name in ['index.html', 'zaryadnaya-stanciya-8-kvt/index.html', 'podbor/index.html', 'presentation.html', 'presentation/index.html']:
    before = subprocess.check_output(['git', 'show', 'origin/master:' + name], cwd=ROOT).decode('utf-8')
    after = (ROOT / name).read_text(encoding='utf-8')
    old_ids = set(re.findall(r'\bid="([^"]+)"', before))
    new_ids = set(re.findall(r'\bid="([^"]+)"', after))
    require(old_ids.issubset(new_ids), f'{name}: удалён действующий якорь')

for name in ['_src/calc-core.js', 'presentation.css', 'presentation.js']:
    before = subprocess.check_output(['git', 'show', 'origin/master:' + name], cwd=ROOT).decode('utf-8').replace('\r\n', '\n')
    after = (ROOT / name).read_text(encoding='utf-8')
    require(before == after, f'{name}: изменён существующий дизайн или механизм аналитики/расчёта')

legacy = (ROOT / 'site-config.js').read_text(encoding='utf-8')
old_legacy = subprocess.check_output(['git', 'show', 'origin/master:site-config.js'], cwd=ROOT).decode('utf-8')
models = lambda text: re.search(r'models:\s*\[([\s\S]*?)\]', text).group(1).strip()
require(models(legacy) == models(old_legacy), 'Изменены другие модели в site-config.js')
require(f'price: {FACTS["price"]}' in legacy, 'site-config.js: неверная цена U-Powers')

robots = RobotFileParser()
robots.parse((ROOT / 'robots.txt').read_text(encoding='utf-8').splitlines())
for bot in ['Googlebot', 'Yandex', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'PerplexityBot', 'UnknownBot']:
    require(robots.can_fetch(bot, SITE + '/zaryadnaya-stanciya-8-kvt/'), f'robots: товар закрыт для {bot}')
    for private in ['/_src/facts.json', '/01-Projects/robostok/presentation/GEO-ANALYSIS.md', '/private/', '/api/']:
        require(not robots.can_fetch(bot, SITE + private), f'robots: служебный путь открыт {bot} {private}')

require((ROOT / 'llm.txt').read_bytes() == (ROOT / 'llms.txt').read_bytes(), 'llm.txt и llms.txt расходятся')
require('139 440 ₽' in (ROOT / 'price-list.txt').read_text(encoding='utf-8'), 'Прайс: неверная цена')
require((ROOT / 'presentation.html').read_bytes() == (ROOT / 'presentation/index.html').read_bytes(), 'Версии презентации расходятся')

# Защита от старой даты остатка и обещаний московского самовывоза.
unsupported_location = re.compile(
    r'(?:склад\w*|самовывоз\w*|20 (?:станций|шт\.))\s+(?:сегодня\s+)?в москве|'
    r'в москве (?:на складе|с самовывозом)|29\.12\.2026|29 декабря 2026',
    re.IGNORECASE,
)
commercial_files = [p.file for p in pages.values()] + [
    ROOT / name for name in ('presentation/index.html', 'llm.txt', 'llms.txt', 'price-list.txt', 'site-config.js')
]
for file in commercial_files:
    content = ' '.join(file.read_text(encoding='utf-8').split())
    require(not unsupported_location.search(content), f'{file}: неподтверждённое утверждение о месте получения или остатке')

for p in pages.values():
    doc = p.file.read_text(encoding='utf-8')
    lineup = re.search(r'<section class="lineup".*?</section>', doc, re.DOTALL)
    price_counts = Counter(retail_prices(p.text))
    if lineup:
        expected = [FACTS['lineupPrices']['3'], FACTS['price'], FACTS['lineupPrices']['16']]
        require(retail_prices(lineup[0]) == expected, f'{p.file}: неверные цены линейки')
        price_counts.subtract(expected)
    require(all(amount == FACTS['price'] or count == 0 for amount, count in price_counts.items()), f'{p.file}: противоречивая розничная цена')

if errors:
    raise SystemExit('\n'.join(errors))
print(json.dumps({'result': 'PASS', 'utf8_without_bom': text_files, 'indexable_pages': len(pages), 'internal_references': link_count, 'existing_urls_preserved': len(baseline_urls), 'price': FACTS['price'], 'stock': FACTS['stock']}, ensure_ascii=False, indent=2))
