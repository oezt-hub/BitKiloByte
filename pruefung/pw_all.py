import asyncio, sys
from playwright.async_api import async_playwright
ROOT="file:///home/claude/plattform/dist/github/index.html"
async def main():
    pref = sys.argv[1] if len(sys.argv)>1 else "12.2"
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--allow-file-access-from-files"])
        pg=await b.new_page(viewport={"width":1536,"height":900}); errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(ROOT+"#karte")
        ids=await pg.evaluate("Object.keys(window.DIDAKTIK.blatt).filter(i=>window.DIDAKTIK.blatt[i].pw)")
        ids=[i for i in ids if i.startswith(pref)]
        bad=[]
        for sid in ids:
            for s in (1,2):
                await pg.wait_for_timeout(450); await pg.evaluate(f"localStorage.setItem('wi-plattform-v1', JSON.stringify({{p:{{n:2,s:{s},u:2,d:90,t:false}},b:{{}},k:'WG12a'}}))")
                await pg.goto(ROOT+"#"+sid); await pg.reload(); await pg.wait_for_timeout(350)
                if not await pg.query_selector('.pw'): bad.append((sid,s,"keine Werkstatt")); continue
                await pg.click('[data-act=pwst][data-v="0"]'); await pg.wait_for_timeout(80)
                await pg.click('[data-act=pwanstoss]'); await pg.wait_for_timeout(80)
                await pg.click('[data-act=pwstart][data-v="0"]'); await pg.wait_for_timeout(60)
                await pg.type('.pw-idee', " ich würde es irgendwie ordnen damit es klappt")
                await pg.click('[data-act=pwsicher][data-v="ziemlich"]'); await pg.wait_for_timeout(80)
                await pg.click('[data-act=pwfest]'); await pg.wait_for_timeout(120)
                cards=await pg.evaluate("[...document.querySelectorAll('.pw-card .pw-cx')].map(x=>x.innerText)")
                if len(cards)!=4 or any(not c.strip() or 'object' in c for c in cards): bad.append((sid,s,"Karten",cards))
                await pg.click('[data-act=pwwahl][data-v="1"]'); await pg.wait_for_timeout(60)
                await pg.click('[data-act=pwhaken][data-v="0"]'); await pg.wait_for_timeout(80)
                await pg.type('[data-k="W.hakentxt"]', "das ist zu ungenau"); await pg.wait_for_timeout(120)
                await pg.click('[data-act=pwpartner][data-v="1"]'); await pg.wait_for_timeout(120)
                txt=await pg.evaluate("document.querySelector('.pw').innerText")
                weg=await pg.evaluate("!!document.querySelector('.pw-weg:not(.wait)')")
                if not weg: bad.append((sid,s,"Weg nicht sichtbar"))
                if "[object" in txt or "undefined" in txt: bad.append((sid,s,"object/undefined"))
                br=await pg.evaluate("(window.DIDAKTIK.blatt['%s'].pw.bruecke||[''])[1].slice(0,30)"%sid)
                if br and br[:20] in txt: bad.append((sid,s,"Brücke für Schüler sichtbar"))
            # Lehrkraft: Plenum
            await pg.wait_for_timeout(450);             await pg.evaluate("localStorage.setItem('wi-plattform-v1', JSON.stringify({p:{n:2,s:2,u:2,d:90,t:true},b:{},k:'WG12a'}))")
            await pg.goto(ROOT+"#"+sid); await pg.reload(); await pg.wait_for_timeout(350)
            await pg.click('[data-act=pwplenum]'); await pg.wait_for_timeout(200)
            await pg.click('.pwp [data-x=p][data-i="1"]'); await pg.wait_for_timeout(60)
            await pg.click('.pwp [data-x=br]'); await pg.wait_for_timeout(150)
            ptxt=await pg.evaluate("(document.querySelector('.pwp')||{}).innerText||''")
            if "Ihre Idee heißt" not in ptxt and "Ihre Wünsche heißen" not in ptxt and "Ihre Idee" not in ptxt: bad.append((sid,"T","Brücke fehlt im Plenum", ptxt[-160:]))
            if pref=="12.2" and sid=="12.2-E13": await pg.screenshot(path="/tmp/pw22_plenum.png")
            await pg.keyboard.press("Escape")
        print("geprüft:", len(ids), "Blätter"); print("PROBLEME:", bad); print("JS-Fehler:", errs[:5])
        await b.close()
asyncio.run(main())
