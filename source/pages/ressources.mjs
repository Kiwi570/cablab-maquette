/* Ressources : grand titre puis bandeau photo, deux articles (résumé visible), podcast, film, fin courte. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'ressources', fichier: 'ressources', imagePartage: 'grok/ressources-ouverture' };

export default (c) => {
  const d = c.donnees.cabinet;
  const rdv = (texte, classe = 'bouton', attrs = '') => html`<a class="${classe}" href="${c.site.rdv}" target="_blank" rel="noopener"${brut(attrs ? ' ' + attrs : '')}>${texte}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a>`;
  const articles = d.ressources.filter((r) => r.type === 'Article');
  const podcast = d.ressources.find((r) => r.type === 'Podcast');
  return html`
<section class="tete-bandeau" id="debut">
  <div class="conteneur tete-bandeau-texte">
    <div>
      <h1 class="tete-titre tete-titre--grand" data-anime="lignes">${c.t('ressources.tete.titre')}</h1>
      <p class="ouv-info" data-info-cle><span class="point-vert" aria-hidden="true"></span>${c.t('ressources.tete.info')}</p>
    </div>
    <div>
      <p class="masque-ecran-bas">${c.t('ressources.tete.texte')}</p>
      <p class="tete-actions"><a class="bouton" href="#articles" data-action-principale>${c.t('ressources.articles.titre')}</a></p>
    </div>
  </div>
  ${c.media({ nom: 'grok/ressources-ouverture', alt: c.s('ressources.tete.alt'), priorite: true, classe: 'bandeau-media', cadrage: '60% 55%', sizes: '100vw', attrs: 'data-fx="parallaxe" data-iris-centre' })}
</section>

<section class="articles" id="articles">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('ressources.articles.titre')}</h2>
    ${articles.map((a, i) => html`<article class="article${i % 2 ? ' article--inverse' : ''}" id="${a.id}">
      ${c.media({ nom: a.image, alt: '', classe: 'article-media', sizes: '(max-width: 760px) 100vw, 44vw', attrs: 'data-anime="rideau"' })}
      <div class="article-texte">
        <p class="etiquette">${a.type}</p>
        <h3>${a.titre}</h3>
        <p>${a.resume}</p>
        <p class="article-points-titre">${c.t('ressources.articles.points')}</p>
        <p class="puces">${a.points.map((p) => html`<span>${p}</span>`)}</p>
      </div>
    </article>`)}
  </div>
</section>

<section class="podcast fond-nuit" id="podcast">
  <div class="conteneur podcast-grille">
    <div>
      <p class="surtitre">${c.t('ressources.podcast.titre')}</p>
      <h2 data-anime="lignes">${podcast.titre}</h2>
      <p data-anime>${podcast.resume}</p>
      <p class="fin-actions"><a class="bouton bouton--clair" href="${podcast.lien}" target="_blank" rel="noopener">${podcast.lienTexte}<span class="visuellement-cache"> (nouvel onglet)</span></a></p>
    </div>
    <div class="podcast-visuel">
      ${c.media({ nom: podcast.image, alt: '', classe: 'podcast-media', sizes: '(max-width: 760px) 100vw, 44vw' })}
      <div class="egaliseur" aria-hidden="true" data-boucle-css>${brut(Array.from({ length: 24 }, (_, i) => `<span style="--i:${i}" data-effet="onde-podcast"></span>`).join(''))}</div>
    </div>
  </div>
</section>

<section class="film-ress" id="film">
  <div class="conteneur film-grille">
    ${c.media({ nom: 'affiche-film', alt: d.film.titre, classe: 'film-affiche', sizes: '(max-width: 760px) 50vw, 260px', attrs: 'data-anime="rideau"' })}
    <div>
      <p class="surtitre">${c.t('ressources.film.titre')} · ${String(d.film.annee)}</p>
      <h2 data-anime="lignes">${d.film.titre}</h2>
      <p data-anime>${c.t('ressources.film.texte')}</p>
      <p class="fin-actions"><a class="bouton" href="${d.film.lien}" target="_blank" rel="noopener">${d.film.lienTexte}<span class="visuellement-cache"> (nouvel onglet)</span></a></p>
    </div>
  </div>
</section>

<section class="bande-fin fond-sauge" id="fin">
  <div class="conteneur bande-grille">
    <div><h2 data-anime="lignes">${c.t('ressources.fin.titre')}</h2><p>${c.t('ressources.fin.texte')}</p></div>
    <p class="bande-actions">${rdv(c.t('commun.rdv'))}</p>
  </div>
</section>
`;
};
