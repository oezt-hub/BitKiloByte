# Lädt jede Seite der Plattform und meldet JavaScript-Fehler
import asyncio, json, sys
from playwright.async_api import async_playwright
ROOT = sys.argv[1] if len(sys.argv) > 1 else "file:///home/claude/plattform/src/index.html"
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width": 1280, "height": 900})
        errs = []
        pg.on("pageerror", lambda e: errs.append(("pageerror", str(e))))
        pg.on("console", lambda m: errs.append(("console", m.text)) if m.type == "error" else None)
        await pg.goto(ROOT + "#karte"); await pg.wait_for_timeout(300)
        ids = await pg.evaluate("Object.keys(window.COURSE.blaetter)")
        await pg.evaluate("localStorage.setItem('wi-plattform-v1', JSON.stringify({p:{n:2,s:2,u:2,t:true},b:{}})); 1")
        res = {}
        for combo in [(2, 2, 2), (1, 1, 1), (3, 3, 3)]:
            await pg.evaluate(f"localStorage.setItem('wi-plattform-v1', JSON.stringify({{p:{{n:{combo[0]},s:{combo[1]},u:{combo[2]},d:{90 if combo[0]!=1 else 45},t:true}},b:{{}}}})); 1")
            await pg.goto(ROOT + "#karte"); await pg.wait_for_timeout(150)
            for sid in ids:
                n0 = len(errs)
                await pg.evaluate(f"location.hash = '#{sid}'; 1"); await pg.wait_for_timeout(60)
                info = await pg.evaluate("""(() => ({ h1: (document.querySelector('h1')||{}).textContent, tasks: document.querySelectorAll('.task').length,
                    items: document.querySelectorAll('.item').length, sql: document.querySelectorAll('.sql-in').length, figs: document.querySelectorAll('figure.fig').length,
                    quiz: document.querySelectorAll('.qitem').length, aids: document.querySelectorAll('.aid').length, banner: !!document.querySelector('.ls-banner') }))()""")
                if combo == (2, 2, 2): res[sid] = info
                if len(errs) > n0: print(combo, sid, errs[n0:])
        for route in ["#sql", "#test", "#bilder", "#glossar", "#downloads", "#einstellungen", "#plan", "#wheresoft", "#klausur"]:
            n0 = len(errs); await pg.evaluate(f"location.hash = '{route}'; 1"); await pg.wait_for_timeout(200)
            if len(errs) > n0: print(route, errs[n0:])
        for sid, v in res.items(): print(f"{sid:16} tasks {v['tasks']:2} items {v['items']:3} sql {v['sql']:2} figs {v['figs']:2} quiz {v['quiz']} aids {v['aids']} banner {v['banner']}")
        print("Fehler gesamt:", len(errs))
        await b.close()
asyncio.run(main())
