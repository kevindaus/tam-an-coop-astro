import json,re,html as H
from bs4 import BeautifulSoup, NavigableString
ROOT='/Users/kevin/Herd/tam-an-cool-astro'
def soup(slug):
    return BeautifulSoup(open(f'{ROOT}/legacy/raw/{slug}.html',encoding='utf-8',errors='ignore').read(),'html.parser')
def txt(el):
    """Visible text, whitespace-normalised, inline tags joined without spaces, <br> -> newline."""
    if el is None: return None
    el=BeautifulSoup(str(el),'html.parser')
    for s in el.find_all(['script','style','svg']): s.decompose()
    for br in el.find_all('br'): br.replace_with('\n')
    for b in el.find_all(['p','div','li','h1','h2','h3','h4','h5','h6']): b.insert_after('\n')
    t=el.get_text()
    t=t.replace('​','').replace('\xa0',' ')
    lines=[re.sub(r'[ \t\r\f\v]+',' ',l).strip() for l in t.split('\n')]
    out=[];
    for l in lines:
        if l or (out and out[-1]): out.append(l)
    return '\n'.join(out).strip()
def orig(src):
    """WP resized URL -> original upload URL."""
    return re.sub(r'-\d+x\d+(?=\.\w+$)','',src)
def posts_meta():
    posts=[]
    for f in ('posts-1.json','posts-2.json'): posts+=json.load(open(f'{ROOT}/legacy/posts/{f}'))
    cats={c['id']:c for c in json.load(open(f'{ROOT}/legacy/posts/categories.json'))}
    m={}
    for p in posts:
        slug=p['link'].replace('https://tam-an.coop/','').strip('/')
        m[slug]=dict(id=p['id'],date=p['date'],modified=p['modified'],cats=[cats[c]['slug'] for c in p['categories']],author=(p.get('_embedded',{}).get('author') or [{}])[0].get('name'))
    return m
def byline(sp):
    """Blocksy entry-meta: author / date / category (verbatim)."""
    ul=sp.select_one('ul.entry-meta')
    if not ul: return None
    g=lambda sel: txt(ul.select_one(sel))
    return {k:v for k,v in {'author':g('.ct-meta-element-author'),'date':g('.meta-date'),'category':g('.meta-categories')}.items() if v}
def title_tag(sp):
    return H.unescape(sp.title.get_text()).strip()
def rel(href):
    if href is None: return None
    return re.sub(r'^https?://(www\.)?tam-an\.coop','',href) or '/'
