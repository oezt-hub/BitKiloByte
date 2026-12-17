# Bildschirmfoto des SQL-Labors im Moodle-Paket (Paket und Abfrage im Skript einstellen) – Aufruf: shots_lab.py <Ausgabeordner/>
import asyncio, sys
exec(open(__import__("os").path.join(__import__("os").path.dirname(__import__("os").path.abspath(__file__)), "shots_r4.py")).read().split("async def main")[0])
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--allow-file-access-from-files"])
        ctx, pg, errs = await page(b, "12.2-E13")
        await pg.evaluate("location.hash = '#sql'"); await pg.wait_for_timeout(700)
        await pg.evaluate("""(() => { const ta = document.getElementById('labin'); ta.value = "SELECT k.firma, COUNT(t.ticketnr) AS anzahl\\nFROM kunde k\\nLEFT JOIN ticket t ON k.kundennr = t.kundennr\\nGROUP BY k.firma\\nORDER BY anzahl DESC;"; ta.dispatchEvent(new Event('input', {bubbles:true})); document.querySelector('[data-act=labrun]').click(); })()""")
        await pg.wait_for_timeout(500)
        await pg.screenshot(path=sys.argv[1] + "lab.png")
        print("ERRS", errs); await ctx.close(); await b.close()
asyncio.run(main())
