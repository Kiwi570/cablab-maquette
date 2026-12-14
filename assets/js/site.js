/* Effets propres à CabLab. Le socle gère l'ouverture, le voile, l'en-tête, le menu, les apparitions et la bibliothèque
   d'effets. Ici : l'intro (trois cercles), le moment « L'année qui vient », et les petites animations du métier.
   Chaque effet propre porte data-effet="nom-du-plan". */
import { demarrer, boucle, etat, versObjet } from './socle/index.js?v=2';

const gsap = window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- Dates : aujourd'hui à Paris ---------- */
function aujourdhui() {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const [a, m, j] = p.split('-').map(Number);
  return new Date(Date.UTC(a, m - 1, j, 12));
}
const plus = (d, jours) => new Date(d.getTime() + jours * 864e5);
const fmtJour = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const fmtMois = new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const fmtMoisSeul = new Intl.DateTimeFormat('fr-FR', { month: 'long', timeZone: 'UTC' });
const jourAn = (d) => (Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - Date.UTC(d.getUTCFullYear(), 0, 1)) / 864e5;

/* Palettes des saisons (milieu de saison), interpolées au jour près. */
const SAISONS = [
  { j: 15, ciel: '#E6ECEF', soleil: '#F6F3EA', c1: '#C9D3CE', c2: '#AEBFB6', c3: '#90A59A', arbre: '#5E786C', cypres: '#3C574D' },
  { j: 105, ciel: '#E8F1E6', soleil: '#FBF3D4', c1: '#C3DAB6', c2: '#9EC690', c3: '#78AC6C', arbre: '#3F7A45', cypres: '#2F5A3A' },
  { j: 196, ciel: '#F4EEDB', soleil: '#FFE7A6', c1: '#E4D29A', c2: '#CDB76C', c3: '#A9A35A', arbre: '#5E7A35', cypres: '#3E5A33' },
  { j: 288, ciel: '#F1E6DB', soleil: '#F8D9B0', c1: '#DCBB94', c2: '#C49468', c3: '#93785A', arbre: '#A4522C', cypres: '#4A4A33' },
];
const CLES = ['ciel', 'soleil', 'c1', 'c2', 'c3', 'arbre', 'cypres'];
const interp = {};
function palette(j) {
  const n = SAISONS.length;
  let i = SAISONS.findIndex((s, k) => j < (SAISONS[(k + 1) % n].j + (k === n - 1 ? 365 : 0)) && j >= s.j);
  if (i < 0) i = n - 1;
  const a = SAISONS[i], b = SAISONS[(i + 1) % n];
  let ja = a.j, jb = b.j + (b.j <= a.j ? 365 : 0), jj = j < ja ? j + 365 : j;
  const t = Math.min(1, Math.max(0, (jj - ja) / (jb - ja)));
  const r = {};
  CLES.forEach((k) => { const cle = a.j + k; (interp[cle] ||= gsap.utils.interpolate(a[k], b[k])); r[k] = interp[cle](t); });
  return r;
}
const saisonDe = (j) => (j < 79 || j >= 355 ? 0 : j < 172 ? 1 : j < 265 ? 2 : 3);

