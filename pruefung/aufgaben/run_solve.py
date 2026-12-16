"""Loest alle Aufgaben eines entpackten Schuelerpakets automatisch.
Aufruf: python3 run_solve.py <Ordner mit entpackten Paketen> 12.1-E07,12.1-E08 right|wrong|solution
  right    = richtige Antworten, erwartet: alles gruen, keine JS-Fehler
  wrong    = typische Fehler, erwartet: fehlerspezifisches Feedback
  solution = ueberall Loesung zeigen, erwartet: niedriger Punktestand
Pakete entpacken: for z in dist/moodle/WI-*.zip; do unzip -q -o $z -d /tmp/pk/$(basename $z .zip | sed s/WI-//); done"""
import asyncio, json, sys, os
HIER = os.path.dirname(os.path.abspath(__file__))
from playwright.async_api import async_playwright
API = open(os.path.join(HIER, "..", "stud_all.py")).read().split('API = """')[1].split('"""')[0]
SOLVE = open(os.path.join(HIER, "solve.js")).read()
async def main(base, sids, mode, niv):
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--allow-file-access-from-files"])
        for sid in sids:
            ctx = await b.new_context(viewport={"width": 1536, "height": 864}); await ctx.add_init_script(API)
            pg = await ctx.new_page(); errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)[:300]))
            await pg.goto(f"file://{base}/{sid}/index.html"); await pg.wait_for_timeout(900)
            await pg.evaluate("document.querySelector('[data-act=tourzu]') && document.querySelector('[data-act=tourzu]').click()")
            if niv:
                await pg.evaluate(f"(()=>{{ S.p.n={niv}; }})()") if False else None
            print("=====", sid, mode)
            print(await pg.evaluate(SOLVE, {"sid": sid, "mode": mode}))
            await pg.screenshot(path=f"/tmp/{sid}-{mode}.png", full_page=False)
            print("ERRS", errs)
            await ctx.close()
        await b.close()
asyncio.run(main(sys.argv[1], sys.argv[2].split(","), sys.argv[3], None))
