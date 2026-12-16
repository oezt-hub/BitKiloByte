import asyncio
from playwright.async_api import async_playwright
ROOT="file:///home/claude/plattform/dist/github/index.html"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--allow-file-access-from-files"])
        pg=await b.new_page(viewport={"width":1536,"height":900})
        await pg.goto(ROOT+"#karte"); await pg.wait_for_timeout(300)
        await pg.evaluate("localStorage.clear(); localStorage.setItem('wi-plattform-v1', JSON.stringify({p:{n:2,s:2,u:2,d:90,t:false},b:{},k:'WG12a',ui:{guide:1}}))")
        for sid in ["12.1-M05"]:
            await pg.goto(ROOT+"#"+sid); await pg.reload(); await pg.wait_for_timeout(500)
            for sec in ["E","R"]:
                q=f"section[id='{sid}-{sec}']"
                acts=await pg.evaluate(f"[...document.querySelectorAll(\"div.task[id='{sid}-{sec}-auf'] [data-act]\")].map(x=>x.dataset.act+':'+(x.innerText||'').trim().slice(0,20))")
                print(sec, "Knöpfe in der Aufgabe:", acts)
                before=await pg.evaluate(f"!!document.querySelector(\"{q}\") && document.querySelector(\"{q}\").querySelectorAll('.block-head, h2').length")
                btn=await pg.query_selector(f"div.task[id='{sid}-{sec}-auf'] [data-act=hint], div.task[id='{sid}-{sec}-auf'] [data-act=check], div.task[id='{sid}-{sec}-auf'] [data-act=sol], div.task[id='{sid}-{sec}-auf'] [data-act=selfdone]")
                if btn:
                    await btn.click(); await pg.wait_for_timeout(500)
                after=await pg.evaluate(f"!!document.querySelector(\"{q}\")")
                print(sec, "Abschnitt vorher Kopf:", before, "| Abschnitt nach Klick noch da:", after)
        await b.close()
asyncio.run(main())
