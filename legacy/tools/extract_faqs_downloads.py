# /faqs/ accordion → src/data/faqs.json ; /downloadables/ → src/data/downloadables.json (verbatim, sanitised HTML).
import sys,os,re,json
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT
from bs4 import BeautifulSoup
KEEP={'p','ul','ol','li','strong','em','b','i','a','br'}
def clean(el):
    for t in el.find_all(True):
        if t.name not in KEEP: t.unwrap(); continue
        t.attrs={k:v for k,v in t.attrs.items() if t.name=='a' and k=='href'}
    h=str(el.decode_contents()).strip()
    h=re.sub(r'\s+',' ',h).replace('<p> </p>','').replace('<p></p>','')
    return h
def page(slug):
    sp=BeautifulSoup(open(f'{ROOT}/legacy/raw/{slug}.html',encoding='utf-8').read(),'html.parser')
    return sp.select_one('main') or sp
m=page('faqs')
items=[]
for det in m.select('.elementor-widget-n-accordion details'):
    q=det.find('summary').get_text(' ',strip=True)
    body=det.find(class_='e-con') or det
    parts=[]
    for te in body.select('.elementor-widget-text-editor .elementor-widget-container, .elementor-widget-text-editor'):
        if te.find_parent(class_='elementor-widget-text-editor') and te.get('class') and 'elementor-widget-text-editor' in te.get('class'): continue
        parts.append(clean(BeautifulSoup(str(te),'html.parser').find()))
    heads=[h.get_text(' ',strip=True) for h in body.select('.elementor-widget-heading')]
    imgs=[re.sub(r'-\d+x\d+(?=\.\w+$)','',i['src']) for i in body.find_all('img')]
    items.append({'q':q,'innerHeadings':heads,'html':'\n'.join(p for p in parts if p),'images':imgs})
intro=[h.get_text(' ',strip=True) for h in m.select('.elementor-widget-heading h2, .elementor-widget-animated-headline')][:3]
json.dump({'intro':intro,'items':items},open(f'{ROOT}/src/data/faqs.json','w'),indent=1,ensure_ascii=False)
print('faqs',len(items)); [print(' -',i['q'],'|',i['innerHeadings'],'| imgs',len(i['images']),'| chars',len(i['html'])) for i in items]
m=page('downloadables')
dl=[];ws=m.select('.elementor-widget')
for i,w in enumerate(ws):
    if 'elementor-widget-image' in ' '.join(w['class']):
        a=w.find('a'); img=w.find('img')
        label=None
        for j in range(i+1,min(i+3,len(ws))):
            if 'elementor-widget-text-editor' in ' '.join(ws[j]['class']): label=ws[j].get_text(' ',strip=True); break
        dl.append({'label':label,'href':a['href'] if a else None,'image':re.sub(r'-\d+x\d+(?=\.\w+$)','',img['src'])})
json.dump(dl,open(f'{ROOT}/src/data/downloadables.json','w'),indent=1,ensure_ascii=False)
print('downloads',len(dl)); [print(' -',d['label'],'|',d['href']) for d in dl]
