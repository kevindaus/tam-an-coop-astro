import sys,os,re,json,glob,subprocess,time
sys.path.insert(0,os.path.dirname(__file__))
from common import *
from extract_posts import color  # palette resolver
def first(css,pat):
    m=re.findall(pat,css); return color(m[-1].strip()) if m else None
meta=posts_meta()
for f in sorted(glob.glob(f'{ROOT}/src/content/products/*.json'))+sorted(glob.glob(f'{ROOT}/src/content/posts/*.json')):
    slug=os.path.basename(f)[:-5]; m=meta[slug]
    cssf=f"{ROOT}/legacy/css/post-{m['id']}.css"
    if not os.path.exists(cssf):
        subprocess.run(['curl','-sS','-A','Mozilla/5.0','-o',cssf,f"https://tam-an.coop/wp-content/uploads/elementor/css/post-{m['id']}.css"]); time.sleep(1)
    css=open(cssf).read()
    a={'header':first(css,r'--e-price-table-header-background-color:([^;}]+)'),
       'button':first(css,r'(?:a\.elementor-button|\.elementor-button)(?::visited)?\{[^}]*?background-color:([^;}]+)'),
       'heading':first(css,r'elementor-heading-title\{[^}]*?color:([^;}]+)'),
       'icon':first(css,r'elementor-view-stacked \.elementor-icon\{[^}]*?background-color:([^;}]+)')}
    a={k:v for k,v in a.items() if v}
    d=json.load(open(f)); d['accent']=a; json.dump(d,open(f,'w'),indent=1,ensure_ascii=False)
    print(slug,a)
