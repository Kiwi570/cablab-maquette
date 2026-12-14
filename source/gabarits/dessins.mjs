/* Dessins en code : pictogrammes des motifs, paysage du moment (deux géométries), carte de l'appel final.
   Le paysage n'est pas une image générée : un lieu réel nommé (le Lauragais) se dessine, il ne se génère pas. */
import { html, brut } from '../../outils/gabarit.mjs';

const PICTOS = {
  courbe: '<path d="M6 52 C 16 14, 26 12, 34 40 S 52 58, 66 30"/><path d="M6 62 H66" opacity=".45"/>',
  soleil: '<circle cx="36" cy="40" r="12"/><path d="M36 14 V22 M36 58 V66 M10 40 H18 M54 40 H62 M18 22 L24 28 M48 52 L54 58 M18 58 L24 52 M48 28 L54 22"/>',
  ages: '<circle cx="14" cy="48" r="6"/><circle cx="32" cy="42" r="11"/><circle cx="55" cy="36" r="15"/>',
  constellation: '<path d="M10 50 L26 22 L44 34 L62 14 M26 22 L36 58 L60 50"/><circle cx="10" cy="50" r="3"/><circle cx="26" cy="22" r="3"/><circle cx="44" cy="34" r="3"/><circle cx="62" cy="14" r="3"/><circle cx="36" cy="58" r="3"/><circle cx="60" cy="50" r="3"/>',
  ondes: '<g class="ondes-g" data-effet="ondes-apaisees"><path d="M4 36 C 12 14, 20 14, 28 36 S 44 58, 52 36 S 64 18, 68 30"/><path d="M4 50 C 12 34, 20 34, 28 50 S 44 66, 52 50 S 64 38, 68 46" opacity=".55"/></g>',
};

export const picto = (nom) => brut(`<svg class="picto picto--${nom}" viewBox="0 0 72 72" width="72" height="72" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-fx="trace">${PICTOS[nom] || ''}</svg>`);

/* Paysage : collines du Lauragais dessinées, couleurs pilotées par des variables CSS (saison), arbre du logo,
   chemin pointillé, tracé parcouru (pathLength 1), stations et marqueur posés par le script. */
const GEO = {
  large: {
    vb: '0 0 1600 900',
    c1: 'M0 470 C 200 420 380 452 560 432 S 900 380 1100 410 S 1450 442 1600 402 V900 H0Z',
    c2: 'M0 560 C 180 522 330 542 520 522 S 860 470 1060 500 S 1400 542 1600 502 V900 H0Z',
    sillons: 'M40 600 C 300 560 600 580 900 548 M60 640 C 360 600 640 620 980 588 M820 600 C 1060 560 1300 590 1580 560',
    c3: 'M0 690 C 200 648 420 668 620 650 S 1000 606 1200 634 S 1480 668 1600 628 V900 H0Z',
    chemin: 'M270 826 C 380 800 420 724 530 726 S 720 790 850 742 S 1040 626 1160 636 S 1330 664 1380 596',
    arbre: { x: 1150, y: 300, l: 180, h: 200 },
    cypres: [[300, 470], [326, 474], [700, 452], [1240, 432], [1268, 436], [1480, 432]],
    soleil: [700, 150, 70],
    nuages: [[330, 120, 1], [980, 80, .8], [1380, 170, 1.1]],
    ferme: [780, 430, 1],
    haies: [[180, 520], [240, 528], [610, 512], [1000, 496], [1060, 500], [1500, 512]],
    zone: [0, 0, 1600, 900],
  },
  haut: {
    vb: '0 0 900 900',
    c1: 'M0 250 C 200 214 420 240 600 214 S 820 196 900 204 V900 H0Z',
    c2: 'M0 380 C 180 344 380 372 560 346 S 800 326 900 336 V900 H0Z',
    sillons: 'M40 440 C 300 404 560 424 860 388 M40 500 C 300 464 560 484 860 448',
    c3: 'M0 600 C 220 566 420 592 620 566 S 820 548 900 556 V900 H0Z',
    chemin: 'M130 380 C 360 360 640 380 740 440 S 420 560 240 620 S 260 760 480 780 S 740 800 770 840',
    arbre: { x: 560, y: 40, l: 230, h: 250 },
    cypres: [[90, 248], [116, 252], [420, 236]],
    soleil: [250, 110, 60],
    nuages: [[160, 70, .8], [700, 150, 1]],
    ferme: [330, 222, .9],
    haies: [[70, 360], [120, 366], [600, 340], [650, 346]],
    zone: [0, 0, 900, 900],
  },
};

