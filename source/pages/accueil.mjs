/* Accueil de CabLab (Dr Estelle Zuily) : direction « L'année qui vient ».
   Plan : ouverture (trois cercles), motifs, approche, LE MOMENT (l'année qui vient), bilans, honoraires, la docteure,
   ressources, appel final avec la carte dessinée. */
import { html, brut } from '../../outils/gabarit.mjs';
import { picto, paysage, carte } from '../gabarits/dessins.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/cercle-assiette' };

const euros = (n) => `${n} €`;

export default (c) => {
  const d = c.donnees.cabinet;
  const rdv = (texte, classe = 'bouton', attrs = '') => html`<a class="${classe}" href="${c.site.rdv}" target="_blank" rel="noopener"${brut(attrs ? ' ' + attrs : '')}>${texte}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a>`;
  const etapesJson = JSON.stringify(d.etapes.map(({ id, jours, jusqua }) => ({ id, jours, jusqua: jusqua || null })));
  const parcours = d.honoraires[0];
  return html`
<section class="ouv ecran" id="debut">
  <div class="ouv-texte">
    <p class="surtitre ouv-sur masque-ecran-bas">${c.t('accueil.hero.sur')}</p>
    <h1 class="ouv-titre" data-anime="gsap"><span class="ouv-l">${c.t('accueil.hero.t1')}</span> <span class="ouv-l">${c.t('accueil.hero.t2')}</span> <span class="ouv-l">${c.t('accueil.hero.t3')}</span></h1>
    <p class="ouv-intro masque-ecran-bas masque-ecran-tres-bas">${c.t('accueil.hero.texte')}</p>
    <p class="ouv-actions">
      ${rdv(c.t('accueil.hero.action'), 'bouton', 'data-action-principale data-survol="magnetique"')}
      <a class="lien-fleche masque-ecran-bas" href="#annee">${c.t('accueil.hero.action2')}</a>
    </p>
    <p class="ouv-info" data-info-cle><span class="point-vert" aria-hidden="true"></span>${c.t('accueil.hero.info')}</p>
  </div>
  <div class="cercles" data-iris-centre>
    <svg class="anneaux" viewBox="0 0 100 100" aria-hidden="true" data-boucle-css><circle class="anneau anneau--1" cx="50" cy="50" r="49" data-effet="anneaux-tournent"/><circle class="anneau anneau--2" cx="50" cy="50" r="44"/><circle class="anneau-point" cx="50" cy="1" r="1.1"/><circle class="anneau-point anneau-point--2" cx="94" cy="50" r=".9"/></svg>
    <div class="cercle cercle--1" data-effet="cercles-respirent">${c.media({ nom: 'grok/cercle-eau', alt: c.s('accueil.hero.corps'), priorite: true, classe: 'cercle-media', sizes: '(max-width: 760px) 46vw, 26vw' })}</div>
    <div class="cercle cercle--2" data-effet="cercles-respirent">${c.media({ nom: 'grok/cercle-assiette', alt: c.s('accueil.hero.vie'), priorite: true, classe: 'cercle-media', sizes: '(max-width: 760px) 46vw, 26vw' })}</div>
    <span class="cercle-nom cercle-nom--1" aria-hidden="true">${c.t('accueil.hero.corps')}</span><span class="cercle-nom cercle-nom--2" aria-hidden="true">${c.t('accueil.hero.vie')}</span>
    <div class="cercle cercle--3" data-effet="cercles-respirent">${c.media({ nom: 'grok/cercle-feuille', alt: c.s('accueil.hero.env'), priorite: true, classe: 'cercle-media', sizes: '(max-width: 760px) 46vw, 26vw' })}</div>
    <span class="cercle-nom cercle-nom--3" aria-hidden="true">${c.t('accueil.hero.env')}</span>
  </div>
</section>

<section class="motifs fond-sauge" id="motifs">
  <div class="conteneur motifs-grille">
    <div class="motifs-tete">
      <p class="surtitre">${c.t('accueil.motifs.sur')}</p>
      <h2 data-anime="lignes">${c.t('accueil.motifs.titre')}</h2>
      <p data-anime>${c.t('accueil.motifs.texte')}</p>
      <p data-anime>${c.lien('consultations', { ancre: 'pour-qui', classe: 'lien-fleche', texte: c.t('accueil.motifs.lien') })}</p>
    </div>
    <ol class="motifs-liste" data-visuel>
      ${d.motifs.map((m, i) => html`<li class="motif" style="--i:${i}">
        ${picto(m.picto)}
        <div><h3>${m.titre}</h3><p>${m.detail}</p></div>
      </li>`)}
    </ol>
  </div>
</section>

<section class="approche" id="approche">
  <div class="conteneur approche-grille">
    ${c.media({ nom: 'grok/approche', alt: c.s('accueil.approche.alt'), classe: 'approche-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="parallaxe"' })}
    <div class="approche-texte">
      <p class="surtitre">${c.t('accueil.approche.sur')}</p>
      <h2 data-anime="lignes">${c.t('accueil.approche.titre')}</h2>
      <p data-anime>${c.t('accueil.approche.p1')}</p>
      <p data-anime>${c.t('accueil.approche.p2')}</p>
      <div class="venn" aria-hidden="true">
        <span class="venn-c venn-c1" data-effet="cercles-se-rejoignent"></span><span class="venn-c venn-c2"></span><span class="venn-c venn-c3"></span><b class="venn-n venn-n1">${c.t('accueil.approche.c1')}</b><b class="venn-n venn-n2">${c.t('accueil.approche.c2')}</b><b class="venn-n venn-n3">${c.t('accueil.approche.c3')}</b>
      </div>
      <p class="visuellement-cache">${c.t('accueil.approche.c1')}, ${c.t('accueil.approche.c2')}, ${c.t('accueil.approche.c3')}.</p>
      <p data-anime>${c.t('accueil.approche.p3')}</p>
    </div>
  </div>
</section>

<section class="annee" id="annee" data-moment data-scene data-entete-cache data-masque-barre data-effet="annee-qui-vient" data-etapes='${brut(etapesJson.replace(/'/g, '&#39;'))}'>
  <div class="annee-cadre" data-collant data-boucle-css>
    ${paysage('large')}
    ${paysage('haut')}
    <div class="annee-panneau">
      <p class="surtitre">${c.t('accueil.annee.sur')}</p>
      <h2 class="annee-titre">${c.t('accueil.annee.titre')}</h2>
      <p class="annee-consigne masque-ecran-bas">${c.t('accueil.annee.texte')}</p>
      <ol class="annee-fiches">
        ${d.etapes.map((e, i) => html`<li class="fiche${i === 0 ? ' actif' : ''}" data-i="${i}">
          <p class="fiche-quand"><span class="fiche-num">${String(i + 1)}</span> ${e.quand}</p>
          <p class="fiche-date" data-date></p>
          <h3>${e.titre}</h3>
          <p class="fiche-texte">${e.texte}</p>
          ${i === d.etapes.length - 1 ? html`<p class="fiche-action">${rdv(c.t('accueil.annee.action'))}</p>` : ''}
        </li>`)}
      </ol>
      <p class="annee-note masque-ecran-bas">${c.t('accueil.annee.note')}</p>
    </div>
    <div class="annee-reperes" role="group" aria-label="${c.s('accueil.annee.aller')}">
      ${d.etapes.map((e, i) => html`<button type="button" class="repere${[1, 4].includes(i) ? ' repere--haut' : ''}" data-repere="${String(i)}"><span class="visuellement-cache">${c.t('accueil.annee.allerA')} </span><span class="repere-pastille">${e.court}</span></button>`)}
    </div>
    <p class="annee-instrument" aria-hidden="true"><span class="instr-n" data-semaine>0</span><span class="instr-l">${c.t('accueil.annee.semaine')}</span><span class="instr-m" data-mois></span><span class="instr-s" data-saison></span></p>
  </div>
</section>

<section class="bilans" id="bilans">
  <div class="conteneur">
    <div class="bilans-tete">
      <p class="surtitre">${c.t('accueil.bilans.sur')}</p>
      <h2 data-anime="lignes">${c.t('accueil.bilans.titre')}</h2>
      <p data-anime>${c.t('accueil.bilans.texte')}</p>
    </div>
    <ul class="tubes" data-visuel data-boucle-css>
      ${d.bilans.map((b, i) => html`<li class="tube-bloc tube--${b.id}" style="--niveau:${b.niveau};--i:${i}">
        <span class="tube" aria-hidden="true"><span class="tube-liquide" data-effet="tubes-se-remplissent"></span><span class="tube-bouchon"></span><span class="tube-bulle"></span><span class="tube-bulle"></span><span class="tube-bulle"></span></span>
        <div class="tube-texte"><h3>${b.titre}</h3><p class="puces">${b.marqueurs.map((m) => html`<span>${m}</span>`)}</p></div>
      </li>`)}
    </ul>
    <p class="bilans-lien" data-anime>${c.lien('consultations', { ancre: 'bilans', classe: 'lien-fleche', texte: c.t('accueil.bilans.lien') })}</p>
  </div>
</section>

<section class="honoraires fond-sauge" id="honoraires">
  <div class="conteneur hono-grille">
    <div>
      <p class="surtitre">${c.t('accueil.honoraires.sur')}</p>
      <h2 data-anime="lignes">${c.t('accueil.honoraires.titre')}</h2>
      <p data-anime>${c.t('accueil.honoraires.texte')}</p>
    </div>
    <div class="piece" data-visuel data-honoraires='${brut(JSON.stringify(d.honoraires).replace(/'/g, '&#39;'))}'>
      <div class="piece-choix" role="group" aria-label="${c.s('accueil.honoraires.choix')}">
        ${d.honoraires.map((h, i) => html`<button type="button" class="piece-onglet" data-cas="${String(i)}" aria-pressed="${i === 0 ? 'true' : 'false'}">${h.court}</button>`)}
      </div>
      <p class="piece-total" data-prix aria-live="polite"><span data-total>${euros(parcours.total)}</span></p>
      <p class="piece-condition" data-condition>${parcours.titre}, ${parcours.condition}</p>
      <div class="piece-barre" aria-hidden="true">
        <span class="piece-part piece-part--am" data-effet="honoraires-se-partagent" style="--part:${parcours.parts[0].montant / parcours.total}"></span><span class="piece-part piece-part--comp" style="--part:${parcours.parts[1].montant / parcours.total}"></span>
      </div>
      <dl class="piece-legende">
        <div class="piece-l piece-l--am"><dt data-prix data-part-m="0">${euros(parcours.parts[0].montant)}</dt><dd data-part-t="0">${parcours.parts[0].texte}</dd></div>
        <div class="piece-l piece-l--comp"><dt data-prix data-part-m="1">${euros(parcours.parts[1].montant)}</dt><dd data-part-t="1">${parcours.parts[1].texte}</dd></div>
      </dl>
      <ul class="hono-autres">
        <li>${c.t('accueil.honoraires.acss')}</li>
        <li>${c.t('accueil.honoraires.difficultes')}</li>
      </ul>
      <p>${c.lien('infos-pratiques', { ancre: 'honoraires', classe: 'lien-fleche', texte: c.t('accueil.honoraires.lien') })}</p>
    </div>
  </div>
</section>

<section class="docteure" id="docteure">
  <div class="conteneur docteure-grille">
    ${c.media({ nom: 'grok/microscope', alt: c.s('apropos.labo.alt'), classe: 'docteure-media', sizes: '(max-width: 760px) 80vw, 30vw', attrs: 'data-anime="rideau"' })}
    <div>
      <p class="surtitre">${c.t('accueil.docteure.sur')}</p>
      <h2 data-anime="lignes">${c.t('accueil.docteure.titre')}</h2>
      <p data-anime>${c.t('accueil.docteure.texte')}</p>
      <ol class="frise">
        <li style="--i:0" data-effet="frise-annees"><b>1999</b><span>${c.t('accueil.docteure.an1')}</span></li>
        <li style="--i:1"><b>2009</b><span>${c.t('accueil.docteure.an2')}</span></li>
        <li style="--i:2"><b>2015</b><span>${c.t('accueil.docteure.an3')}</span></li>
        <li style="--i:3"><b>2016</b><span>${c.t('accueil.docteure.an4')}</span></li>
        <li style="--i:4"><b>2019</b><span>${c.t('accueil.docteure.an5')}</span></li>
      </ol>
      <p>${c.lien('a-propos', { classe: 'lien-fleche', texte: c.t('accueil.docteure.lien') })}</p>
    </div>
  </div>
</section>

<section class="ress fond-blanc" id="ressources">
  <div class="conteneur">
    <div class="ress-tete">
      <div><p class="surtitre">${c.t('accueil.ressources.sur')}</p><h2 data-anime="lignes">${c.t('accueil.ressources.titre')}</h2></div>
      <p>${c.lien('ressources', { classe: 'lien-fleche', texte: c.t('accueil.ressources.lien') })}</p>
    </div>
    <div class="ress-defile" data-galerie tabindex="0" role="region" aria-label="Ressources"><ul class="ress-cartes" data-anime="cascade">
      ${d.ressources.map((r) => html`<li class="ress-carte">
        ${c.media({ nom: r.image, alt: '', classe: 'ress-media', sizes: '(max-width: 760px) 90vw, 30vw' })}
        <p class="etiquette">${r.type}</p>
        <h3>${c.lien('ressources', { ancre: r.id, texte: r.titre })}</h3>
      </li>`)}
      <li class="ress-carte ress-film">
        <div class="film-cadre">${c.media({ nom: 'affiche-film', alt: d.film.titre, classe: 'film-mini', sizes: '160px' })}</div>
        <p class="etiquette">${c.t('accueil.ressources.film')} · ${String(d.film.annee)}</p>
        <h3>${c.lien('ressources', { ancre: 'film', texte: d.film.titre })}</h3>
        <p>${c.t('accueil.ressources.filmTexte')}</p>
      </li>
    </ul></div>
  </div>
</section>

<section class="fin fond-nuit" id="rendez-vous">
  <div class="conteneur fin-grille">
    <div>
      <h2 data-anime="lignes">${c.t('accueil.fin.titre')}</h2>
      <p data-anime>${c.t('accueil.fin.texte')}</p>
      <p class="fin-actions" data-anime>${rdv(c.t('accueil.fin.action'), 'bouton bouton--clair')} ${c.lien('infos-pratiques', { classe: 'lien-fleche', texte: c.t('accueil.fin.infos') })}</p>
    </div>
    ${carte(c.s('accueil.fin.toulouse'), c.s('accueil.fin.cabinet'))}
  </div>
</section>
`;
};
