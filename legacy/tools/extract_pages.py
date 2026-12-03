import sys,os,re,json,subprocess,time
sys.path.insert(0,os.path.dirname(__file__))
from common import *
from blocks import extract
from extract_posts import color, fix_href
pages={re.sub(r'^https://tam-an\.coop/|/$','',p['link']):p for p in json.load(open(f'{ROOT}/legacy/pages/pages-1.json'))}
out=f'{ROOT}/src/content/pages'; os.makedirs(out,exist_ok=True)
allimgs=set()
for slug in sys.argv[1].split(','):
    p=pages[slug]
    cssf=f"{ROOT}/legacy/css/post-{p['id']}.css"
    if not os.path.exists(cssf):
        subprocess.run(['curl','-sS','-A','Mozilla/5.0','-o',cssf,f"https://tam-an.coop/wp-content/uploads/elementor/css/post-{p['id']}.css"]); time.sleep(1)
    css=open(cssf).read()
    blocks,imgs=extract(slug.split('/')[-1] if os.path.exists(f'{ROOT}/legacy/raw/{slug.split("/")[-1]}.html') else slug.replace('/','-'),css)
    def fx(b):
        if b.get('type') in('button','image') and b.get('href'):
            n=fix_href(b['href'])
            if n!=b['href']: b['liveHref']=b['href']; b['href']=n
        if b.get('type')=='row':
            for c in b['cells']:
                c['bg']=color(c.get('bg'))
                if not c['bg']: del c['bg']
        if b.get('type')=='columns':
            for col in b['cols']:
                for x in col: fx(x)
        return b
    blocks=[fx(b) for b in blocks]
    sp=soup(slug.split('/')[-1])
    d={'path':f'/{slug}/','wpTitle':title_tag(sp),'pubDate':p['date'],'updatedDate':p['modified'],'blocks':blocks}
    json.dump(d,open(f'{out}/{slug.replace("/","--")}.json','w'),indent=1,ensure_ascii=False)
    allimgs.update(imgs)
    print(slug,len(blocks),[b['type'] for b in blocks])
json.dump(sorted(allimgs),open(os.path.join(os.path.dirname(__file__),'../imgs-pages.json'),'w'),indent=1)
