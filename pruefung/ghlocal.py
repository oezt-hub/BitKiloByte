import asyncio
from playwright.async_api import async_playwright
ROOT="file:///tmp/ghtest/index.html"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome")  # ohne Sonderrechte, wie ein normaler Browser
        pg=await b.new_page(viewport={"width":1536,"height":900}); errs=[]; cons=[]
        pg.on("pageerror",lambda e: errs.append(str(e)[:150])); pg.on("console",lambda m: cons.append(m.text[:150]) if m.type=="error" else None)
        await pg.goto(ROOT+"#karte"); await pg.wait_for_timeout(800)
        print("Karte:", await pg.evaluate("document.querySelectorAll('main *').length"))
        await pg.goto(ROOT+"#12.2-E09"); await pg.wait_for_timeout(800)
        btn=pg.locator("[data-act=runsql]").first
        await pg.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)")
        await btn.scroll_into_view_if_needed(); await btn.click(); await pg.wait_for_timeout(2500)
        r0=await pg.evaluate("(document.querySelector('.sqlres, .sql-out, table.labtable, .labout')||{}).innerText||'(kein Ergebnisfeld)'"); print("SQL-Ergebnis:", r0[:200])
        await pg.goto(ROOT+"#sql"); await pg.wait_for_timeout(2500)
        print("SQL-Labor:", (await pg.evaluate("document.querySelector('main').innerText"))[:300].replace("\n"," | "))
        print("Fehler:", errs[:5]); print("Konsole:", cons[:5])
        await b.close()
asyncio.run(main())
