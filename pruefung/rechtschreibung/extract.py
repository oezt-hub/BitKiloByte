import re, json, sys
from pathlib import Path
ROOT=Path("/home/claude/plattform"); SRC=ROOT/"src"
sys.path.insert(0,str(ROOT))
course=(SRC/"data"/"course.js").read_text(encoding="utf-8")
import subprocess
ids=json.loads(subprocess.run(["node","-e","global.window={};require(process.argv[1]);console.log(JSON.stringify(Object.keys(window.COURSE.blaetter)))",str(SRC/"data"/"course.js")],capture_output=True,text=True).stdout)
def data_file(sid,suf):
    for f in (SRC/"data"/f"{sid}{suf}", SRC/"data"/"auto"/f"{sid}{suf}"):
        if f.exists(): return f
files=[]
for s in ids:
    for suf in (".js",".lk.js"):
        f=data_file(s,suf)
        if f: files.append(f)
files+= [SRC/"data"/x for x in ["course.js","plan.js","didaktik.js","figs.js","klausurpool.js","ueben.js","ergaenzung.js","klausur_vorlage.js","sql_start.js"]]
files+= sorted((SRC/"data"/"sprache").glob("*.js"))
files+= [SRC/"js"/x for x in ["app.js","klausur.js","sql.js","scorm.js"]]
def literals(src):
    out=[]; i=0; n=len(src); prev=''
    while i<n:
        c=src[i]
        if c=='/' and i+1<n and src[i+1]=='/':
            j=src.find('\n',i); i=n if j<0 else j; continue
        if c=='/' and i+1<n and src[i+1]=='*':
            j=src.find('*/',i+2); i=n if j<0 else j+2; continue
        if c in '"\'`':
            q=c; j=i+1; buf=[]
            while j<n and src[j]!=q:
                if src[j]=='\\' and j+1<n: buf.append(src[j:j+2]); j+=2; continue
                buf.append(src[j]); j+=1
            out.append((src.count('\n',0,i)+1, ''.join(buf))); i=j+1; prev=q; continue
        if c=='/' and prev in '(,=:[!&|?{};+' :
            j=i+1; cls=False
            while j<n:
                if src[j]=='\\': j+=2; continue
                if src[j]=='[': cls=True
                elif src[j]==']': cls=False
                elif src[j]=='/' and not cls: break
                elif src[j]=='\n': break
                j+=1
            i=j+1; prev='/'; continue
        if not c.isspace(): prev=c
        i+=1
    return out
rows=[]
for f in files:
    src=f.read_text(encoding="utf-8")
    for ln,s in literals(src):
        try: s=json.loads('"'+s.replace('"','\\"').replace("\\'","'")+'"') if '\\' in s else s
        except Exception: pass
        rows.append({"f":str(f.relative_to(ROOT)),"l":ln,"s":s})
json.dump(rows,open("/tmp/sp/strings.json","w"),ensure_ascii=False)
print(len(files),"Dateien,",len(rows),"Zeichenketten")
