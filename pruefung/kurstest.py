import asyncio, json
from playwright.async_api import async_playwright
ROOT="file:///home/claude/plattform/dist/github/index.html"
STATE=lambda: "(()=>{const s=JSON.parse(localStorage.getItem('wi-plattform-v1'));return {k:s.k, plans:s.plans}})()"
async def info(pg):
    return await pg.evaluate("""(()=>({kurs:[...document.querySelectorAll('[data-act=kurs]')].filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.textContent).join(),
      hier:(document.querySelector('.hb-txt')||{}).textContent, now:[...document.querySelectorAll('.hb-seg.now span')].map(x=>x.textContent).join(),
      past:document.querySelectorAll('.hb-seg.past').length, segs:[...document.querySelectorAll('.hb-seg')].map(x=>x.textContent).join(' '),
      chip:[...document.querySelectorAll('.chip')].map(x=>x.textContent).filter(t=>/WG12|Hier/.test(t)).join(' | ')}))()""")
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--allow-file-access-from-files"])
        pg=await b.new_page(viewport={"width":1536,"height":900})
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(ROOT+"#karte"); await pg.wait_for_timeout(500)
        await pg.evaluate("localStorage.clear(); localStorage.setItem('wi-plattform-v1', JSON.stringify({p:{n:2,s:2,u:2,d:90,t:true},b:{}}))")
        await pg.goto(ROOT+"#12.1-M07"); await pg.reload(); await pg.wait_for_timeout(700)
        print("1 Start:", await info(pg))
        # Hier sind wir für WG12a auf M07 setzen
        await pg.click("[data-act=phere][data-key='12.1-M07']"); await pg.wait_for_timeout(400)
        print("2 WG12a auf M07 gesetzt:", await info(pg))
        await pg.click("[data-act=kurs][data-k=WG12b]"); await pg.wait_for_timeout(500)
        print("3 WG12b:", await info(pg))
        # Reihenfolge und Text im Plan von WG12b ändern
        await pg.locator("[data-act=plan]:visible").first.click(); await pg.wait_for_timeout(800)
        hasW1b=await pg.evaluate("document.querySelector('#planbox').innerText.includes('Wiederholung Methoden')")
        await pg.fill("#planbox input.ptext[data-key='12.1-M07']", "Notiz nur WG12b"); await pg.dispatch_event("#planbox input.ptext[data-key='12.1-M07']","change"); await pg.wait_for_timeout(300)
        await pg.click("#planbox [data-act=pmove][data-key='12.1-M07'][data-d='1']"); await pg.wait_for_timeout(400)
        ordB=await pg.evaluate("[...document.querySelectorAll('#planbox [data-act=planrow]')].map(x=>x.dataset.id).join(' ')")
        print("4 Plan WG12b: Wiederholung sichtbar:", hasW1b, "| Reihe 2 nach ▼ bei M07:", ordB)
        await pg.click("#planbox [data-act=kurs][data-k=WG12a]"); await pg.wait_for_timeout(500)
        ordA=await pg.evaluate("[...document.querySelectorAll('#planbox [data-act=planrow]')].map(x=>x.dataset.id).join(' ')")
        await pg.click("#planbox [data-act=planrow][data-id='12.1-M07']"); await pg.wait_for_timeout(300)
        txtA=await pg.evaluate("(document.querySelector(\"#planbox input.ptext[data-key='12.1-M07']\")||{}).value")
        hasW1a=await pg.evaluate("document.querySelector('#planbox').innerText.includes('Wiederholung Methoden')")
        here=await pg.evaluate("(document.querySelector('#planbox .plan-here')||{}).innerText")
        print("5 Plan WG12a: Wiederholung sichtbar:", hasW1a, "| Reihe 2:", ordA, "| Text M07:", repr(txtA), "|", here.split(chr(10))[0])
        await pg.click("#planbox [data-act=kurs][data-k=WG12b]"); await pg.wait_for_timeout(500)
        await pg.click("#planbox [data-act=planrow][data-id='12.1-M07']"); await pg.wait_for_timeout(300)
        txtB=await pg.evaluate("(document.querySelector(\"#planbox input.ptext[data-key='12.1-M07']\")||{}).value")
        print("5b zurück zu WG12b: Text M07:", repr(txtB))
        await pg.keyboard.press("Escape"); await pg.wait_for_timeout(300)
        await pg.reload(); await pg.wait_for_timeout(700)
        print("6 nach Neuladen:", await info(pg))
        print("Speicher:", json.dumps(await pg.evaluate(STATE()), ensure_ascii=False)[:400])
        print("Fehler:", errs[:3])
        await b.close()
asyncio.run(main())
