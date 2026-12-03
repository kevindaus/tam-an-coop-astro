# /contact_us2/ branch directory → src/data/branch-directory.json (verbatim: province, name, address, photo, matched post).
import sys,os,re,json,glob,unicodedata
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT
from bs4 import BeautifulSoup
sp=BeautifulSoup(open(f'{ROOT}/legacy/raw/contact_us2.html',encoding='utf-8').read(),'html.parser')
main=sp.select_one('main') or sp
norm=lambda s: re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower())
posts={}
for f in glob.glob(f'{ROOT}/src/content/posts/*.json'):
    d=json.load(open(f))
    if d['kind']=='branch': posts[d['path']]=d['wpTitle'].replace(' – TAM-AN BMPC','')
mapsrc=main.select_one('iframe[src*="google.com/maps/d/"]')['src']
out={'map':mapsrc,'intro':None,'headOffice':None,'provinces':[]}
# Directory name → branch post, where the names differ (each pair confirmed by comparing the two addresses, 2026-12-03).
ALIAS={'Cabanatuan City Branch':'/cabanatuan-nueva-ecija-branch/','Bambang Branch 2 (NVAT)':'/bambang-branch-2/',
 'Dupax Del Norte Branch':'/dupax-norte-branch/','Dupax Del Sur Branch':'/dupax-sur-branch/','Santa Fe Branch':'/sta-fe-branch/',
 'Solano Branch':'/solano-nueva-vizcaya-branch/','Cabarrroguis Branch':'/cabarroguis-branch/','Naguilian La Union Branch':'/naguillian-branch/',
 'San Fernando City La Union Branch':'/san-fernando-branch/','Buguias Branch 1':'/abatan-buguias-benguet-branch/','Buguias Branch 2':'/buguias-2-benguet-branch/',
 'Urdaneta City Branch':'/urdaneta-branch/','Tabuk City Branches':'/tabuk-branch/','Tuguegarao City Branch':'/tuguegarao-branch/',
 'Ilagan City Branch':'/ilagan-branch/','Naguilian Isabela Branch':'/naguilian-branch/','Santiago City Branch 1':'/santiago-branch/',
 'Cabatuan Branch':'/cabatuan-branch/'}
prov=None
widgets=main.select('.elementor-widget')
for i,w in enumerate(widgets):
    cls=' '.join(w.get('class',[]))
    if 'elementor-widget-heading' in cls:
        h=w.find(['h2','h4']); t=h.get_text(' ',strip=True)
        if h.name=='h2' and t.endswith('BRANCHES') and t!='TAM-AN BMPC BRANCHES':
            prov={'heading':t,'name':t.replace(' BRANCHES','').title(),'branches':[]}; out['provinces'].append(prov); continue
        if h.name=='h4':
            # image = nearest previous image widget, address = next text-editor
            img=None
            for j in range(i-1,max(i-3,-1),-1):
                im=widgets[j].find('img')
                if im: img=re.sub(r'-\d+x\d+(?=\.\w+$)','',im['src']); break
            addr=None
            for j in range(i+1,min(i+3,len(widgets))):
                if 'elementor-widget-text-editor' in ' '.join(widgets[j].get('class',[])): addr=widgets[j].get_text(' ',strip=True); break
            entry={'name':t,'address':addr,'image':img}
            if ' '.join(t.split())=='BUSINESS OPERATIONS HEAD OFFICE': entry['name']=' '.join(t.split()); out['headOffice']=entry; continue
            if prov is None: continue
            # match a branch post by name
            nt=norm(t)
            cand=[ALIAS[t]] if t in ALIAS else ([p for p,title in posts.items() if norm(title)==nt] or [p for p,title in posts.items() if nt and (nt in norm(title) or norm(title) in nt)])
            entry['path']=cand[0] if len(cand)==1 else None
            if len(cand)>1: entry['ambiguous']=cand
            prov['branches'].append(entry)
    elif 'elementor-widget-text-editor' in cls and out['intro'] is None:
        out['intro']=w.get_text(' ',strip=True)
json.dump(out,open(f'{ROOT}/src/data/branch-directory.json','w'),indent=1,ensure_ascii=False)
n=sum(len(p['branches']) for p in out['provinces']); m=sum(1 for p in out['provinces'] for b in p['branches'] if b.get('path'))
print('provinces',len(out['provinces']),'branches',n,'matched',m)
for p in out['provinces']:
    for b in p['branches']:
        if not b.get('path'): print('UNMATCHED',p['name'],'|',b['name'],b.get('ambiguous',''))
used={b['path'] for p in out['provinces'] for b in p['branches'] if b.get('path')}
for p,t in posts.items():
    if p not in used: print('POST NOT IN DIRECTORY',p,t)
