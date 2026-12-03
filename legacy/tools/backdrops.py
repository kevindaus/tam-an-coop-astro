import sys,os,re,json,glob
sys.path.insert(0,os.path.dirname(__file__))
from common import *
meta=posts_meta()
have={os.path.basename(x) for x in glob.glob(f'{ROOT}/src/assets/**/*',recursive=True)}
for f in sorted(glob.glob(f'{ROOT}/src/content/products/*.json')):
    slug=os.path.basename(f)[:-5]; css=open(f"{ROOT}/legacy/css/post-{meta[slug]['id']}.css").read()
    m=re.findall(r'background-image:url\("([^"]+)"\)',css)
    d=json.load(open(f)); d.pop('backdrop',None)
    if m:
        u=m[0]; n=re.sub(r'.*/uploads/','',u).replace('/','-')
        d['backdrop']=u
        print(slug,u.split('/')[-1],'HAVE' if n in have else 'MISSING')
    json.dump(d,open(f,'w'),indent=2,ensure_ascii=False)
