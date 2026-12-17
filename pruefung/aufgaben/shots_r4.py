import asyncio, sys
from playwright.async_api import async_playwright
API = open(__import__("os").path.join(__import__("os").path.dirname(__import__("os").path.abspath(__file__)), "..", "stud_all.py")).read().split('API = """')[1].split('"""')[0]
SOLVE = open(__import__("os").path.join(__import__("os").path.dirname(__import__("os").path.abspath(__file__)), "solve.js")).read()
OUT = sys.argv[1] if len(sys.argv) > 1 else "/tmp/r4shots/"
async def page(b, sid):
    ctx = await b.new_context(viewport={"width": 1536, "height": 864}, device_scale_factor=2); await ctx.add_init_script(API)
    pg = await ctx.new_page(); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)[:300]))
    await pg.goto(f"file:///tmp/pk/{sid}/index.html"); await pg.wait_for_timeout(900)
    await pg.evaluate("document.querySelector('[data-act=tourzu]') && document.querySelector('[data-act=tourzu]').click()")
    await pg.wait_for_timeout(200)
    return ctx, pg, errs
async def to(pg, sel, off=175):
    await pg.evaluate("([s, o]) => { const e = document.querySelector(s); e.querySelectorAll && e.closest('details') && (e.closest('details').open = true); window.scrollTo(0, e.getBoundingClientRect().top + scrollY - o); }", [sel, off])
    await pg.wait_for_timeout(250)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--allow-file-access-from-files"])
        allerr = []
        # 15: Lernsituation der Reihe (E13 oben)
        ctx, pg, errs = await page(b, "12.1-E13")
        await pg.screenshot(path=OUT + "15-Reihe4-Lagerverwaltung-Einstieg.png")
        # 16: Zuordnen mit Klassendiagramm
        await to(pg, '[id="12.1-E13-A1"]', 120)
        await pg.screenshot(path=OUT + "16-Reihe4-E13-Klassendiagramm-zuordnen.png")
        # 17: LagerTest in Java-Blöcken (E13 ist eine der ersten Lerneinheiten: Blöcke zuerst)
        await to(pg, '[id="12.1-E13-A6"]', 120)
        await pg.screenshot(path=OUT + "17-Reihe4-E13-LagerTest-mit-Bloecken.png")
        allerr += errs; await ctx.close()
        # 18: Wochenauswertung im Java-Labor ausführen
        ctx, pg, errs = await page(b, "12.1-E21")
        await pg.evaluate(SOLVE, {"sid": "12.1-E21", "mode": "right"})
        await pg.wait_for_timeout(400)
        await to(pg, '[id="12.1-E21-A6"] .console', 430)
        await pg.screenshot(path=OUT + "18-Reihe4-E21-Wochenauswertung-geprueft.png")
        allerr += errs; await ctx.close()
        # 19/20: Schachteln auslagern (vorher, nachher)
        ctx, pg, errs = await page(b, "12.1-E16")
        await to(pg, '[id="12.1-E16-A4"]', 120)
        await pg.screenshot(path=OUT + "19-Reihe4-E16-auslagern-schachteln.png")
        await pg.evaluate(SOLVE, {"sid": "12.1-E16", "mode": "right"})
        await pg.wait_for_timeout(400)
        await to(pg, '[id="12.1-E16-A4"]', 120)
        await pg.screenshot(path=OUT + "20-Reihe4-E16-auslagern-geloest.png")
        allerr += errs; await ctx.close()
        # 21: Sequenzdiagramm-Pfeile ordnen
        ctx, pg, errs = await page(b, "12.1-E14")
        await to(pg, '[id="12.1-E14-A3"]', 120)
        await pg.screenshot(path=OUT + "21-Reihe4-E14-Pfeile-ordnen.png")
        allerr += errs; await ctx.close()
        await b.close()
        print("ERRS", allerr)
asyncio.run(main())
