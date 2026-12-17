import asyncio, base64, subprocess
from playwright.async_api import async_playwright
BASE="http://localhost:8045"; CMID="43"; ZIP="/tmp/upd/WI-12.1-E05 (1).zip"
def db(sql): return subprocess.run(["psql","-h","localhost","-U","moodle","-d","moodle45","-At","-c",sql],capture_output=True,text=True,env={"PGPASSWORD":"moodle","PATH":"/usr/bin:/bin"}).stdout.strip()
DROP="""([d,name])=>{ const bin=atob(d), u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
  const file=new File([u],name,{type:'application/zip'}); const dt=new DataTransfer(); dt.items.add(file);
  const el=document.querySelector('#fitem_id_packagefile .filemanager-container');
  for (const t of ['dragenter','dragover','drop']) el.dispatchEvent(new DragEvent(t,{bubbles:true,cancelable:true,dataTransfer:dt})); }"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        ctx=await b.new_context(viewport={"width":1536,"height":900}); pg=await ctx.new_page()
        for _ in range(4):
            await pg.goto(BASE+"/login/index.php"); await pg.fill("#username","lehrer1"); await pg.fill("#password","Test123!"); await pg.click("#loginbtn"); await pg.wait_for_load_state("networkidle")
            if "login" not in pg.url: break
        await pg.goto(BASE+"/course/modedit.php?update="+CMID); await pg.wait_for_load_state("networkidle")
        await pg.evaluate("document.querySelector('#fitem_id_packagefile').scrollIntoView({block:'center'})")
        data=base64.b64encode(open(ZIP,"rb").read()).decode()
        await pg.evaluate(DROP,[data,"WI-12.1-E05 (1).zip"]); await pg.wait_for_timeout(2000)
        print("Meldung bei anderem Namen:", await pg.evaluate("[...document.querySelectorAll('.moodle-dialogue-base:not(.moodle-dialogue-hidden) .moodle-dialogue-bd, .fp-msg:not(.hidden), .modal.show')].map(x=>x.innerText.replace(/\\s+/g,' ').slice(0,200))"))
        await pg.screenshot(path="/tmp/u3_1.png")
        for _ in range(3):
            for x in await pg.query_selector_all("button:has-text('OK')"):
                if await x.is_visible(): await x.click(); await pg.wait_for_timeout(300)
        await pg.wait_for_timeout(500)
        await pg.click("#fitem_id_packagefile .fp-file"); await pg.wait_for_timeout(1200)
        await pg.screenshot(path="/tmp/u3_2.png")
        await pg.click(".fp-file-delete:visible, button:has-text('Delete'):visible"); await pg.wait_for_timeout(1000)
        await pg.screenshot(path="/tmp/u3_3.png")
        for sel in [".fp-dlg-butconfirm:visible", "button:has-text('Yes'):visible", "button:has-text('OK'):visible"]:
            x=await pg.query_selector(sel)
            if x: await x.click(); print("bestätigt:",sel); break
        await pg.wait_for_timeout(1500)
        print("Dateien nach Löschen:", await pg.evaluate("[...document.querySelectorAll('#fitem_id_packagefile .fp-filename')].map(x=>x.textContent)"))
        await pg.evaluate(DROP,[data,"WI-12.1-E05 (1).zip"]); await pg.wait_for_timeout(3000)
        print("Dateien nach neuem Ziehen:", await pg.evaluate("[...document.querySelectorAll('#fitem_id_packagefile .fp-filename')].map(x=>x.textContent)"))
        await pg.click("#id_submitbutton2"); await pg.wait_for_load_state("networkidle")
        print("gespeichert:", pg.url, "| Revision:", db("select revision from mdl_scorm where id=35"), "| Werte:", db("select count(*) from mdl_scorm_scoes_value v join mdl_scorm_attempt a on a.id=v.attemptid where a.scormid=35"), "| Paketname:", db("select f.filename from mdl_files f join mdl_context c on c.id=f.contextid where c.contextlevel=70 and c.instanceid=43 and f.filearea='package' and f.filename<>'.'"))
        await b.close()
asyncio.run(main())
