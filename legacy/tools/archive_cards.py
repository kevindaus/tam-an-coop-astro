# Add postTitle + excerpt (verbatim from the live category archive) to each entry; print live order.
import sys,os,re,json,glob
sys.path.insert(0,os.path.dirname(__file__))
from common import *
from bs4 import BeautifulSoup
files={os.path.basename(f)[:-5]:f for f in glob.glob(f'{ROOT}/src/content/*/*.json')}
for cat in sys.argv[1].split(','):
    order=[]
    pages=sorted(glob.glob(f'{ROOT}/legacy/raw/category__{cat}.html'))+sorted(glob.glob(f'{ROOT}/legacy/raw/category__{cat}__page__*.html'),key=lambda x:int(re.findall(r'(\d+)\.html',x)[0]))
    for pf in pages:
        sp=BeautifulSoup(open(pf,encoding='utf-8',errors='ignore').read(),'html.parser')
        for art in sp.select('main article'):
            a=art.select_one('h2 a'); slug=rel(a['href']).strip('/')
            ex=art.select_one('.entry-excerpt'); ex=txt(ex) if ex else None
            order.append(slug)
            if slug not in files: print('NO ENTRY',slug); continue
            d=json.load(open(files[slug])); d['postTitle']=txt(a)
            if ex: d['excerpt']=ex
            json.dump(d,open(files[slug],'w'),indent=1 if '/posts/' in files[slug] else 2,ensure_ascii=False)
    print(cat,len(order),'pages',len(pages))
    # compare with pubDate desc
    ds=sorted(order,key=lambda s:json.load(open(files[s]))['pubDate'] if s in files else '',reverse=True)
    print('  order matches pubDate desc:',ds==order)
