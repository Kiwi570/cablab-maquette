// node voir.mjs <racine> <sortie-prefixe> <largeur>x<hauteur> <chemin> <fractions de défilement séparées par des virgules ou "ecrans:N">
import pw from '/usr/local/lib/node_modules_global/playwright/index.js'; const { chromium } = pw;
import { demarrerServeur } from '/home/claude/cablab-maquette/_audit/serveur.mjs';
const [racine, sortie, taille, chemin = '/', positions = '0'] = process.argv.slice(2);
const [w, h] = taille.split('x').map(Number);
const srv = await demarrerServeur(racine);
const url = srv.adresse + chemin;
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 800, isMobile: w < 800, deviceScaleFactor: 1 });
const p = await ctx.newPage();
const erreurs = [];
p.on('pageerror', (e) => erreurs.push(String(e)));
p.on('console', (m) => { if (m.type() === 'error') erreurs.push(m.text()); });
await p.goto(url, { waitUntil: 'networkidle' });
await p.waitForTimeout(3200);
const H = await p.evaluate(() => document.documentElement.scrollHeight);
const liste = positions.split(',').map((x) => (x.startsWith('sel:') ? x.slice(4) : x.startsWith('+') ? x : Number(x)));
let i = 0;
for (const pos of liste) {
  if (typeof pos === 'string' && pos.startsWith('+')) { await p.evaluate((d) => window.scrollBy(0, d * innerHeight), Number(pos.slice(1))); }
  else if (typeof pos === 'string') { await p.evaluate((s) => { const el = document.querySelector(s); window.scrollTo(0, el.getBoundingClientRect().top + scrollY); }, pos); }
  else if (pos > 1) await p.evaluate((y) => window.scrollTo(0, y), pos);
  else await p.evaluate((f) => window.scrollTo(0, f * (document.documentElement.scrollHeight - innerHeight)), pos);
  await p.waitForTimeout(1300);
  await p.screenshot({ path: `${sortie}-${i++}.png` });
}
console.log('hauteur', H, 'écrans', (H / h).toFixed(1), erreurs.length ? 'ERREURS ' + erreurs.join(' | ') : 'sans erreur');
await b.close(); await srv.fermer(); process.exit(0);