/* Particules de saison : neige, pétales, rien en été, feuilles ; la forme suit data-saison de la section (CSS). */
const particules = (g) => {
  const [x0, , l, h] = g.zone;
  let graine = 7;
  const alea = () => { graine = (graine * 9301 + 49297) % 233280; return graine / 233280; };
  return Array.from({ length: 26 }, () => {
    const x = Math.round(x0 + alea() * l), t = (9 + alea() * 9).toFixed(1), d = (-alea() * 18).toFixed(1), dx = Math.round(-80 + alea() * 160);
    return `<ellipse class="p-flocon" cx="${x}" cy="-30" rx="5" ry="5" style="--t:${t}s;--d:${d}s;--dx:${dx}px;--h:${h + 60}px"/>`;
  }).join('');
};
const nuage = ([x, y, k]) => `<g class="p-nuage" transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="0" rx="70" ry="22"/><ellipse cx="-38" cy="6" rx="42" ry="16"/><ellipse cx="44" cy="8" rx="46" ry="15"/><ellipse cx="6" cy="-14" rx="36" ry="18"/></g>`;
const ferme = ([x, y, k]) => `<g class="p-ferme" transform="translate(${x} ${y}) scale(${k})"><rect class="p-ferme-mur" x="-46" y="-26" width="92" height="30"/><path class="p-ferme-toit" d="M-54 -24 L0 -48 L54 -24Z"/><rect class="p-ferme-mur" x="40" y="-14" width="34" height="18"/><path class="p-ferme-toit" d="M36 -12 L57 -24 L78 -12Z"/><rect class="p-ferme-porte" x="-8" y="-12" width="14" height="16"/></g>`;

export const paysage = (forme) => {
  const g = GEO[forme];
  return brut(`<svg class="paysage paysage--${forme}" viewBox="${g.vb}" preserveAspectRatio="xMidYMax slice" aria-hidden="true" data-geo="${forme}">
  <rect class="p-ciel" x="-200" y="-200" width="2400" height="2400"/>
  <circle class="p-soleil" cx="${g.soleil[0]}" cy="${g.soleil[1]}" r="${g.soleil[2]}"/>
  <g class="p-nuages">${g.nuages.map(nuage).join('')}</g>
  <path class="p-c1" d="${g.c1}"/>
  <path class="p-c2" d="${g.c2}"/>
  <path class="p-sillons" d="${g.sillons}"/>
  <svg class="p-arbre" x="${g.arbre.x}" y="${g.arbre.y}" width="${g.arbre.l}" height="${g.arbre.h}" viewBox="120 72 784 864"><use href="/assets/images/arbre.svg#arbre"/></svg>
  ${g.cypres.map(([x, y]) => `<ellipse class="p-cypres" cx="${x}" cy="${y - 30}" rx="9" ry="34"/>`).join('')}
  ${ferme(g.ferme)}
  ${g.haies.map(([x, y]) => `<circle class="p-haie" cx="${x}" cy="${y}" r="16"/>`).join('')}
  <path class="p-c3" d="${g.c3}"/>
  <path class="p-chemin" d="${g.chemin}"/>
  <path class="p-trace" d="${g.chemin}" pathLength="1"/>
  <g class="p-stations"></g>
  <g class="p-flocons">${particules(g)}</g>
  <g class="p-marqueur"><circle class="p-halo" r="30"/><circle class="p-point" r="15"/></g>
</svg>`);
};

/* Carte de l'appel final : Toulouse et le cabinet, reliés par un trait qui se trace ; une onde part du cabinet. */
export const carte = (toulouse, cabinet) => brut(`<svg class="carte" viewBox="0 0 600 440" role="img" aria-label="${cabinet}, au sud-est de ${toulouse}" data-boucle-css>
  <g class="carte-courbes" fill="none">
    <path d="M0 330 C 120 300 220 320 330 296 S 520 260 600 276"/><path d="M0 370 C 140 344 250 362 360 340 S 520 310 600 320"/><path d="M0 410 C 160 390 270 402 380 384 S 520 360 600 366"/>
    <path d="M20 250 C 120 230 200 246 280 232"/>
  </g>
  <path class="carte-route" data-effet="trait-toulouse" d="M150 120 C 220 150 250 200 300 220 S 390 260 430 300" pathLength="1"/>
  <circle class="carte-ville" cx="150" cy="120" r="10"/>
  <text class="carte-texte" x="130" y="88">${toulouse}</text>
  <g class="carte-cabinet"><circle class="carte-onde" cx="430" cy="300" r="14"/><circle class="carte-onde carte-onde--2" cx="430" cy="300" r="14"/><circle class="carte-point" cx="430" cy="300" r="12"/></g>
  <text class="carte-texte carte-texte--cabinet" x="300" y="352">${cabinet}</text>
</svg>`);
