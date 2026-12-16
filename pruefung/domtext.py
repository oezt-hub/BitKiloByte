import asyncio, json, re, sys
from playwright.async_api import async_playwright
ROOT="file:///home/claude/plattform/dist/github/index.html"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--allow-file-access-from-files"])
        pg=await b.new_page(viewport={"width":1536,"height":900})
        await pg.goto(ROOT+"#karte"); await pg.wait_for_timeout(400)
        ids=await pg.evaluate("Object.keys(COURSE.blaetter)")
        out={}
        for t in (True,):
          for s in (1,2):
            for n in (1,2,3):
              for sid in ids:
                await pg.evaluate(f"localStorage.clear(); localStorage.setItem('wi-plattform-v1', JSON.stringify({{p:{{n:{n},s:{s},u:3,d:90,t:{str(t).lower()}}},b:{{}},k:'WG12a',ui:{{guide:1}}}}))")
                await pg.goto(ROOT+"#"+sid); await pg.reload(); await pg.wait_for_timeout(220)
                txt=await pg.evaluate("""(()=>{document.querySelectorAll('details').forEach(d=>d.open=true);
                  const m=document.querySelector('main'); const c=m.cloneNode(true); c.querySelectorAll('pre, code, .code, svg, textarea, input, .pid, .toc').forEach(e=>e.remove()); return c.innerText;})()""")
                out[f"{sid}|n{n}|s{s}"]=txt
        json.dump(out,open("/tmp/sp/dom.json","w"),ensure_ascii=False)
        await b.close()
asyncio.run(main())
