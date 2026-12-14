/* À propos : grand titre et l'arbre du logo qui pousse, frise des diplômes, la biologie, formations, travaux, le film. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'a-propos', fichier: 'a-propos', imagePartage: 'grok/microscope' };

export default (c) => {
  const d = c.donnees.cabinet;
  const rdv = (texte, classe = 'bouton', attrs = '') => html`<a class="${classe}" href="${c.site.rdv}" target="_blank" rel="noopener"${brut(attrs ? ' ' + attrs : '')}>${texte}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a>`;
  return html`
<section class="tete-arbre" id="debut">
  <div class="tete-texte">
    <p class="surtitre">${c.t('apropos.tete.sur')}</p>
    <h1 class="tete-titre tete-titre--grand" data-anime="lignes">${c.t('apropos.tete.titre')}</h1>
    <p class="masque-ecran-bas">${c.t('apropos.tete.texte')}</p>
    <p class="tete-actions">${rdv(c.t('commun.rdv'), 'bouton', 'data-action-principale')}</p>
    <p class="ouv-info" data-info-cle><span class="point-vert" aria-hidden="true"></span>${c.t('apropos.tete.info')}</p>
  </div>
  <div class="arbre-grand" data-iris-centre data-visuel>
    <svg class="arbre-svg" viewBox="120 72 784 864" aria-hidden="true" data-effet="arbre-pousse"><use href="/assets/images/arbre.svg#arbre"/></svg>
  </div>
</section>

<section class="diplomes fond-sauge" id="diplomes">
  <div class="conteneur diplomes-grille">
    <div class="section-tete">
      <h2 data-anime="lignes">${c.t('apropos.diplomes.titre')}</h2>
      <p data-anime>${c.t('apropos.diplomes.texte')}</p>
    </div>
    <div class="fil-cadre">
      <span class="fil" aria-hidden="true" data-effet="fil-des-diplomes"></span>
      <ol class="fil-liste">
        ${d.diplomes.map((x) => html`<li><b class="fil-annee">${String(x.annee)}</b><div><h3>${x.titre}</h3><p>${x.lieu}${x.note ? html`<br><span class="fil-note">${x.note}</span>` : ''}</p></div></li>`)}
      </ol>
    </div>
  </div>
</section>

<section class="labo" id="biologie">
  <div class="conteneur labo-grille">
    ${c.media({ nom: 'grok/microscope', alt: c.s('apropos.labo.alt'), classe: 'labo-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="parallaxe"' })}
    <div>
      <h2 data-anime="lignes">${c.t('apropos.labo.titre')}</h2>
      <p data-anime>${c.t('apropos.labo.texte')}</p>
      <h3 class="labo-sous" data-anime>${c.t('apropos.formations.titre')}</h3>
      <p data-anime>${c.t('apropos.formations.p1')}</p>
      <p data-anime>${c.t('apropos.formations.p2')}</p>
    </div>
  </div>
</section>

<section class="travaux fond-blanc" id="travaux">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('apropos.travaux.titre')}</h2>
    <ul class="travaux-liste" data-anime="cascade">
      ${d.travaux.map((t) => html`<li><b>${String(t.annee)}</b><p>${t.texte}</p></li>`)}
    </ul>
  </div>
</section>

<section class="film fond-nuit" id="film">
  <div class="conteneur film-grille">
    ${c.media({ nom: 'affiche-film', alt: c.s('apropos.film.titre'), classe: 'film-affiche', sizes: '(max-width: 760px) 50vw, 260px', attrs: 'data-anime="rideau"' })}
    <div>
      <p class="surtitre">Film · ${String(d.film.annee)}</p>
      <h2 data-anime="lignes">${c.t('apropos.film.titre')}</h2>
      <p data-anime>${c.t('apropos.film.texte')}</p>
      <p class="fin-actions"><a class="bouton bouton--clair" href="${d.film.lien}" target="_blank" rel="noopener">${d.film.lienTexte}<span class="visuellement-cache"> (nouvel onglet)</span></a></p>
    </div>
  </div>
</section>

<section class="bande-fin" id="fin">
  <div class="conteneur bande-grille">
    <div><h2 data-anime="lignes">${c.t('apropos.fin.titre')}</h2><p>${c.t('apropos.fin.texte')}</p></div>
    <p class="bande-actions">${rdv(c.t('commun.rdv'))} ${c.lien('consultations', { classe: 'lien-fleche' })}</p>
  </div>
</section>
`;
};
