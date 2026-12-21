// Bildschirmfotos für die Lieferung 21.12.2026
const {chromium}=require('playwright'); const API=require('./api.js'); const setPrefs=require('./prefs.js');
const PK=process.env.PK||'/tmp/pk2', OUT='/mnt/project-files/stand-2026-12-21/bildschirmfotos/';
async function open(b, sid, w=1536, h=864, prefs, dsf=2){ const ctx=await b.newContext({viewport:{width:w,height:h}, deviceScaleFactor:dsf}); await ctx.addInitScript(API);
  await ctx.addInitScript(()=>{try{localStorage.setItem('bytebach-tour-gesehen','1')}catch(e){}});
  const pg=await ctx.newPage(); await pg.goto('file://'+PK+'/'+sid+'/index.html'); await pg.waitForTimeout(1300);
  await pg.evaluate(()=>{const t=document.querySelector('[data-act=tourzu]'); t&&t.click()});
  if(prefs) await setPrefs(pg, prefs); return pg; }
const shot=(pg,n)=>pg.screenshot({path:OUT+n}).then(()=>console.log('ok',n));
(async()=>{ const b=await chromium.launch({args:['--allow-file-access-from-files']});
 // 01 Kopfzeile mit Einstellungen-Fenster
 let pg=await open(b,'12.1-E05'); await pg.click('.set13-btn'); await pg.waitForTimeout(250); await shot(pg,'01-Kopfzeile-und-Einstellungen.png');
 // 02 Basis 45 Min. E05: Pflichtaufgaben
 pg=await open(b,'12.1-E05',1536,864,{n:1,u:1,d:45}); await pg.evaluate(()=>{const a=document.querySelector('section[id$="-A"]'); a&&a.scrollIntoView()}); await pg.waitForTimeout(300); await shot(pg,'02-Basis-45-Minuten-E05-Pflicht.png');
 // 03 Fehlersuche
 for(const sid of ['12.1-E02','12.1-E03','12.1-E04','12.1-E07','12.1-E08','12.1-E09','12.1-E10']){ pg=await open(b,sid);
   const has=await pg.evaluate(()=>{ const x=document.querySelector('.bugs'); if(!x) return false; let d=x.closest('details'); while(d){ d.open=true; d=d.parentElement.closest('details'); } x.querySelector('.bl, [data-act=bug]')?.click(); x.scrollIntoView({block:'center'}); return true; });
   if(has){ await pg.waitForTimeout(400); await shot(pg,'03-Fehlersuche-ruhiger-und-lesbar-'+sid+'.png'); break; } }
 // 04 E22 Aufgabe 5 ohne Fehlwarnung
 pg=await open(b,'12.1-E22'); await pg.evaluate(()=>{ const t=[...document.querySelectorAll('.task')].find(x=>/A5$/.test(x.id)); if(!t) return; let d=t.closest('details'); while(d){d.open=true; d=d.parentElement.closest('details');} t.scrollIntoView({block:'start'}); window.scrollBy(0,-70); }); await pg.waitForTimeout(800); await shot(pg,'04-E22-Aufgabe-ohne-Fehlwarnung.png');
 // 05 200 % Zoom
 pg=await open(b,'12.1-E05',768,432); await pg.evaluate(()=>window.scrollTo(0,900)); await pg.waitForTimeout(300); await shot(pg,'05-Browserzoom-200-Prozent.png');
 // 06 Begriff-Erklärung (vereinfacht)
 pg=await open(b,'12.1-E05',1536,864,{n:1,s:1}); const chip=pg.locator('.wchips .term').first(); await chip.scrollIntoViewIfNeeded(); await pg.evaluate(()=>window.scrollBy(0,250)); await chip.click(); await pg.mouse.move(5,5); await pg.waitForTimeout(250); await shot(pg,'06-Hilfe-zur-Sprache-Begriff-angeklickt.png');
 // 07 Code-Fenster: Code prüfen neben Ausführen, deutsche Fehlermeldung zuerst
 const ta=pg.locator('.jl-ta:visible').first(); await ta.scrollIntoViewIfNeeded(); await ta.evaluate(t=>{ t.value=t.value.replace('private boolean bezahlt;','private boolean bezahlt'); t.dispatchEvent(new Event('input',{bubbles:true})); }); await pg.waitForTimeout(300); await pg.locator('.jl-bar [data-jl=run]').first().click(); await pg.waitForTimeout(900);
 console.log('Meldung:', await pg.evaluate(()=>{const e=document.querySelector('.jl-msg:not([hidden])'); return e?e.innerText.replace(/\n+/g,' | '):'-'}));
 await pg.evaluate(()=>{const m=document.querySelector('.jl-msg:not([hidden])')||document.querySelector('.jl-bar'); m.scrollIntoView({block:'center'})}); await pg.waitForTimeout(250); await shot(pg,'07-Code-pruefen-und-Fehlermeldung-auf-Deutsch.png');
 // 08 Überblick
 pg=await open(b,'12.1-E13'); await pg.click('.ueb13'); await pg.waitForTimeout(300); await shot(pg,'08-Ueberblick-mit-Reserve.png');
 // 09 Andere Lerneinheit in der Reihenleiste
 await pg.keyboard.press('Escape'); await pg.click('.hb-seg[data-id="12.1-E14"]'); await pg.waitForTimeout(300); await shot(pg,'09-Reihenleiste-andere-Lerneinheit.png');
 // 10 Blockansicht
 pg=await open(b,'12.1-E10'); const blk=await pg.evaluate(()=>{ const x=document.querySelector('.jb-c'); if(!x) return false; let d=x.closest('details'); while(d){d.open=true; d=d.parentElement.closest('details');} x.scrollIntoView({block:'center'}); return true;}); await pg.waitForTimeout(400); if(blk) await shot(pg,'10-Blockansicht-Farben.png');
 await b.close(); })();
