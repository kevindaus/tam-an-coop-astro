import sys,re,html
from html.parser import HTMLParser
s=open(sys.argv[1],encoding='utf-8',errors='ignore').read()
m=re.search(r'<main.*?</main>',s,re.S); s=m.group(0)
s=re.sub(r'<(script|style|noscript)[^>]*>.*?</\1>','',s,flags=re.S)
class P(HTMLParser):
    def __init__(s):super().__init__();s.d=0;s.out=[];s.buf=''
    def flush(s):
        t=re.sub(r'\s+',' ',s.buf).strip()
        if t:s.out.append('  '*min(s.d,30)+'"'+t+'"')
        s.buf=''
    def handle_starttag(s,t,a):
        a=dict(a)
        if t in('br','img','input','hr','source','meta','link'):
            if t=='img':s.flush();s.out.append('  '*s.d+f"[img {a.get('src','')} alt={a.get('alt','')!r} {a.get('width','')}x{a.get('height','')}]")
            if t=='br':s.buf+=' / '
            return
        s.flush()
        cls=a.get('class','');w=re.search(r'elementor-widget-([\w-]+)',cls)
        tag=None
        if w:tag='W:'+w.group(1)
        if t in('h1','h2','h3','h4','h5','h6','p','li','a','button','figcaption','blockquote','form','iframe','label','select','textarea','span') or tag:
            extra=''
            if t=='a':extra=' -> '+a.get('href','')
            if t=='iframe':extra=' '+a.get('src','')
            st=a.get('style','')
            if 'background-image' in st: extra+=' BG:'+re.search(r'url\(([^)]*)\)',st).group(1)
            dbg=re.search(r'data-settings="([^"]*background_slideshow[^"]*)"',str(a))
            s.out.append('  '*min(s.d,30)+'<'+t+(' '+tag if tag else '')+extra+'>')
        if 'data-settings' in a and 'background' in a['data-settings']:
            s.out.append('  '*min(s.d,30)+'{bg-settings '+html.unescape(a['data-settings'])[:300]+'}')
        s.d+=1
    def handle_endtag(s,t):
        if t in('br','img','input','hr','source'):return
        s.flush();s.d=max(0,s.d-1)
    def handle_data(s,d):s.buf+=d
p=P();p.feed(s);p.flush()
# collapse: drop lines that are only structural tags without content? keep all
print('\n'.join(l for l in p.out))
