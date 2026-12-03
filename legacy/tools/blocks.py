# Generic Elementor -> block list. Verbatim text; sanitised rich HTML for text-editor widgets.
import sys,os,re,json
sys.path.insert(0,os.path.dirname(__file__))
from common import *
from bs4 import BeautifulSoup
KEEP={'p','br','strong','b','em','i','u','a','ul','ol','li','h2','h3','h4','h5','h6','span'}
def clean_html(el):
    el=BeautifulSoup(el.decode_contents(),'html.parser')
    for s in el.find_all(['script','style','svg','img','iframe']): s.decompose()
    # Text pasted from Facebook arrives as nested <div>s, one per line: a div with no block children becomes a <p>.
    for d in el.find_all('div'):
        if not d.find(['div','p','ul','ol','h2','h3','h4','h5','h6']) and not d.find_parent('p'): d.name='p'
    for t in el.find_all(True):
        if t.name not in KEEP: t.unwrap(); continue
        href=t.get('href') if t.name=='a' else None
        t.attrs={}
        if href: t['href']=rel(href)
    for t in el.find_all('span'): t.unwrap()
    h=str(el).replace('​','').replace('\xa0',' ')
    h=re.sub(r'[ \t\r\n]+',' ',h).strip()
    h=re.sub(r'<p>\s*</p>','',h)
    return h
def bg_of(css,did):
    m=re.findall(r'elementor-element-'+did+r'(?::not\([^)]*\))?(?:,[^{]*)?\{[^}]*?background-color:([^;}]+)',css)
    return m[-1].strip() if m else None
def extract(slug,css=''):
    sp=soup(slug); main=sp.select_one('main')
    root=main.select_one('[data-elementor-type="wp-post"],[data-elementor-type="wp-page"]') or main
    blocks=[]; images=[]
    def widget(c):
        cls=c.get('class',[]); w=[x for x in cls if x.startswith('elementor-widget-') and x!='elementor-widget'][0][17:]
        if w=='heading':
            h=c.select_one('.elementor-heading-title'); return {'type':'heading','level':h.name if h.name.startswith('h') else 'p','text':txt(h)}
        if w=='image':
            im=c.select_one('img');
            if not im: return None
            src=orig(im['src']); a=c.select_one('a')
            if re.search(r'line-divider|lINE-divider',src,re.I): return {'type':'divider','src':src}
            images.append(src); return {'type':'image','src':src,**({'href':rel(a['href'])} if a else {})}
        if w=='text-editor':
            h=clean_html(c.select_one('.elementor-widget-container') or c); return {'type':'text','html':h} if h else None
        if w=='icon-box':
            return {'type':'iconBox','title':txt(c.select_one('.elementor-icon-box-title')),'text':txt(c.select_one('.elementor-icon-box-description')),'icon':' '.join((c.select_one('svg') or {}).get('class',[])) if c.select_one('svg') else '',**({'stacked':True} if 'elementor-view-stacked' in c.get('class',[]) else {})}
        if w=='button':
            a=c.select_one('a'); return {'type':'button','label':txt(a),'href':rel(a.get('href'))} if a else None
        if w=='google_maps':
            f=c.select_one('iframe'); return {'type':'map','src':f['src'],'title':f.get('title') or f.get('aria-label') or ''}
        if w=='video':
            return {'type':'video','settings':c.get('data-settings','')}
        if w in('spacer','divider','icon'): return None
        if w=='image-gallery' or w=='gallery' or w=='image-carousel':
            srcs=[orig(i['src']) for i in c.select('img')] or [orig(a['href']) for a in c.select('a.e-gallery-item[href]')]; images.extend(srcs); return {'type':'gallery','srcs':srcs}  # Pro gallery: <a href> tiles, no <img>
        return {'type':'unknown','widget':w,'text':txt(c)}
    def walk(el,in_row=False):
        out=[]
        for c in el.find_all(recursive=False):
            cls=c.get('class',[])
            if 'e-con' in cls:
                did=c.get('data-id'); kids=[k for k in c.find_all(recursive=False)]
                inner=c.select_one(':scope > .e-con-inner'); 
                kids=inner.find_all(recursive=False) if inner else kids
                dirn=re.findall(r'elementor-element-'+did+r'\{[^}]*--flex-direction:(\w+)',css)
                child_cons=[k for k in kids if 'e-con' in k.get('class',[])]
                if dirn and dirn[0]=='row' and child_cons and len(child_cons)==len(kids):
                    cells=[]
                    for k in child_cons:
                        sub=[]
                        for b in walk(k,True): sub.append(b)
                        texts=[b for b in sub if b and b['type']=='text']
                        wnode=k.select_one('.elementor-widget-text-editor'); wt=None
                        if wnode is not None:
                            r=re.findall(r'elementor-element-'+wnode.get('data-id')+r'[^{]*\{[^}]*?font-weight:(\w+)',css)
                            wt={'bold':'700','normal':'400'}.get(r[0],r[0]) if r else None
                        cells.append({'html':' '.join(b['html'] for b in texts),'bg':bg_of(css,k.get('data-id')),**({'weight':int(wt)} if wt else {})} if texts else {'blocks':sub})
                    if all('html' in x for x in cells): out.append({'type':'row','cells':cells})
                    else: out.append({'type':'columns','cols':[x['blocks'] if 'blocks' in x else [{'type':'text','html':x['html']}] for x in cells]})
                else:
                    out.extend(walk(inner or c,in_row))
            elif 'elementor-widget' in cls:
                b=widget(c)
                if b: out.append(b)
            else: out.extend(walk(c,in_row))
        return out
    blocks=walk(root)
    return blocks,images
if __name__=='__main__':
    css=open(sys.argv[2]).read() if len(sys.argv)>2 else ''
    b,i=extract(sys.argv[1],css); print(json.dumps(b,indent=1,ensure_ascii=False)[:6000])
