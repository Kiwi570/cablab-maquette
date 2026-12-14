/* Infos pratiques (contact) : adresse en très grand et carte dessinée, cabinet ou visio, honoraires, rendez-vous, question simulée. */
import { html, brut } from '../../outils/gabarit.mjs';
import { carte } from '../gabarits/dessins.mjs';

export const page = { cle: 'infos-pratiques', fichier: 'infos-pratiques', imagePartage: 'cabinet' };

export default (c) => {
  const d = c.donnees.cabinet;
  const rdv = (texte, classe = 'bouton', attrs = '') => html`<a class="${classe}" href="${c.site.rdv}" target="_blank" rel="noopener"${brut(attrs ? ' ' + attrs : '')}>${texte}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a>`;
  return html`
<section class="tete-adresse fond-nuit" id="debut">
  <div class="conteneur tete-adresse-grille">
    <div>
      <p class="surtitre">${c.t('pages.infos-pratiques.nav')}</p>
      <h1 class="tete-titre tete-titre--grand" data-anime="lignes">${c.t('infos.tete.titre')}</h1>
      <p class="adresse-ville">${c.t('infos.tete.ville')}</p>
      <p class="masque-ecran-bas">${c.t('infos.tete.texte')}</p>
      <p class="tete-actions">${rdv(c.t('commun.rdv'), 'bouton bouton--clair', 'data-action-principale')}</p>
      <p class="ouv-info" data-info-cle><span class="point-vert" aria-hidden="true"></span>${c.t('infos.tete.info')}</p>
    </div>
    <div class="tete-carte" data-iris-centre data-visuel>${carte('Toulouse', 'Labastide-Beauvoir')}</div>
  </div>
</section>

<section class="lieux" id="lieux">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('infos.lieux.titre')}</h2>
    <div class="lieux-grille">
      <article class="lieu">
        ${c.media({ nom: 'cabinet', alt: 'La façade du cabinet, 11 bis avenue du Lauragais à Labastide-Beauvoir', classe: 'lieu-media', cadrage: '50% 45%', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-anime="rideau"' })}
        <h3>${c.t('infos.lieux.cabinet')}</h3>
        <p>${c.t('infos.lieux.cabinetTexte')}</p>
      </article>
      <article class="lieu">
        <div class="visio" aria-hidden="true" data-visuel data-boucle-css>
          <svg class="visio-dessin" viewBox="0 0 320 220">
            <rect class="v-ecran" x="40" y="18" width="240" height="150" rx="12"/>
            <path class="v-socle" d="M14 178 H306 L292 196 H28Z"/>
            <circle class="v-tete" cx="160" cy="70" r="22"/><path class="v-buste" d="M118 140 C122 112 140 100 160 100 S198 112 202 140Z"/>
            <g class="v-onde" data-effet="visio-signal">${brut(Array.from({ length: 9 }, (_, i) => `<rect x="${222 + i * 6}" y="128" width="3" height="20" rx="1.5" style="--i:${i}"/>`).join(''))}</g>
            <circle class="v-direct" cx="64" cy="40" r="5"/>
          </svg>
        </div>
        <h3>${c.t('infos.lieux.visio')}</h3>
        <p>${c.t('infos.lieux.visioTexte')}</p>
      </article>
    </div>
  </div>
</section>

<section class="hono-detail fond-sauge" id="honoraires">
  <div class="conteneur">
    <div class="section-tete">
      <h2 data-anime="lignes">${c.t('infos.honoraires.titre')}</h2>
      <p data-anime>${c.t('infos.honoraires.texte')}</p>
    </div>
    <ul class="hono-lignes">
      ${d.honoraires.map((h) => html`<li class="hono-ligne">
        <div class="hono-tete"><h3>${h.titre}</h3>${h.condition ? html`<p>${h.condition}</p>` : ''}</div>
        <p class="hono-total" data-prix>${`${h.total} €`}</p>
        <div class="hono-barre" aria-hidden="true">${h.parts.length ? brut(h.parts.map((p, i) => `<span class="hono-part hono-part--${i}" style="--part:${p.montant / h.total}" data-effet="barres-honoraires"></span>`).join('')) : brut('<span class="hono-part hono-part--2" style="--part:1" data-effet="barres-honoraires"></span>')}</div>
        ${h.parts.length ? html`<dl class="hono-parts">${h.parts.map((p) => html`<div><dt data-prix>${`${p.montant} €`}</dt><dd>${p.texte}</dd></div>`)}</dl>` : ''}
      </li>`)}
    </ul>
    <p data-anime>${c.t('infos.honoraires.acss')}</p>
    <p data-anime>${c.t('infos.honoraires.difficultes')}</p>
  </div>
</section>

<section class="rdv-bande fond-nuit" id="rendez-vous">
  <div class="conteneur bande-grille">
    <div><h2 data-anime="lignes">${c.t('infos.rdv.titre')}</h2><p>${c.t('infos.rdv.texte')}</p></div>
    <p class="bande-actions">${rdv(c.t('infos.rdv.action'), 'bouton bouton--clair')}</p>
  </div>
</section>

<section class="question" id="question">
  <div class="conteneur question-grille">
    <div>
      <h2 data-anime="lignes">${c.t('infos.question.titre')}</h2>
      <p data-anime>${c.t('infos.question.texte')}</p>
    </div>
    <form data-formulaire class="formulaire" action="#" novalidate>
      <div class="champ"><label for="f-nom">${c.t('infos.question.nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
      <div class="champ"><label for="f-email">${c.t('infos.question.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
      <div class="champ"><label for="f-sujet">${c.t('infos.question.sujet')}</label>
        <select id="f-sujet" name="sujet">
          <option value="cabinet">${c.t('infos.question.sujetCabinet')}</option>
          <option value="visio">${c.t('infos.question.sujetVisio')}</option>
          <option value="honoraires">${c.t('infos.question.sujetHonoraires')}</option>
          <option value="autre" selected>${c.t('infos.question.sujetAutre')}</option>
        </select></div>
      <div class="champ"><label for="f-message">${c.t('infos.question.message')}</label><textarea id="f-message" name="message" rows="4" required></textarea></div>
      <p class="mention-donnees">${c.tb('infos.question.donnees')}</p>
      <button type="submit" class="bouton">${c.t('infos.question.envoyer')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>
`;
};
