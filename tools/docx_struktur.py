import docx, sys, re
from docx.oxml.ns import qn
def text(el): return ''.join(t.text or '' for t in el.iter(qn('w:t')))
def style(el):
    ppr=el.find(qn('w:pPr')); st=ppr.find(qn('w:pStyle')) if ppr is not None else None
    return st.get(qn('w:val')) if st is not None else ''
def shd(el):
    for s in el.iter(qn('w:shd')):
        f=s.get(qn('w:fill'))
        if f and f not in ('auto','FFFFFF'): return f
    return ''
def fonts(el):
    fs=set()
    for r in el.iter(qn('w:rFonts')):
        v=r.get(qn('w:ascii'))
        if v: fs.add(v)
    return ','.join(sorted(fs))
def bold(el):
    return 'B' if el.find('.//'+qn('w:b')) is not None else ''
def inspect(path, sid, maxn=400):
    d=docx.Document(path); kids=list(d.element.body)
    start=None
    for i,el in enumerate(kids):
        if re.search(r'Material %s\b'%re.escape(sid), text(el)) or (sid.startswith('L:') and text(el).startswith('Lösung: '+sid[2:])): start=i-1 if not sid.startswith('L:') else i; break
    if start is None: print('nicht gefunden'); return
    n=0
    for el in kids[start:]:
        tag=el.tag.split('}')[1]
        if tag=='p':
            t=text(el); img='IMG' if el.find('.//'+qn('w:drawing')) is not None else ''
            if not t.strip() and not img: continue
            print(f"P {style(el)[:10]:10} {shd(el):6} {fonts(el)[:18]:18} {bold(el)} {img} | {t[:110]}")
        elif tag=='tbl':
            rows=el.findall(qn('w:tr'))
            cells=[c for r in rows for c in r.findall(qn('w:tc'))]
            print(f"T {len(rows)}x{len(rows[0].findall(qn('w:tc'))) if rows else 0} fill={shd(el)} font={fonts(el)[:18]} | "+' || '.join(text(c)[:40] for c in cells[:4]).replace('\n',' '))
        n+=1
        if n>maxn: break
        if tag=='p' and el.find(qn('w:pPr')) is not None and el.find(qn('w:pPr')).find(qn('w:sectPr')) is not None: break
inspect(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv)>3 else 400)
