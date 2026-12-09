import re, json, os, hashlib, urllib.parse as up
import requests
from bs4 import BeautifulSoup
from PIL import Image, ImageOps
from concurrent.futures import ThreadPoolExecutor
B = 'https://www.wadikajaorganization.org'
S = requests.Session(); S.headers['User-Agent'] = 'Mozilla/5.0 (studio crawl)'
seeds = [l.strip() for l in open('pages.txt') if l.strip()]
seen, queue, pages = set(), list(seeds), {}
imgs = {}
while queue:
    u = queue.pop(0)
    if u in seen: continue
    seen.add(u)
    try: r = S.get(u, timeout=40)
    except Exception as e: print('ERR', u, e); continue
    if 'text/html' not in r.headers.get('content-type', ''): continue
    soup = BeautifulSoup(r.text, 'html.parser')
    for a in soup.find_all('a', href=True):
        h = up.urljoin(u, a['href']).split('#')[0]
        if h.startswith(B) and ('/wadi_gallery/' in h or '/gallery' in h or '/page/' in h) and h not in seen: queue.append(h)
        if re.search(r'/wp-content/uploads/.*\.(jpe?g|png|webp|pdf)$', h, re.I): imgs.setdefault(h, a.get('title') or '')
    for el in soup.select('script,style,noscript,header,footer,.elementor-location-header,.elementor-location-footer'): el.decompose()
    main = soup.select_one('main') or soup.select_one('#content') or soup.body
    for im in main.find_all('img'):
        s = im.get('data-src') or im.get('data-lazy-src') or im.get('src') or ''
        ss = im.get('data-srcset') or im.get('srcset') or ''
        if ss:  # largest candidate
            c = [x.strip().split(' ')[0] for x in ss.split(',') if x.strip()]
            if c: s = c[-1]
        s = up.urljoin(u, s)
        if '/wp-content/uploads/' in s: imgs.setdefault(s, im.get('alt') or '')
    # Structured text: headings, paragraphs, list items in order
    blocks = []
    for el in main.find_all(['h1', 'h2', 'h3', 'h4', 'h5', 'p', 'li', 'a']):
        t = ' '.join(el.get_text(' ', strip=True).split())
        if not t: continue
        if el.name == 'a' and el.find_parent(['p', 'li', 'h1', 'h2', 'h3', 'h4']): continue
        blocks.append({'tag': el.name, 'text': t, **({'href': el.get('href')} if el.name == 'a' else {})})
    for el in soup.select('[data-attributes]'):
        m = re.search(r'"file":"([^"]+\.pdf)"', el['data-attributes'].replace('\\/', '/'))
        if m: imgs.setdefault(m.group(1), 'pdf')
    pages[u] = {'title': soup.title.get_text(strip=True) if soup.title else '', 'blocks': blocks}
os.makedirs('official', exist_ok=True)
json.dump(pages, open('official/pages.json', 'w'), ensure_ascii=False, indent=1)
# Download media
os.makedirs('official/media', exist_ok=True); os.makedirs('official/files', exist_ok=True)
manifest = {}
def get(item):
    url, alt = item
    path = up.urlparse(url).path
    name = re.sub(r'[^a-z0-9-]+', '-', os.path.splitext(path.split('/uploads/')[-1])[0].lower()).strip('-')[:80]
    try:
        r = S.get(url, timeout=60); r.raise_for_status()
    except Exception as e:
        return url, {'error': str(e)}
    if path.lower().endswith('.pdf'):
        fn = f'official/files/{os.path.basename(path)}'; open(fn, 'wb').write(r.content); return url, {'file': fn, 'alt': alt}
    tmp = f'/tmp/{hashlib.md5(url.encode()).hexdigest()}'; open(tmp, 'wb').write(r.content)
    try:
        im = ImageOps.exif_transpose(Image.open(tmp))
        if im.mode in ('RGBA', 'LA', 'P'):
            im = im.convert('RGBA'); bg = Image.new('RGB', im.size, 'white'); bg.paste(im, mask=im.split()[3]); im = bg
        im = im.convert('RGB')
        if im.width < 120: return url, {'skip': 'tiny'}
        for w, suf, q in ((1600, '', 74), (600, '-sm', 68)):
            c = im.copy(); c.thumbnail((w, 10000)); c.save(f'official/media/o-{name}{suf}.webp', 'WEBP', quality=q, method=5)
        return url, {'name': f'o-{name}', 'alt': alt, 'w': min(1600, im.width), 'h': round(im.height * min(1600, im.width) / im.width)}
    except Exception as e:
        return url, {'error': str(e)}
with ThreadPoolExecutor(10) as ex:
    for url, info in ex.map(get, list(imgs.items())): manifest[url] = info
json.dump(manifest, open('official/media.json', 'w'), ensure_ascii=False, indent=1)
print(len(pages), 'pages', len(manifest), 'media')