/* ---------- Le moment : l'année qui vient ---------- */
function annee() {
  const sec = $('[data-moment]');
  if (!sec || !gsap || !ST()) return;
  const etapes = JSON.parse(sec.dataset.etapes || '[]');
  const t0 = aujourdhui();
  const fiches = $$('.fiche', sec);

  // Dates réelles écrites dans les fiches.
  etapes.forEach((e, i) => {
    const el = $('[data-date]', fiches[i]);
    if (!el) return;
    if (i === 0) el.textContent = fmtJour.format(t0);
    else if (e.jusqua) el.textContent = `entre ${fmtMoisSeul.format(plus(t0, e.jours))} et ${fmtMois.format(plus(t0, e.jusqua))}`;
    else if (e.jours >= 365) el.textContent = `à partir de ${fmtMois.format(plus(t0, e.jours))}`;
    else el.textContent = `vers le ${fmtJour.format(plus(t0, e.jours))}`;
  });
  const NOMS_SAISONS = ['hiver', 'printemps', 'été', 'automne'];
  const nSaison = $('[data-saison]', sec);

  const temps = etapes.map((e) => (e.jusqua ? (e.jours + e.jusqua) / 2 : e.jours));
  const N = temps.length;
  // Défilement → jour : un arrêt sur chaque étape (70 %), un trajet entre deux (30 %).
  const pas = 1 / N;
  // Arrêt sur l'étape k pendant [k*pas, k*pas + .62*pas], puis trajet vers k+1.
  const jourFin = (p) => {
    p = Math.min(1, Math.max(0, p));
    const k = Math.min(N - 1, Math.floor(p / pas));
    const local = (p - k * pas) / pas;
    if (k === N - 1 || local <= 0.62) return temps[k];
    const u = (local - 0.62) / 0.38;
    const e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
    return temps[k] + (temps[k + 1] - temps[k]) * e;
  };

  const geos = $$('.paysage', sec).map((svg) => ({ svg, path: $('.p-trace', svg), stations: $('.p-stations', svg), marqueur: $('.p-marqueur', svg), table: null }));
  let geo = null;
  const NS = 'http://www.w3.org/2000/svg';
  function mesurer() {
    geo = geos.find((g) => g.svg.getBoundingClientRect().width > 0) || geos[0];
    if (!geo || geo.table) return;
    const L = geo.path.getTotalLength();
    const n = 240; geo.table = [];
    for (let i = 0; i <= n; i++) { const pt = geo.path.getPointAtLength((L * i) / n); geo.table.push([pt.x, pt.y]); }
    geo.stations.innerHTML = '';
    geo.points = temps.map((tj) => {
      const [x, y] = point(tj / 365, geo);
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('class', 'p-station'); c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', y.toFixed(1)); c.setAttribute('r', '11');
      geo.stations.appendChild(c);
      return c;
    });
  }
  function point(f, g) {
    const t = g.table, n = t.length - 1, x = Math.min(n, Math.max(0, f * n)), i = Math.floor(x), r = x - i;
    const a = t[i], b = t[Math.min(n, i + 1)];
    return [a[0] + (b[0] - a[0]) * r, a[1] + (b[1] - a[1]) * r];
  }
  // Repères cliquables posés sur les stations du chemin (coordonnées du dessin → cadre collant).
  const cadre = $('.annee-cadre', sec);
  const reperes = $$('[data-repere]', sec);
  function placerReperes() {
    if (!geo || !geo.table || !reperes.length) return;
    const ctm = geo.svg.getScreenCTM();
    if (!ctm) return;
    const rc = cadre.getBoundingClientRect();
    temps.forEach((tj, i) => {
      const [x, y] = point(tj / 365, geo);
      const pt = new DOMPoint(x, y).matrixTransform(ctm);
      const b = reperes[i];
      if (b) {
        const demi = b.offsetWidth / 2 + 6;
        const x = Math.min(rc.width - demi, Math.max(demi, pt.x - rc.left));
        b.style.left = `${x.toFixed(1)}px`; b.style.top = `${(pt.y - rc.top).toFixed(1)}px`;
      }
    });
  }
  let st = null;
  reperes.forEach((b, i) => b.addEventListener('click', () => {
    if (!st) return;
    const p = Math.min(1, i * pas + 0.3 * pas);
    window.scrollTo({ top: st.start + p * (st.end - st.start), behavior: 'smooth' });
  }));
  const nSem = $('[data-semaine]', sec), nMois = $('[data-mois]', sec);
  let actif = -1, semaine = -1, saison = -1;
  function rendre(p) {
    if (!geo || !geo.table) return;
    const jr = jourFin(p);
    const f = jr / 365;
    const [x, y] = point(f, geo);
    geo.marqueur.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    geo.path.style.strokeDashoffset = String(1 - f);
    const date = plus(t0, jr);
    const pal = palette(jourAn(date));
    CLES.forEach((k) => sec.style.setProperty(`--${k}`, pal[k]));
    let k = 0; temps.forEach((tj, i) => { if (jr >= tj - 0.5) k = i; });
    if (k !== actif) {
      actif = k;
      fiches.forEach((el, i) => el.classList.toggle('actif', i === k));
      geo.points?.forEach((c, i) => c.classList.toggle('atteinte', i <= k));
      reperes.forEach((b, i) => { b.classList.toggle('atteint', i <= k); b.classList.toggle('actuel', i === k); b.setAttribute('aria-current', i === k ? 'step' : 'false'); });
    }
    const sz = saisonDe(jourAn(date));
    if (sz !== saison) { saison = sz; sec.dataset.saison = String(sz); }
    const s = Math.round(jr / 7);
    if (s !== semaine) { semaine = s; nSem.textContent = String(s); nMois.textContent = fmtMois.format(date); if (nSaison) nSaison.textContent = NOMS_SAISONS[saisonDe(jourAn(date))]; }
  }
  mesurer();
  const etat = { p: 0 };
  rendre(0);
  placerReperes();
  const tw = gsap.to(etat, {
    p: 1, ease: 'none',
    scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true,
      onRefresh: (self) => { st = self; geo = null; mesurer(); actif = -1; rendre(etat.p); placerReperes(); } },
    onUpdate: () => rendre(etat.p),
  });
  st = tw.scrollTrigger;
  // Changement de géométrie (rotation, fenêtre) : nouvelle table au prochain rafraîchissement.
  matchMedia('(max-aspect-ratio: 5/4)').addEventListener('change', () => { geos.forEach((g) => { g.table = null; }); });
}

