/* Consultations : ouverture scindée (texte, photo), pour qui, déroulé, bilans détaillés, plan personnalisé, questions, fin courte. */
import { html, brut } from '../../outils/gabarit.mjs';
import { picto } from '../gabarits/dessins.mjs';

export const page = { cle: 'consultations', fichier: 'consultations', imagePartage: 'grok/consultations-ouverture' };

export default (c) => {
  const d = c.donnees.cabinet;
  const rdv = (texte, classe = 'bouton', attrs = '') => html`<a class="${classe}" href="${c.site.rdv}" target="_blank" rel="noopener"${brut(attrs ? ' ' + attrs : '')}>${texte}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a>`;
  return html`
<section class="tete-scindee" id="debut">
  <div class="tete-texte">
    <p class="surtitre">${c.t('pages.consultations.nav')}</p>
    <h1 class="tete-titre" data-anime="lignes">${c.t('consultations.tete.titre')}</h1>
    <p class="masque-ecran-bas">${c.t('consultations.tete.texte')}</p>
    <p class="tete-actions">${rdv(c.t('commun.rdv'), 'bouton', 'data-action-principale')}</p>
    <p class="ouv-info" data-info-cle><span class="point-vert" aria-hidden="true"></span>${c.t('consultations.tete.info')}</p>
  </div>
  ${c.media({ nom: 'grok/consultations-ouverture', alt: c.s('consultations.tete.alt'), priorite: true, classe: 'tete-media', cadrage: '62% 50%', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="zoom" data-iris-centre' })}
</section>

<section class="pourqui fond-sauge" id="pour-qui">
  <div class="conteneur">
    <div class="section-tete">
      <h2 data-anime="lignes">${c.t('consultations.motifs.titre')}</h2>
      <p data-anime>${c.t('consultations.motifs.texte')}</p>
    </div>
    <ul class="pourqui-grille">
      ${d.motifs.map((m) => html`<li class="pourqui-carte" id="motif-${m.id}">${picto(m.picto)}<h3>${m.titre}</h3><p>${m.detail}</p></li>`)}
    </ul>
  </div>
</section>

<section class="deroule" id="deroule">
  <div class="conteneur">
    <div class="section-tete">
      <h2 data-anime="lignes">${c.t('consultations.deroule.titre')}</h2>
      <p data-anime>${c.t('consultations.deroule.texte')}</p>
    </div>
    <div class="etapes-cadre" data-visuel><span class="etapes-ligne" aria-hidden="true" data-effet="frise-deroule"></span>
    <ol class="etapes">
      ${d.etapes.map((e, i) => html`<li class="etape"><span class="etape-num">${String(i + 1)}</span><p class="etape-quand">${i === 0 ? 'Le premier rendez-vous' : e.quand}</p><h3>${e.titre}</h3><p>${e.texte}</p></li>`)}
    </ol></div>
  </div>
</section>

<section class="bilans-detail fond-blanc" id="bilans">
  <div class="conteneur">
    <div class="section-tete">
      <h2 data-anime="lignes">${c.t('consultations.bilans.titre')}</h2>
      <p data-anime>${c.t('consultations.bilans.texte')}</p>
    </div>
    <ul class="familles">
      ${d.bilans.map((b, i) => html`<li class="famille tube--${b.id}"><span class="famille-num">${String(i + 1).padStart(2, '0')}</span><h3>${b.titre}</h3><p class="puces marqueurs" data-effet="marqueurs-tombent">${b.marqueurs.map((m) => html`<span>${m}</span>`)}</p></li>`)}
    </ul>
  </div>
</section>

<section class="plan" id="plan">
  <div class="conteneur plan-grille">
    <div>
      <h2 data-anime="lignes">${c.t('consultations.plan.titre')}</h2>
      <p data-anime>${c.t('consultations.plan.texte')}</p>
      <ol class="piliers" data-anime="cascade">
        ${d.plan.map((p) => html`<li><h3>${p.titre}</h3><p>${p.texte}</p></li>`)}
      </ol>
    </div>
    ${c.media({ nom: 'grok/plan-soin', alt: c.s('consultations.plan.alt'), classe: 'plan-media', sizes: '(max-width: 760px) 100vw, 42vw', attrs: 'data-fx="parallaxe"' })}
  </div>
</section>

<section class="questions fond-sauge" id="questions">
  <div class="conteneur questions-grille">
    <h2 data-anime="lignes">${c.t('consultations.questions.titre')}</h2>
    <div class="faq">
      ${[1, 2, 3, 4].map((n) => html`<details class="faq-item"><summary>${c.t(`consultations.questions.q${n}`)}</summary><p>${c.t(`consultations.questions.r${n}`)}</p></details>`)}
    </div>
  </div>
</section>

<section class="bande-fin" id="fin">
  <div class="conteneur bande-grille">
    <div>
      <h2 data-anime="lignes">${c.t('consultations.fin.titre')}</h2>
      <p class="bande-prix" data-prix>${c.t('consultations.fin.texte')}</p>
    </div>
    <p class="bande-actions">${rdv(c.t('commun.rdv'))} ${c.lien('infos-pratiques', { ancre: 'honoraires', classe: 'lien-fleche', texte: c.t('consultations.fin.infos') })}</p>
  </div>
</section>
`;
};
