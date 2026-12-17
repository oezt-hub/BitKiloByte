import asyncio, sys
from playwright.async_api import async_playwright
URL="file:///tmp/pk/s05/index.html"
async def main():
    w,h=int(sys.argv[1]),int(sys.argv[2]); tag=sys.argv[3]
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--allow-file-access-from-files"])
        pg=await b.new_page(viewport={"width":w,"height":h}); errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(1600)
        for i in range(10):
            await pg.screenshot(path=f"/tmp/tour_{tag}_{i}.png")
            nx=await pg.query_selector('[data-act=tournext]')
            if not nx: print("kein Weiter bei", i); break
            await nx.click(); await pg.wait_for_timeout(450)
        print("Tour zu:", await pg.evaluate("!document.querySelector('.tour-box')"), "| gesehen:", await pg.evaluate("localStorage.getItem('bytebach-tour-gesehen')"))
        await pg.reload(); await pg.wait_for_timeout(1500); print("startet erneut?", await pg.evaluate("!!document.querySelector('.tour-box')"))
        await pg.click('[data-act=ueberblick]'); await pg.wait_for_timeout(400); await pg.screenshot(path=f"/tmp/ueb_{tag}.png")
        print("Fehler:", errs)
        await b.close()
asyncio.run(main())
