/* Qui je suis : ouverture plein cadre (le titre dans le haut clair de la photo), parcours en repères, pour qui,
   conviction en très grand, témoignage de Marie Bo, fin courte. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'manon', fichier: 'qui-je-suis', imagePartage: 'manon-ouverture-1280.webp' };

export default (c) => {
  const bo = c.donnees.temoignages.find((t) => t.id === 'marie-bo');
  return html`
<section class="qui-tete" id="debut">
  ${c.media({ nom: 'manon-ouverture', alt: c.s('manon.alt'), cadrage: '38% 60%', cadrageMobile: '34% 60%', priorite: true, classe: 'qui-photo', sizes: '100vw', attrs: 'data-iris-centre data-effet="respire-qui"' })}
  <div class="qui-texte conteneur">
    <h1 class="qui-titre" data-anime="gsap"><span data-haut-ligne>${c.t('manon.titre1')}</span> <span data-haut-ligne class="qui-titre-2">${c.t('manon.titre2')}</span></h1>
    <p class="qui-sous" data-haut-apparait>${c.t('manon.texte')}</p>
    <p class="qui-actions" data-haut-apparait>${c.lien('contact', { ancre: 'demande', classe: 'bouton', texte: c.t('manon.action'), attrs: 'data-action-principale' })}<span class="qui-info" data-info-cle>${c.t('manon.info')}</span></p>
  </div>
</section>

<section class="parcours" id="parcours">
  <div class="conteneur parcours-grille">
    <div>
      <h2 data-anime="lignes">${c.t('manon.parcours.titre')}</h2>
      <p data-anime>${c.t('manon.parcours.texte1')}</p>
      <p data-anime>${c.t('manon.parcours.texte2')}</p>
    </div>
    <ol class="reperes" data-anime="cascade">
      <li><span class="repere-grand">${c.t('manon.parcours.r1')}</span><span>${c.t('manon.parcours.r1t')}</span></li>
      <li><span class="repere-grand"><span data-compteur="7">7</span> ${c.t('manon.parcours.r2')}</span><span>${c.t('manon.parcours.r2t')}</span></li>
      <li><span class="repere-grand">${c.t('manon.parcours.r3')}</span><span>${c.t('manon.parcours.r3t')}</span></li>
    </ol>
  </div>
  <svg class="parcours-fil" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true" data-fx="trace" data-visuel><path d="M0 80 C 200 10, 320 120, 520 60 S 860 0, 1000 70 S 1150 90, 1200 40" fill="none" stroke="#86b1bc" stroke-width="4" stroke-linecap="round"/></svg>
</section>

<section class="pourqui fond-bleu" id="pour-qui">
  <div class="conteneur pourqui-grille">
    ${c.media({ nom: 'formule-deleguer', alt: c.donnees.images?.['formule-deleguer']?.alt || '', cadrage: '38% 35%', classe: 'pourqui-photo', sizes: '(max-width: 760px) 100vw, 36vw', attrs: 'data-fx="zoom"' })}
    <div>
      <h2 data-anime="lignes">${c.t('manon.pourqui.titre')}</h2>
      <p class="pourqui-texte" data-anime>${c.t('manon.pourqui.texte')}</p>
    </div>
  </div>
</section>

<section class="conviction fond-profond" id="conviction">
  <p class="conviction-texte conteneur" data-anime="mots"><span>${c.t('manon.conviction.l1')}</span> <span>${c.t('manon.conviction.l2')}</span> <span class="conviction-fin">${c.t('manon.conviction.l3')}</span></p>
</section>

<section class="qui-temoin" id="temoignage">
  <div class="conteneur qui-temoin-grille">
    <h2 data-anime="lignes">${c.t('manon.temoin.titre')}</h2>
    <figure class="qui-temoin-carte" data-anime>
      <blockquote>${bo.texte.map((p) => html`<p>${p}</p>`)}</blockquote>
      <figcaption>${bo.auteur}</figcaption>
    </figure>
  </div>
</section>

<section class="qui-fin fond-bleu" id="fin">
  <div class="conteneur qui-fin-rangee" data-anime>
    <img src="/assets/images/logo.svg" alt="" width="64" height="64" class="hesite-logo" data-effet="roule">
    <p class="qui-fin-titre">${c.t('manon.fin.titre')}</p>
    ${c.lien('contact', { ancre: 'demande', classe: 'bouton bouton--encre', texte: c.t('manon.fin.action') })}
  </div>
</section>
`;
};