/* ---------- Petites animations ---------- */
function cerclesRespirent() {
  const wrap = $('.cercles');
  if (!wrap || !gsap) return;
  const cs = $$('.cercle', wrap);
  // Avec une souris, chaque cercle suit un peu le pointeur, à sa profondeur ; il revient au repos sans dériver.
  const prof = [[-18, -12], [14, -16], [-8, 20]];
  const cible = { x: 0, y: 0 }, pos = { x: 0, y: 0 };
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const zone = wrap.closest('section');
    zone.addEventListener('pointermove', (e) => { const r = zone.getBoundingClientRect(); cible.x = ((e.clientX - r.left) / r.width - 0.5) * 2; cible.y = ((e.clientY - r.top) / r.height - 0.5) * 2; });
    zone.addEventListener('pointerleave', () => { cible.x = 0; cible.y = 0; });
  }
  // Boucle discrète du premier écran : chaque cercle respire, décalé ; arrêtée hors écran par boucle().
  boucle(wrap, (dt, t) => {
    const k = 1 - Math.pow(0.001, Math.min(dt, 0.1));
    pos.x += (cible.x - pos.x) * k; pos.y += (cible.y - pos.y) * k;
    if (Math.abs(pos.x) < 0.0005) pos.x = 0; if (Math.abs(pos.y) < 0.0005) pos.y = 0;
    cs.forEach((c, i) => { const s = 1 + 0.06 * Math.sin(t * 1.1 + i * 2.1); const x = pos.x * prof[i][0]; const y = 12 * Math.sin(t * 0.8 + i * 1.7) + pos.y * prof[i][1]; c.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${s.toFixed(4)})`; });
  });
}

function vennRejoint() {
  const v = $('.venn');
  if (!v || !gsap) return;
  const [a, b, c] = $$('.venn-c', v);
  const tl = gsap.timeline({ scrollTrigger: { trigger: '.approche', start: 'top 70%', end: 'center 45%', scrub: 0.5 } });
  tl.fromTo(a, { x: -34, y: -10 }, { x: 0, y: 0, ease: 'none' }, 0).fromTo(b, { x: 34, y: -10 }, { x: 0, y: 0, ease: 'none' }, 0).fromTo(c, { y: 40 }, { y: 0, ease: 'none' }, 0);
}

function ondes() {
  $$('.ondes-g').forEach((g) => ST().create({ trigger: g.closest('.motif, .pourqui-carte') || g.closest('svg'), start: 'top 80%', onEnter: () => g.classList.add('apaise') }));
}

function tubes() {
  const liste = $('.tubes');
  if (!liste) return;
  $$('.tube-liquide', liste).forEach((liq, i) => {
    const n = parseFloat(getComputedStyle(liq.closest('.tube-bloc')).getPropertyValue('--niveau')) || 0.6;
    gsap.fromTo(liq, { scaleY: 0.04 }, { scaleY: n, ease: 'none', scrollTrigger: { trigger: liste, start: `top ${88 - i * 3}%`, end: 'center 50%', scrub: 0.6 } });
  });
}

function choixHonoraires() {
  const p = $('[data-honoraires]');
  if (!p) return;
  const cas = JSON.parse(p.dataset.honoraires);
  const total = $('[data-total]', p), cond = $('[data-condition]', p);
  const parts = $$('.piece-part', p), leg = $$('.piece-l', p);
  const ong = $$('.piece-onglet', p);
  const euros = (n) => `${n}\u00a0€`;
  const montre = (i) => {
    const h = cas[i];
    ong.forEach((b, j) => b.setAttribute('aria-pressed', j === i ? 'true' : 'false'));
    const de = { v: parseInt(total.textContent, 10) || h.total };
    if (gsap) gsap.to(de, { v: h.total, duration: 0.6, ease: 'power2.out', onUpdate: () => { total.textContent = euros(Math.round(de.v)); } });
    else total.textContent = euros(h.total);
    cond.textContent = h.condition ? `${h.titre}, ${h.condition}` : h.titre;
    parts.forEach((x, j) => { const q = h.parts[j]; x.style.setProperty('--part', q ? q.montant / h.total : 0); x.toggleAttribute('data-vide', !q); });
    leg.forEach((l, j) => { const q = h.parts[j]; l.hidden = !q; if (q) { $('[data-part-m]', l).textContent = euros(q.montant); $('[data-part-t]', l).textContent = q.texte; } });
    p.querySelector('.piece-legende').style.setProperty('--c2', h.parts.length > 1 ? '60fr' : '0fr');
    p.querySelector('.piece-legende').style.setProperty('--c1', h.parts.length > 1 ? '35fr' : '1fr');
    if (ST()) requestAnimationFrame(() => ST().refresh());
  };
  ong.forEach((b, i) => b.addEventListener('click', () => montre(i)));
}

function piece() {
  const p = $('.piece');
  if (!p) return;
  const parts = $$('.piece-part', p);
  gsap.fromTo(parts, { scaleX: 0 }, { scaleX: 1, stagger: 0.15, ease: 'none', scrollTrigger: { trigger: p, start: 'top 80%', end: 'top 35%', scrub: 0.5, onLeave: () => p.classList.add('partagee'), onEnterBack: () => p.classList.remove('partagee') } });
}

function frise() {
  const f = $('.frise');
  if (!f) return;
  gsap.fromTo(f, { '--frise': 0 }, { '--frise': 1, ease: 'none', scrollTrigger: { trigger: f, start: 'top 85%', end: 'top 45%', scrub: 0.5 } });
  gsap.fromTo($$('li', f), { y: 26 }, { y: 0, ease: 'none', stagger: 0.12, scrollTrigger: { trigger: f, start: 'top 90%', end: 'top 50%', scrub: 0.5 } });
}

function carte() {
  const c = $('.carte');
  if (!c) return;
  gsap.fromTo($('.carte-route', c), { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: c, start: 'top 85%', end: 'center 50%', scrub: 0.6 } });
  gsap.fromTo($('.carte-cabinet', c), { scale: 0.2, transformOrigin: '50% 50%' }, { scale: 1, transformOrigin: '50% 50%', ease: 'back.out(2)', scrollTrigger: { trigger: c, start: 'center 60%', toggleActions: 'play none none reverse' } });
}

/* ---------- Pages intérieures ---------- */
function deroule() {
  const l = $('.etapes-ligne');
  if (!l) return;
  const vertical = () => matchMedia('(max-width: 900px)').matches;
  const etapes = $$('.etape');
  const n = etapes.length;
  gsap.fromTo(l, { scaleX: vertical() ? 1 : 0, scaleY: vertical() ? 0 : 1 }, { scaleX: 1, scaleY: 1, ease: 'none',
    scrollTrigger: { trigger: '.etapes-cadre', start: 'top 80%', end: 'bottom 60%', scrub: 0.5, invalidateOnRefresh: true,
      onUpdate: (self) => etapes.forEach((li, i) => li.classList.toggle('atteinte', self.progress >= i / Math.max(1, n - 1) - 0.04)) } });
}
function marqueurs() {
  $$('.marqueurs').forEach((m) => gsap.fromTo(m.children, { y: -22 }, { y: 0, stagger: 0.06, ease: 'none', scrollTrigger: { trigger: m.closest('.famille'), start: 'top 92%', end: 'top 62%', scrub: 0.5 } }));
}
function arbre() {
  const a = $('.arbre-svg');
  if (!a) return;
  // L'arbre du logo pousse depuis ses racines (découpe), puis respire doucement.
  if (etat.arrivee !== 'retour') gsap.fromTo(a, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'power2.out', delay: etat.arrivee === 'intro' ? 2.2 : 0.4 });
  gsap.fromTo(a, { scale: 0.97 }, { scale: 1, transformOrigin: '50% 100%', ease: 'none', scrollTrigger: { trigger: '.tete-arbre', start: 'top top', end: 'bottom top', scrub: 0.5 } });
}
function fil() {
  const f = $('.fil');
  if (!f) return;
  gsap.fromTo(f, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.fil-cadre', start: 'top 80%', end: 'bottom 60%', scrub: 0.5 } });
}
function barresHono() {
  $$('.hono-barre').forEach((b) => gsap.fromTo(b.children, { scaleX: 0 }, { scaleX: 1, stagger: 0.15, ease: 'none', scrollTrigger: { trigger: b, start: 'top 90%', end: 'top 60%', scrub: 0.5 } }));
}

/* Une question dépliée change la hauteur de la page : positions recalculées tout de suite. */
document.addEventListener('toggle', (e) => { if (e.target.matches && e.target.matches('details') && ST()) ST().refresh(); }, true);

/* ---------- Démarrage ---------- */
demarrer({
  preparer() {
    if (!gsap) return;
    annee();
    cerclesRespirent();
    vennRejoint();
    ondes();
    tubes();
    piece();
    choixHonoraires();
    frise();
    carte();
    deroule();
    marqueurs();
    arbre();
    fil();
    barresHono();
  },
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-cercles .oc', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.55, stagger: 0.18 }, 0.05)
      .fromTo('.ouverture-nom, .ouverture-ligne', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.08 }, 0.35)
      .to('.ouverture-nom, .ouverture-ligne', { opacity: 0, duration: 0.25 }, 0.95);
    versObjet(tl, { a: 1.0 });
    if ($('.ouv-l')) {
      tl.fromTo('.ouv-l', { opacity: 0, yPercent: 40 }, { opacity: 1, yPercent: 0, duration: 0.7, stagger: 0.1 }, 1.45)
        .call(() => document.documentElement.classList.add('ouv-jouee'), null, 2.3);
    }
    return tl;
  },
  etatFinal() {
    document.documentElement.classList.add('ouv-jouee');
    if (gsap) gsap.set('.ouv-l', { clearProps: 'transform,opacity' });
  },
  arrivee() {
    if (!gsap || !$('.ouv-l')) { document.documentElement.classList.add('ouv-jouee'); return; }
    gsap.fromTo('.ouv-l', { opacity: 0, yPercent: 40 }, { opacity: 1, yPercent: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out', delay: 0.15, onComplete: () => document.documentElement.classList.add('ouv-jouee') });
  },
});
