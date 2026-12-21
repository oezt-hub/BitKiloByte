// Funktionstests für Version 13: node v13test.js
const {chromium}=require('playwright'); const API=require('./api.js'); const setPrefs=require('./prefs.js');
const PK=process.env.PK||'/tmp/pk2'; let fails=0; const ok=(c,m)=>{ console.log((c?'OK   ':'FEHLER ')+m); if(!c) fails++; };
async function open(b, sid, w=1536, h=864, prefs){ const ctx=await b.newContext({viewport:{width:w,height:h}}); await ctx.addInitScript(API);
  await ctx.addInitScript(()=>{try{localStorage.setItem('bytebach-tour-gesehen','1')}catch(e){}});
  const pg=await ctx.newPage(); pg.__errs=[]; pg.on('pageerror',e=>pg.__errs.push(e.message)); await pg.goto('file://'+PK+'/'+sid+'/index.html'); await pg.waitForTimeout(1300);
  if(prefs) await setPrefs(pg, prefs); return pg; }
(async()=>{ const b=await chromium.launch({args:['--allow-file-access-from-files']});
 // 1. Einstellungen-Fenster
 let pg=await open(b,'12.1-E05');
 ok(await pg.locator('.set13-btn').count()===1, 'Knopf „Einstellungen“ in der Reihenzeile');
 ok(await pg.locator('.hb-row2').count()===0, 'alte Reglerzeile entfernt');
 await pg.click('.set13-btn'); await pg.waitForTimeout(150);
 ok(await pg.locator('.set13-pop').isVisible(), 'Fenster öffnet');
 ok(await pg.evaluate(()=>document.activeElement && document.activeElement.closest('.set13-pop')!==null), 'Fokus im Fenster');
 await pg.click('.set13-pop [data-k=n][data-v="1"]'); await pg.waitForTimeout(400);
 ok(await pg.locator('.set13-pop').isVisible(), 'Fenster bleibt nach Klick auf Basis offen');
 ok(await pg.evaluate(()=>document.activeElement && document.activeElement.dataset.v==='1' && document.activeElement.dataset.k==='n'), 'Fokus wieder auf „Basis“');
 ok(/Basis/.test(await pg.locator('.set13-btn small').textContent()), 'Zusammenfassung zeigt Basis');
 await pg.keyboard.press('Escape'); await pg.waitForTimeout(100);
 ok(await pg.locator('.set13-pop').count()===0, 'Esc schließt');
 ok(await pg.evaluate(()=>document.activeElement && document.activeElement.classList.contains('set13-btn')), 'Fokus zurück auf den Knopf');
 await pg.click('.set13-btn'); await pg.waitForTimeout(100); await pg.mouse.click(700,600); await pg.waitForTimeout(100);
 ok(await pg.locator('.set13-pop').count()===0, 'Klick daneben schließt');
 // 2. Kopfzeile beim Scrollen
 const h0=await pg.evaluate(()=>document.getElementById('topbar').getBoundingClientRect().height);
 await pg.evaluate(()=>window.scrollTo(0,2500)); await pg.waitForTimeout(200);
 const vis=await pg.evaluate(()=>{const t=document.getElementById('topbar').getBoundingClientRect(); return Math.round(t.bottom)});
 ok(vis<70 && vis>30, 'beim Scrollen bleibt nur die Reihenzeile ('+vis+' von '+Math.round(h0)+' Pixel sichtbar)');
 // 3. Überblick: Fokus hinein, halten, zurück
 await pg.evaluate(()=>window.scrollTo(0,0)); await pg.waitForTimeout(100);
 await pg.focus('.ueb13'); await pg.keyboard.press('Enter'); await pg.waitForTimeout(200);
 ok(await pg.evaluate(()=>!!document.activeElement.closest('.modal')), 'Überblick: Fokus im Dialog');
 for(let i=0;i<8;i++) await pg.keyboard.press('Tab');
 ok(await pg.evaluate(()=>!!document.activeElement.closest('.modal')), 'Überblick: Tab bleibt im Dialog');
 ok(/Ihre Lerneinheit/.test(await pg.evaluate(()=>getComputedStyle(document.querySelector('.ueb-r li.cur'),'::after').content)), 'Überblick: „← Ihre Lerneinheit“');
 ok(await pg.locator('.ueb .res13').count()>=1, 'Überblick: E14 als Reserve markiert');
 await pg.keyboard.press('Escape'); await pg.waitForTimeout(100);
 ok(await pg.evaluate(()=>document.activeElement && document.activeElement.classList.contains('ueb13')), 'Überblick: Fokus zurück auf den Knopf');
 // 4. Reihenleiste: andere Lerneinheit
 await pg.click('.hb-seg[data-id="12.1-E04"]'); await pg.waitForTimeout(200);
 ok(await pg.locator('.so13').isVisible(), 'Reihenleiste: Fenster statt kurzer Einblendung');
 ok(/Reihe 1/.test(await pg.locator('.so13').textContent()), 'Reihenleiste: nennt den Moodle-Abschnitt');
 await pg.click('.so13 [data-act=closemodal]'); await pg.waitForTimeout(100);
 // 5. Begriffe: Klick hält offen, Esc schließt
 pg=await open(b,'12.1-E05',1920,1080,{n:1,s:1});
 const chip=pg.locator('.wchips .term').first(); await chip.scrollIntoViewIfNeeded(); await chip.click(); await pg.waitForTimeout(100);
 await pg.mouse.move(5,5); await pg.waitForTimeout(150);
 const pinned=await pg.evaluate(()=>{const p=document.querySelector('.term-pop'); if(!p) return null; const r=p.getBoundingClientRect(); return {pin:p.classList.contains('pinned'), inView:r.top>=0&&r.bottom<=innerHeight}});
 ok(pinned && pinned.pin && pinned.inView, 'Begriff: nach Klick bleibt die Erklärung sichtbar (1920 Pixel)');
 await pg.keyboard.press('Escape'); await pg.waitForTimeout(80);
 ok(await pg.locator('.term-pop').count()===0, 'Begriff: Esc schließt');
 await chip.focus(); await pg.keyboard.press('Enter'); await pg.waitForTimeout(80);
 ok(await pg.locator('.term-pop.pinned').count()===1, 'Begriff: Enter öffnet');
 await pg.click('.term-pop .tp13-x'); await pg.waitForTimeout(80);
 ok(await pg.locator('.term-pop').count()===0, 'Begriff: ✕ schließt');
 // 6. Aufklapp-Animation
 const det=pg.locator('details.sec:not([open]) > summary').first();
 if(await det.count()){ await det.scrollIntoViewIfNeeded(); await det.click(); await pg.waitForTimeout(60);
  const mid=await pg.evaluate(()=>{const d=[...document.querySelectorAll('details.sec')].find(x=>x.getAnimations&&x.getAnimations().length); return d?d.getAnimations().length:0});
  await pg.waitForTimeout(450);
  ok(mid>0, 'Aufklappen läuft als Animation'); ok(await pg.evaluate(()=>[...document.querySelectorAll('details.sec')].every(d=>!d.style.overflow)), 'nach der Animation keine Reste');
 } else ok(false,'kein zugeklappter Abschnitt gefunden');
 // 7. Fehlermeldung auf Deutsch zuerst (vereinfacht): Code-Fenster, absichtlicher Fehler
 const ta=pg.locator('.jl-ta').first();
 if(await ta.count()){ await ta.scrollIntoViewIfNeeded(); await ta.click(); await pg.keyboard.press('Control+End'); await pg.keyboard.type('xyz'); await pg.waitForTimeout(200);
  const run=pg.locator('.jl-bar [data-jl=run]').first(); await run.click(); await pg.waitForTimeout(800);
  const m=await pg.evaluate(()=>{const e=document.querySelector('.jl-msg:not([hidden])'); if(!e) return null; return {deFirst: !!e.querySelector('.jl-de') && (e.querySelector('.jl-de').compareDocumentPosition(e.querySelector('.jl-jmsg'))&Node.DOCUMENT_POSITION_FOLLOWING)>0, zu: !!e.querySelector('details.jl-orig:not([open])')}});
  ok(m && m.deFirst, 'Fehlermeldung: deutsche Erklärung vor der Meldung von Java'); ok(m && m.zu, 'Fehlermeldung: Meldung von Java zugeklappt (vereinfacht)');
  ok(await pg.locator('.cw13-check').count()>0, 'Code-Fenster: „Code prüfen“ neben „Ausführen“');
 }
 // 8. Ziehaufgabe mit der Tastatur
 pg=await open(b,'12.1-E07');
 await pg.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));
 const card=pg.locator('.dd-pool .dd-card').first();
 if(await card.count()){ const k=await card.getAttribute('data-dd'); await card.focus(); await pg.keyboard.press('Enter'); await pg.waitForTimeout(80);
  const zone=pg.locator(`.dd-zone[data-dd="${k}"]:not(.dd-pool)`).first(); await zone.focus(); await pg.keyboard.press('Enter'); await pg.waitForTimeout(250);
  ok(await pg.evaluate(k=>{const z=[...document.querySelectorAll('.dd-zone[data-dd="'+k+'"]:not(.dd-pool)')]; return z.some(x=>x.querySelector('.dd-card'))}, k), 'Ziehaufgabe: Baustein mit Enter abgelegt');
  ok(await pg.evaluate(()=>document.activeElement && document.activeElement.classList.contains('dd-zone')), 'Ziehaufgabe: Fokus bleibt auf dem Ablagefeld');
  await pg.waitForTimeout(250); ok(await pg.evaluate(()=>document.querySelectorAll('.dd-zone:not([tabindex])').length===0), 'Ziehaufgabe: nach dem Neuzeichnen sind alle Ablagefelder wieder per Tab erreichbar');
 } else ok(false,'keine Ziehaufgabe in E07');
 // 9. Punkte an Moodle: erst ab dem ersten Punkt, dann als Prozentwert
 pg=await open(b,'12.1-E01');
 const st0=await pg.evaluate(()=>{ const btn=document.querySelector('[data-act=check]'); btn && btn.click(); return new Promise(r=>setTimeout(()=>r(Object.assign({},window.__st)),900)); });
 ok(!('cmi.core.score.raw' in st0), 'Moodle: ohne Punkte noch keine Bewertung (im Bewertungsbuch steht „–“)');
 const solved=await pg.evaluate(()=>{ const sid=Object.keys(window.CONTENT)[0], C=window.CONTENT[sid];
   const t=(C.aufgaben||[]).find(t=>(t.items||[]).length && t.items.every(i=>i.type==='mc') && document.getElementById(sid+'-'+t.id)); if(!t) return null;
   const el=document.getElementById(sid+'-'+t.id); t.items.forEach(it=>{ (it.a||[]).forEach(ai=>{ const inp=el.querySelector('input[data-k="'+t.id+'.'+it.id+'"][data-i="'+ai+'"]'); if(inp && !inp.checked) inp.click(); }); });
   el.querySelector('[data-act=check]').click(); return t.id; });
 await pg.waitForTimeout(1200); const st=await pg.evaluate(()=>Object.assign({},window.__st));
 ok(solved && +st['cmi.core.score.raw']>0 && st['cmi.core.score.max']==='100', 'Moodle: Prozentwert nach gelöster Aufgabe '+solved+' gesendet (score.raw='+st['cmi.core.score.raw']+')');
 // 10. Tour Schritt 4
 await pg.evaluate(()=>window.scrollTo(0,0)); await pg.click('.solo-hilfe'); await pg.waitForTimeout(200);
 for(let i=0;i<3;i++){ await pg.click('[data-act=tournext]'); await pg.waitForTimeout(250); }
 const t4=await pg.evaluate(()=>{const s=document.querySelector('.tour-spot'), bt=document.querySelector('.set13-btn'); if(!s||!bt) return null; const a=s.getBoundingClientRect(), c=bt.getBoundingClientRect(); return {txt:document.querySelector('.tour-box h3').textContent, cover: a.left<=c.left+1 && a.right>=c.right-1 && a.top<=c.top+1 && a.bottom>=c.bottom-1}});
 ok(t4 && /So arbeiten Sie heute/.test(t4.txt) && t4.cover, 'Tour Schritt 4 rahmt den Knopf „Einstellungen“');
 await pg.click('[data-act=tourzu]');
 // 11. Prüfknöpfe
 ok(await pg.locator('[data-act=check]').first().textContent().then(t=>/^✓ Prüfen/.test(t)), 'Prüfen-Knopf mit ✓ statt ▶');
 // 13. Fehlersuche: Auftrag nicht doppelt; Sprachhilfe passt zur Aufgabe
 pg=await open(b,'12.1-E02'); ok(await pg.evaluate(()=>{ const x=document.querySelector('.bugs'); return !!x && !(x.nextElementSibling && x.nextElementSibling.classList.contains('tier-note')); }), 'Fehlersuche: Arbeitsauftrag steht nur einmal da');
 pg=await open(b,'12.1-E05',1536,864,{n:1,s:1}); const aid=await pg.evaluate(()=>{ const t=[...document.querySelectorAll('.task')].find(x=>/A1$/.test(x.id)); return t && t.querySelector('.aid.einfach') ? t.querySelector('.aid.einfach').textContent : ''; });
 ok(/Was fehlt\?/.test(aid) && !/Code/.test(aid), 'Sprachhilfe bei „Ergänzen Sie die Sätze“ spricht nicht von Code');
 pg=await open(b,'12.1-E22',1536,864,{n:1,s:1}); const aid5=await pg.evaluate(()=>{ const t=[...document.querySelectorAll('.task')].find(x=>/A5$/.test(x.id)); return t && t.querySelector('.aid.einfach') ? t.querySelector('.aid.einfach').textContent : ''; });
 ok(!/Stimmt es oder nicht/.test(aid5) && /Code|Programm/.test(aid5), 'Sprachhilfe E22 Aufgabe 5 passt zur Code-Aufgabe');
 // 12. Breite 768 (200 % Zoom auf 1536)
 pg=await open(b,'12.1-E05',768,432);
 const w=await pg.evaluate(()=>Math.round(document.querySelector('section.block').getBoundingClientRect().width));
 const hh=await pg.evaluate(()=>{window.scrollTo(0,1500); return new Promise(r=>setTimeout(()=>r(Math.max(0,Math.round(document.getElementById('topbar').getBoundingClientRect().bottom))),150))});
 ok(w>650, '200 % Zoom: Inhalt über die ganze Breite ('+w+' Pixel statt 250)'); ok(hh===0, '200 % Zoom: Kopfzeile scrollt mit weg (sichtbar: '+hh+' Pixel)');
 const errs=[]; console.log('Fehler insgesamt:', fails); await b.close(); process.exit(fails?1:0); })();
