import asyncio, json, re, os
from urllib.parse import unquote
from playwright.async_api import async_playwright
DIST="/home/claude/plattform/dist/github"; ROOT="file://"+DIST+"/index.html"
d=json.load(open("/tmp/crawl_lehrer.json")); out=d["out"]; ids=set(d["ids"])
targets={}; ext=set(); dl=set()
for page,v in out.items():
    for L in v["links"]:
        h=L["h"]
        if h.startswith("#"): targets.setdefault(h,set()).add(page.split(":",1)[1])
        elif h.startswith("http"): ext.add(h)
        else: dl.add(h)
print("interne Ziele:",len(targets),"| extern:",len(ext),"| Dateien:",len(dl))
missing=[f for f in dl if not os.path.exists(os.path.join(DIST,unquote(f.split("?")[0].split("#")[0])))]
print("fehlende Dateien:",missing[:20])
print("externe Links:",sorted(ext))
ROUTES={"karte","einstellungen","wheresoft","bilder","glossar","downloads","sql","plan","test","klausur","wiederholen"}
reihen=set(re.findall(r'id: ?"(1[23]\.[12]-[RZ]\d)"',open("/home/claude/plattform/src/data/course.js",encoding="utf-8").read()))
async def main():
    bad=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--allow-file-access-from-files"])
        pg=await b.new_page(viewport={"width":1536,"height":900})
        await pg.goto(ROOT+"#karte"); await pg.wait_for_timeout(300)
        await pg.evaluate("localStorage.clear(); localStorage.setItem('wi-plattform-v1', JSON.stringify({p:{n:2,s:2,u:3,d:90,t:true},b:{},k:'WG12a',ui:{guide:1}}))")
        for h,src in sorted(targets.items()):
            t=unquote(h[1:]); q=""
            if "?" in t: t,q=t.split("?",1)
            if t=="" : continue
            if t in ROUTES:
                if t=="wiederholen" and q and q.split("=")[1] not in reihen: bad.append((h,"unbekannte Reihe",sorted(src)[:2]))
                if t in ("test","klausur") and q and q.split("=")[1] not in ids: bad.append((h,"unbekanntes Blatt",sorted(src)[:2]))
                continue
            m=re.match(r"^(1[23]\.[12]-[A-Z]\d*b?)(?:-(.+))?$",t)
            if not m: bad.append((h,"unbekannte Route",sorted(src)[:2])); continue
            if m.group(1) not in ids: bad.append((h,"Blatt fehlt",sorted(src)[:2])); continue
            if m.group(2):
                await pg.goto(ROOT+"#"+m.group(1)); await pg.wait_for_timeout(120)
                ok=await pg.evaluate(f"(()=>{{document.querySelectorAll('details').forEach(d=>d.open=true); return !!document.getElementById({json.dumps(t)})}})()")
                if not ok: bad.append((h,"Sprungziel fehlt",sorted(src)[:2]))
        await b.close()
    print("Probleme:",len(bad))
    for x in bad[:60]: print("  ",x)
asyncio.run(main())
