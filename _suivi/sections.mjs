// node _suivi/sections.mjs <largeur>x<hauteur> <sortie-dossier> : une capture par section de chaque page, après défilement.
import pw from '/usr/local/lib/node_modules_global/playwright/index.js'; const { chromium } = pw;
import fs from 'node:fs';
import { demarrerServeur } from '/home/claude/cablab-maquette/_audit/serveur.mjs';
const [taille, sortie] = process.argv.slice(2);
const [w, h] = taille.split('x').map(Number);
fs.mkdirSync(sortie, { recursive: true });
const srv = await demarrerServeur('/home/claude/cablab-maquette');
const b = await chromium.launch();
const pages = ['/', '/consultations', '/a-propos', '/ressources', '/infos-pratiques', '/404'];
for (const chemin of pages) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 800, isMobile: w < 800 });
  const p = await ctx.newPage();
  await p.goto(srv.adresse + chemin, { waitUntil: 'networkidle' });
  await p.waitForTimeout(3300);
  const ids = await p.evaluate(() => [...document.querySelectorAll('main > section')].map((s, i) => s.id || `s${i}`));
  const nom = chemin === '/' ? 'accueil' : chemin.slice(1);
  let i = 0;
  for (const id of ids) {
    if (id === 'annee') continue;
    // descendre doucement jusqu'à la section pour déclencher les effets
    await p.evaluate(async (id) => {
      const el = document.getElementById(id) || document.querySelectorAll('main > section')[Number(id.slice(1))];
      const cible = el.getBoundingClientRect().top + scrollY - 0;
      for (let y = scrollY; Math.abs(cible - y) > 10; ) { y += Math.sign(cible - y) * Math.min(260, Math.abs(cible - y)); window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
      window.scrollTo(0, cible);
    }, id);
    await p.waitForTimeout(1400);
    await p.screenshot({ path: `${sortie}/${nom}-${String(i++).padStart(2, '0')}-${id}.png` });
    // une deuxième vue plus bas si la section est haute
    const haut = await p.evaluate((id) => { const el = document.getElementById(id); return el ? el.offsetHeight : 0; }, id);
    if (haut > h * 1.3) { await p.evaluate(() => window.scrollBy(0, innerHeight * 0.85)); await p.waitForTimeout(1200); await p.screenshot({ path: `${sortie}/${nom}-${String(i++).padStart(2, '0')}-${id}-b.png` }); }
  }
  await ctx.close();
}
await b.close(); await srv.fermer();
console.log('ok');
