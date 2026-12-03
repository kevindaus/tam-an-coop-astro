import sys,os,re,json,subprocess,time
sys.path.insert(0,os.path.dirname(__file__))
from common import *
from blocks import extract
PAL={'1':'#2872fa','2':'#1559ed','3':'#3A4F66','4':'#192a3d','5':'#e1e8ed','6':'#f2f5f7','7':'#FAFBFC','8':'#ffffff'}
KIT={'primary':'#323335','secondary':'#F98F07','text':'#7A7A7A','accent':'#37ACEC','882393e':'#F5FAFB','bc42885':'#FAFBFC','cb71569':'#1155D1','d779e6e':'#000000','3201717':'#0143BB'}
def color(v):
    if not v: return None
    m=re.search(r'blocksy_palette_(\d)',v)
    if m: return PAL[m.group(1)]
    m=re.search(r'--e-global-color-([\w]+)',v)
    if m: return KIT.get(m.group(1))
    return v
def fix_href(h):
    if not h: return h
    h=re.sub(r'^/product-services-2(__trashed)?/(?=[a-z])','/',h)
    return h
KIND={'member-benefits':'benefit','allied-businesses':'allied','branch':'branch','news-post':'news'}
if __name__=='__main__':
    meta=posts_meta()
    want=set(sys.argv[1].split(','))
    out=f'{ROOT}/src/content/posts'; os.makedirs(out,exist_ok=True)
    allimgs=set()
    for slug,m in meta.items():
        kind=KIND.get(m['cats'][0])
        if kind not in want: continue
        cssf=f"{ROOT}/legacy/css/post-{m['id']}.css"
        if not os.path.exists(cssf):
            subprocess.run(['curl','-sS','-A','Mozilla/5.0','-o',cssf,f"https://tam-an.coop/wp-content/uploads/elementor/css/post-{m['id']}.css"]); time.sleep(1)
        css=open(cssf).read()
        blocks,imgs=extract(slug,css)
        def fx(b):
            if b.get('type')=='button':
                b['liveHref']=b['href']; b['href']=fix_href(b['href'])
                if b['href']==b['liveHref']: del b['liveHref']
            if b.get('type')=='row':
                for c in b['cells']:
                    c['bg']=color(c.get('bg'))
                    if not c['bg']: del c['bg']
            if b.get('type')=='columns':
                for col in b['cols']:
                    for x in col: fx(x)
            return b
        blocks=[fx(b) for b in blocks]
        import glob as G
        have={os.path.basename(x) for x in G.glob(f'{ROOT}/src/assets/**/*',recursive=True)}
        fn=lambda u: re.sub(r'.*/uploads/','',u).replace('/','-')
        broken=[b['src'] for b in blocks if b['type']=='image' and fn(b['src']) not in have]
        blocks=[b for b in blocks if not (b['type']=='image' and b['src'] in broken)]
        sp=soup(slug)
        d={'kind':kind,'path':f'/{slug}/','wpTitle':title_tag(sp),**({'heroTitle':txt(sp.select_one('h1.page-title'))} if sp.select_one('h1.page-title') else {}),'pubDate':m['date'],'updatedDate':m['modified'],'byline':byline(sp),'categorySlug':m['cats'][0],'blocks':blocks,**({'brokenImagesOnLive':broken} if broken else {})}
        unk=[b for b in blocks if b['type']=='unknown']  # reported below, never written (e.g. share-buttons: not content)
        d['blocks']=[b for b in blocks if b['type']!='unknown']
        json.dump(d,open(f'{out}/{slug}.json','w'),indent=1,ensure_ascii=False)
        allimgs.update(imgs)
        print(slug,kind,len(blocks),'imgs',len(imgs),'UNKNOWN '+str([u['widget'] for u in unk]) if unk else '')
    json.dump(sorted(allimgs),open(os.path.join(os.path.dirname(__file__),f'../imgs-{sys.argv[1].replace(",","-")}.json'),'w'),indent=1)
