import sys,json,os,re
sys.path.insert(0,os.path.dirname(__file__))
from common import *
meta=posts_meta()
BACK={'/product-services-2/product-services/':'/product-services/','/product-services-2/savings-product/':'/savings-product/','/product-services-2__trashed/allied-businesses/':'/allied-businesses/'}
out=f'{ROOT}/src/content/products'; os.makedirs(out,exist_ok=True)
images=set()
for slug,m in meta.items():
    kind={'cash-and-loans':'loan','savings-and-product':'savings'}.get(m['cats'][0])
    if not kind: continue
    sp=soup(slug); main=sp.select_one('main')
    pt=main.select_one('.elementor-price-table')
    img=None
    w=main.select_one('.elementor-widget-image img')
    if w: img=orig(w['src'])
    feats=[]
    for li in pt.select('.elementor-price-table__features-list > li'):
        icon=li.select_one('svg'); ic=' '.join(icon.get('class',[])) if icon else ''
        feats.append({'text':txt(li),'icon':ic})
    # heading-style features use a different icon than the item rows
    from collections import Counter
    cnt=Counter(f['icon'] for f in feats); common=cnt.most_common(1)[0][0] if cnt else ''
    features=[{'text':f['text'],**({'heading':True} if f['icon']!=common else {})} for f in feats]
    d={'kind':kind,'path':f'/{slug}/','wpTitle':title_tag(sp),'pubDate':m['date'],'updatedDate':m['modified'],
       'byline':byline(sp),'categorySlug':m['cats'][0],
       'title':txt(pt.select_one('.elementor-price-table__heading')),
       'subheading':txt(pt.select_one('.elementor-price-table__subheading')),
       'price':txt(pt.select_one('.elementor-price-table__integer-part')),
       'period':txt(pt.select_one('.elementor-price-table__period')),
       'features':features,
       'ribbon':txt(main.select_one('.elementor-ribbon-inner')),
       'imageUrl':img}
    # matrix: text-editor cells after the price table (time deposit)
    cells=[txt(t) for t in main.select('.elementor-widget-text-editor')]
    if cells:
        title,rest=cells[0],cells[1:]
        d['matrix']={'title':title,'columns':rest[:3],'rows':[rest[i:i+3] for i in range(3,len(rest),3)]}
    b=main.select('.elementor-widget-button a')[-1]
    d['back']={'label':txt(b),'href':BACK.get(rel(b['href']),rel(b['href'])),'liveHref':rel(b['href'])}
    d={k:v for k,v in d.items() if v not in (None,'',[])}
    json.dump(d,open(f'{out}/{slug}.json','w'),indent=2,ensure_ascii=False)
    if img: images.add(img)
    print(slug,kind,len(features),'heads',sum(1 for f in features if f.get('heading')),'img',bool(img),'matrix' if 'matrix' in d else '')
open(f'{ROOT}/../products-images.txt','w') if False else None
json.dump(sorted(images),open(os.path.join(os.path.dirname(__file__),'../product-images.json'),'w'),indent=1)
