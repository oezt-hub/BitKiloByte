import asyncio, sys, subprocess, base64
from playwright.async_api import async_playwright
BASE="http://localhost:8045"; CMID="43"; ZIP=sys.argv[1] if len(sys.argv)>1 else "/tmp/upd/WI-12.1-E05.zip"; TAG=sys.argv[2] if len(sys.argv)>2 else "u"
def db(sql): return subprocess.run(["psql","-h","localhost","-U","moodle","-d","moodle45","-At","-c",sql],capture_output=True,text=True,env={"PGPASSWORD":"moodle","PATH":"/usr/bin:/bin"}).stdout.strip()
async def login(b, user):
    ctx=await b.new_context(viewport={"width":1536,"height":900},locale="de-DE"); pg=await ctx.new_page()
    for _ in range(4):
        await pg.goto(BASE+"/login/index.php"); await pg.fill("#username",user); await pg.fill("#password","Test123!"); await pg.click("#loginbtn"); await pg.wait_for_load_state("networkidle")
        if "login" not in pg.url: break
        await pg.wait_for_timeout(1500)
    return ctx,pg
async def student(b, label):
    ctx,pg=await login(b,"schueler1")
    await pg.goto(BASE+"/mod/scorm/view.php?id="+CMID); await pg.wait_for_load_state("networkidle")
    async with ctx.expect_page() as pi:
        await pg.click("form#scormviewform input[type=submit], form#scormviewform button[type=submit]")
    pop=await pi.value; f=None
    for _ in range(80):
        for fr in pop.frames:
            if "index.html" in fr.url:
                try:
                    if await fr.evaluate("!!document.querySelector('main')"): f=fr
                except Exception: pass
        if f: break
        await pop.wait_for_timeout(250)
    await pop.wait_for_timeout(1500)
    await f.evaluate("document.querySelector('[data-act=tourzu]') && document.querySelector('[data-act=tourzu]').click()")
    r=await f.evaluate("""(()=>{document.querySelectorAll('details').forEach(d=>d.open=true);
      return {url: location.pathname.split('/').slice(-3).join('/'), titel: (document.querySelector('[id$="-I1"]')||{}).textContent,
       felder: [...document.querySelectorAll('textarea.ans, input.ans')].filter(t=>t.value).length,
       idee: (document.querySelector('.pw-idee')||{}).value, modus: SCORM.mode()}})()""")
    print(label, r)
    await pop.close(run_before_unload=True); await pg.wait_for_timeout(1200); await ctx.close()
async def teacher(b):
    ctx,pg=await login(b,"lehrer1")
    await pg.goto(BASE+"/mod/scorm/view.php?id="+CMID); await pg.wait_for_load_state("networkidle")
    await pg.screenshot(path=f"/tmp/{TAG}_1_aktivitaet.png")
    await pg.goto(BASE+"/course/modedit.php?update="+CMID); await pg.wait_for_load_state("networkidle")
    await pg.evaluate("document.querySelector('#fitem_id_packagefile').scrollIntoView({block:'center'})")
    await pg.wait_for_timeout(500); await pg.screenshot(path=f"/tmp/{TAG}_2_formular.png")
    data=base64.b64encode(open(ZIP,"rb").read()).decode()
    name=ZIP.split("/")[-1]
    await pg.evaluate("""([d,name])=>{ const bin=atob(d), u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
      const file=new File([u],name,{type:'application/zip'}); const dt=new DataTransfer(); dt.items.add(file);
      const el=document.querySelector('#fitem_id_packagefile .filemanager-container')||document.querySelector('#fitem_id_packagefile .filemanager');
      for (const t of ['dragenter','dragover','drop']) el.dispatchEvent(new DragEvent(t,{bubbles:true,cancelable:true,dataTransfer:dt})); }""", [data,name])
    await pg.wait_for_timeout(2500); await pg.screenshot(path=f"/tmp/{TAG}_3_nach_ziehen.png")
    dlg=await pg.evaluate("[...document.querySelectorAll('.moodle-dialogue-base:not(.moodle-dialogue-hidden), .modal.show')].map(x=>x.innerText.replace(/\\s+/g,' ').slice(0,300))")
    print("Dialog:", dlg)
    for sel in ["button:has-text('Overwrite')","button:has-text('Überschreiben')","input[value='Overwrite']"]:
        btn=await pg.query_selector(sel)
        if btn and await btn.is_visible(): await btn.click(); print("geklickt:",sel); break
    await pg.wait_for_timeout(3000); await pg.screenshot(path=f"/tmp/{TAG}_4_ueberschrieben.png")
    print("Dateien im Feld:", await pg.evaluate("[...document.querySelectorAll('#fitem_id_packagefile .fp-filename')].map(x=>x.textContent)"))
    await pg.click("#id_submitbutton2"); await pg.wait_for_load_state("networkidle")
    print("nach Speichern:", pg.url, await pg.evaluate("(document.querySelector('.alert, .error, .form-control-feedback')||{}).innerText||'-'"))
    await ctx.close()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        mode=sys.argv[3] if len(sys.argv)>3 else "all"
        if mode in ("all","vorher"): await student(b,"VORHER:")
        if mode in ("all","lehrer"): await teacher(b)
        print("DB scorm:", db("select revision, sha1hash from mdl_scorm where id=35"), "| scoes:", db("select string_agg(id||':'||identifier, ', ') from mdl_scorm_scoes where scorm=35"),
              "| Werte von schueler1:", db("select count(*) from mdl_scorm_scoes_value v join mdl_scorm_attempt a on a.id=v.attemptid where a.scormid=35 and a.userid=3"),
              "| Status:", db("select v.value from mdl_scorm_scoes_value v join mdl_scorm_element e on e.id=v.elementid join mdl_scorm_attempt a on a.id=v.attemptid where a.scormid=35 and e.element='cmi.core.lesson_status'"))
        if mode in ("all","nachher"): await student(b,"NACHHER:")
        await b.close()
asyncio.run(main())
