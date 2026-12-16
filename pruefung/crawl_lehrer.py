import asyncio, json, re, sys, os
from urllib.parse import unquote
from playwright.async_api import async_playwright
DIST="/home/claude/plattform/dist/github"; ROOT="file://"+DIST+"/index.html"
SUS = r"""(() => {
  document.querySelectorAll('details').forEach(d=>d.open=true);
  const t = document.body.innerText;
  const pats = {undefined:/\bundefined\b/, NaN:/\bNaN\b/, obj:/\[object /, nullw:/(^|[\s:(])null([\s.,)]|$)/m, todo:/\b(TODO|FIXME|XXX)\b/, md:/\*\*|(^|\s)__\w|\\n|&amp;|&lt;|&gt;|&quot;|&#/, platz:/\{\{|\}\}|\{\d{4}\}|\$\{/, leer:/\(\s*\)/};
  const hits = {}; for (const [k,re] of Object.entries(pats)) { const m = t.match(re); if (m) { const i = t.indexOf(m[0]); hits[k] = t.slice(Math.max(0,i-50), i+50).replace(/\n/g,' ⏎ '); } }
  const links = [...document.querySelectorAll('a[href]')].map(a=>({h:a.getAttribute('href'), t:(a.innerText||a.getAttribute('aria-label')||'').trim().slice(0,40), act:a.dataset.act||'', dl:a.hasAttribute('download')}));
  const imgs = [...document.querySelectorAll('img')].filter(i=>i.complete && i.naturalWidth===0 && i.getAttribute('src')).map(i=>i.getAttribute('src'));
  const ids = {}; document.querySelectorAll('[id]').forEach(e=>{ids[e.id]=(ids[e.id]||0)+1}); const dup = Object.keys(ids).filter(k=>ids[k]>1);
  const emptyBtn = [...document.querySelectorAll('button, a.btn, a.iconbtn')].filter(b=>!(b.innerText||'').trim() && !b.getAttribute('aria-label') && !b.title && b.offsetParent).map(b=>b.outerHTML.slice(0,80));
  const acts = [...new Set([...document.querySelectorAll('[data-act]')].map(e=>e.dataset.act))];
  return {hits, links, imgs, dup, emptyBtn, acts, len: t.length};
})()"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--allow-file-access-from-files"])
        ctx=await b.new_context(viewport={"width":1536,"height":900}, accept_downloads=True)
        pg=await ctx.new_page(); errs=[]; cur={"r":""}
        pg.on("pageerror", lambda e: errs.append((cur["r"], str(e)[:200])))
        pg.on("console", lambda m: errs.append((cur["r"], "console: "+m.text[:200])) if m.type=="error" else None)
        pg.on("dialog", lambda d: asyncio.ensure_future(d.dismiss()))
        await pg.goto(ROOT+"#karte"); await pg.wait_for_timeout(500)
        C=await pg.evaluate("({ids:Object.keys(COURSE.blaetter), reihen:[].concat(...COURSE.halbjahre.map(h=>h.reihen.map(r=>r.id)))})")
        routes=["karte","einstellungen","wheresoft","bilder","glossar","downloads","sql","plan","test","klausur"]+["wiederholen?r="+r for r in C["reihen"]]+C["ids"]+["test?b="+C["ids"][0],"klausur?b="+C["ids"][0]]
        out={}
        for t in (True, False):
            for prof in ([(2,2,2,90)] if not t else [(2,2,2,90),(1,1,3,45)]):
                n,s,u,d=prof
                for r in routes:
                    if not t and r not in ("karte","einstellungen","plan","test")+tuple(C["ids"][:3]): continue
                    cur["r"]=f"{'LK' if t else 'SuS'}{prof}:{r}"
                    await pg.evaluate(f"localStorage.clear(); localStorage.setItem('wi-plattform-v1', JSON.stringify({{p:{{n:{n},s:{s},u:{u},d:{d},t:{str(t).lower()}}},b:{{}},k:'WG12a',ui:{{guide:1}}}}))")
                    await pg.goto(ROOT+"#"+r); await pg.reload(); await pg.wait_for_timeout(350)
                    out[cur["r"]]=await pg.evaluate(SUS)
        json.dump({"out":out,"errs":errs,"ids":C["ids"]},open("/tmp/crawl_lehrer.json","w"),ensure_ascii=False)
        await b.close()
asyncio.run(main())
