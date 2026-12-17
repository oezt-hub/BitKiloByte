import asyncio, json, re
from playwright.async_api import async_playwright
ROOT="file:///home/claude/plattform/dist/github/index.html"
JS=r"""(() => { const A=document.querySelector('section[id$="-A"]');
 const tasks=A?[...A.querySelectorAll('.task')]:[];
 const pfl=tasks.filter(t=>!t.closest('details.more') && !t.closest('[id$="-U"]'));
 const ue=A?A.querySelectorAll('[id$="-U"] ~ .task, [id$="-U"] + .task').length:0;
 const I=document.querySelector('section[id$="-I"]');
 let infoW=0, hiddenW=0;
 if(I){ const c=I.cloneNode(true); c.querySelectorAll('details.more').forEach(d=>{hiddenW+=d.textContent.split(/\s+/).filter(Boolean).length; d.remove();});
   infoW=c.textContent.split(/\s+/).filter(Boolean).length; }
 const p=(A&&A.querySelector('p:not(.tier-note)'))?[...A.querySelectorAll('p')].map(x=>x.textContent).find(x=>/Ihr Pfad/.test(x))||'':'';
 const m=p.match(/(\d+) Aufgaben, ca\. (\d+) Minuten/);
 const bon=A?[...A.querySelectorAll('details.more > summary')].map(s=>s.textContent).join(' | '):'';
 return { n: m?+m[1]:pfl.length, min: m?+m[2]:0, bonus: bon, mehrLesen: I?I.querySelectorAll('details.more').length:0,
   mehrUeben: !!document.querySelector('[id$="-U"]'), infoW, hiddenW }; })()"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--allow-file-access-from-files"])
        pg=await b.new_page(viewport={"width":1536,"height":864})
        await pg.goto(ROOT+"#karte"); await pg.wait_for_timeout(500)
        ids=await pg.evaluate("(()=>{const o=[];COURSE.halbjahre.forEach(h=>h.reihen.forEach(r=>r.blaetter.forEach(x=>o.push(x))));return o})()")
        out={}
        for sid in ids:
            for n in (1,2,3):
              for u in (1,2,3):
                await pg.evaluate(f"localStorage.setItem('wi-plattform-v1', JSON.stringify({{p:{{n:{n},s:2,u:{u},d:90,t:false}},b:{{}},k:'WG12a'}}))")
                await pg.goto(ROOT+"#"+sid); await pg.reload(); await pg.wait_for_timeout(250)
                out[f"{sid}|{n}|{u}"]=await pg.evaluate(JS)
        json.dump({"ids":ids,"r":out},open("/tmp/umfang_all.json","w"),ensure_ascii=False,indent=0)
        await b.close()
asyncio.run(main())
