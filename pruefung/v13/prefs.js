// Einstellungen setzen – alte Reglerzeile oder (ab v13) Fenster hinter „⚙️ Einstellungen“
module.exports = async function setPrefs(pg, set) {
  const btn13 = pg.locator('.set13-btn');
  if (await btn13.count()) { if ((await btn13.first().getAttribute('aria-expanded')) !== 'true') { await btn13.first().click(); await pg.waitForTimeout(150); } }
  for (const [k, v] of Object.entries(set)) {
    const b = pg.locator(`[data-act=pref][data-k=${k}][data-v="${v}"]`).first();
    if (await b.count() && (await b.getAttribute('aria-pressed')) !== 'true') { await b.click(); await pg.waitForTimeout(350); }
  }
  if (await pg.locator('.set13-pop').count()) { await pg.keyboard.press('Escape'); await pg.waitForTimeout(100); }
};
