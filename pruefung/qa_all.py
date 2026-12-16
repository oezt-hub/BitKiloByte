import asyncio, json, re
from playwright.async_api import async_playwright
ROOT="file:///home/claude/plattform/dist/github/index.html"
JS = r"""(() => {
  const vis = el => { let t=''; const walk = n => { if (n.nodeType===3) { t += n.textContent + ' '; return; } if (n.nodeType!==1) return;
      const cs = getComputedStyle(n); if (cs.display==='none' || n.hidden) return;
      if (n.tagName==='DETAILS' && !n.open) { const s=n.querySelector(':scope > summary'); if (s) walk(s); return; }
      if (n.classList && (n.classList.contains('pid') || n.classList.contains('toc'))) return;
      for (const c of n.childNodes) walk(c); }; walk(el); return t; };
  const words = s => (s.match(/[A-Za-zÄÖÜäöüß0-9][\wÄÖÜäöüß\-]*/g)||[]).length;
  const body = document.querySelector('.sheet-body') || document.querySelector('main');
  const all = document.body.innerText + ' ' + document.body.textContent;
  const A = document.querySelector('section[id$="-A"]');
  const path = (A && A.querySelector('p') || {}).textContent || '';
  const m = path.match(/ca\.\s*(\d+)\s*Min/);
  const erarb = [...document.querySelectorAll('.timeline a')].map(a=>a.textContent).find(t=>/Erarbeitung|Abnahme/.test(t)) || '';
  const em = erarb.match(/(\d+)\s*Min/);
  return { w: words(vis(body)), obj: /\[object Object\]/.test(all), undef: /\bundefined\b/.test(document.body.innerText), pfl: m ? +m[1] : null, erarb: em ? +em[1] : null };
})()"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width":1280,"height":900}); errs=[]
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(ROOT+"#karte"); await pg.wait_for_timeout(300)
        ids = [i for i in (await pg.evaluate("Object.keys(window.COURSE.blaetter)"))]
        res = {}
        for prof,(n,s,u,d) in {"B-einf-90":(1,1,2,90),"S-std-90":(2,2,2,90),"E-fach-90":(3,3,2,90),"B-einf-45":(1,1,2,45)}.items():
            await pg.evaluate(f"localStorage.setItem('wi-plattform-v1', JSON.stringify({{p:{{n:{n},s:{s},u:{u},d:{d},t:false}},b:{{}},k:'WG12a'}}))")
            for sid in ids:
                await pg.goto(ROOT+"#"+sid); await pg.reload(); await pg.wait_for_timeout(250)
                r = await pg.evaluate(JS)
                res.setdefault(sid,{})[prof]=r
        await b.close()
        bad=[]
        for sid,v in res.items():
            line = sid.ljust(10)
            for prof,r in v.items():
                line += f" | {prof} {r['w']:5}W Pfl {r['pfl']}/{r['erarb']}"
                if r['obj'] or r['undef']: bad.append((sid,prof,r))
                if r['pfl'] and r['erarb'] and r['pfl'] > r['erarb']: bad.append((sid,prof,"Pflicht > Zeit"))
            print(line)
        print("PROBLEME:", bad[:20]); print("Fehler:", errs[:5])
asyncio.run(main())
