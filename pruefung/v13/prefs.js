// Einstellungen setzen – ab Version 14 stehen Niveau, Sprache, Umfang und Dauer offen in der Kopfzeile.
// Ältere Stände mit Fenster hinter „⚙️ Einstellungen“ werden weiter unterstützt.
module.exports = async function setPrefs(pg, set) {
  const btn13 = pg.locator('.set13-btn:visible');
  if (await btn13.count()) { if ((await btn13.first().getAttribute('aria-expanded')) !== 'true') { await btn13.first().click(); await pg.waitForTimeout(150); } }
  for (const [k, v] of Object.entries(set)) {
    const b = pg.locator(`[data-act=pref][data-k=${k}][data-v="${v}"]:visible`).first();
    if (!(await b.count())) throw new Error(`Schalter ${k}=${v} nicht sichtbar`);
    if ((await b.getAttribute('aria-pressed')) !== 'true') { await b.click({ timeout: 3000 }); await pg.waitForTimeout(350); }
  }
  if (await pg.locator('.set13-pop:visible').count()) { await pg.keyboard.press('Escape'); await pg.waitForTimeout(100); }
};
