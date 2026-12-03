# Word-level verbatim diff: live <main> text vs built <main> text. Inline tags join without spaces (§16).
import sys,re,html,difflib
from html.parser import HTMLParser
INLINE={'a','span','strong','em','b','i','u','sup','sub','small','mark','abbr','code','label'}
SKIP={'script','style','noscript','svg','template'}
class T(HTMLParser):
    def __init__(s,skip_sr=False):super().__init__();s.out=[];s.skip=0;s.sr=[];s.skip_sr=skip_sr
    def handle_starttag(s,t,a):
        a=dict(a)
        if t in SKIP:s.skip+=1
        if t in('br',):s.out.append(' ');return
        if t in('img','input','hr','meta','link','source'):return
        cls=a.get('class') or ''
        s.sr.append('sr-only' in cls.split() or 'elementor-screen-only' in cls.split() or 'screen-reader-text' in cls.split())
        if t not in INLINE:s.out.append(' ')
    def handle_endtag(s,t):
        if t in SKIP:s.skip-=1
        if t in('br','img','input','hr','meta','link','source'):return
        if s.sr:s.sr.pop()
        if t not in INLINE:s.out.append(' ')
    def handle_data(s,d):
        if s.skip or (self_sr:=any(s.sr)):return
        s.out.append(d)
def words(path):
    s=open(path,encoding='utf-8',errors='ignore').read()
    m=re.search(r'<main.*?</main>',s,re.S); s=m.group(0)
    p=T();p.feed(s)
    t=html.unescape(''.join(p.out)).replace('​','').replace('\xa0',' ')
    return t.split()
a,b=words(sys.argv[1]),words(sys.argv[2])
sm=difflib.SequenceMatcher(None,a,b,autojunk=False)
n=0
for op,i1,i2,j1,j2 in sm.get_opcodes():
    if op=='equal':continue
    n+=1;print(f"{op:8} LIVE: {' '.join(a[i1:i2])[:200]!r}\n         NEW : {' '.join(b[j1:j2])[:200]!r}")
print(f"live words {len(a)} · new words {len(b)} · diffs {n}")
