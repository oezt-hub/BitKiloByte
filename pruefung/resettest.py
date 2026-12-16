import asyncio, json
from playwright.async_api import async_playwright
ROOT="file:///home/claude/plattform/dist/github/index.html"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--allow-file-access-from-files"])
        pg=await b.new_page(viewport={"width":1536,"height":900}); errs=[]; pg.on("pageerror",lambda e: errs.append(str(e)))
        pg.on("dialog", lambda d: asyncio.ensure_future(d.accept()))
        await pg.goto(ROOT+"#karte"); await pg.wait_for_timeout(300)
        await pg.evaluate("localStorage.clear(); localStorage.setItem('wi-plattform-v1', JSON.stringify({p:{n:1,s:1,u:3,d:45,t:true},b:{'12.1-E05':{a:{'A1.a':'x'}}},k:'WG12b',plans:{WG12b:{here:'12.1-E07'}},ui:{guide:1}}))")
        await pg.goto(ROOT+"#einstellungen"); await pg.reload(); await pg.wait_for_timeout(500)
        await pg.click("[data-act=resetstate]"); await pg.wait_for_timeout(500)
        await pg.goto(ROOT+"#12.1-E05"); await pg.wait_for_timeout(600)
        st=await pg.evaluate("JSON.parse(localStorage.getItem('wi-plattform-v1'))")
        print("Fehler:",errs, "| Kurs:",st.get('k'), "| Plan:",st.get('plans'), "| Einstellungen:",st.get('p'), "| Antworten:",st.get('b'))
        print("Knopftext:", await pg.evaluate("1"))
        await b.close()
asyncio.run(main())
