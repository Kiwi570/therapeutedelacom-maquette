/* Accompagnements : ouverture typographique et trois disques (les trois portes), une section par formule, tarif, appel court. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'accompagnements', fichier: 'accompagnements', imagePartage: 'formule-main-1168.webp' };

const PHOTOS = { clair: ['formule-clair', '50% 55%'], main: ['formule-main', '58% 35%'], deleguer: ['formule-deleguer', '38% 35%'] };

export default (c) => {
  const F = c.donnees.formules;
  return html`
<section class="acc-tete" id="debut">
  <div class="conteneur acc-tete-grille">
    <div>
      <h1 class="acc-titre" data-anime="gsap"><span data-haut-ligne>${c.t('accompagnements.titre1')}</span> <span data-haut-ligne class="acc-titre-2">${c.t('accompagnements.titre2')}</span></h1>
      <p class="acc-texte" data-haut-apparait>${c.t('accompagnements.texte')}</p>
      <p class="acc-actions" data-haut-apparait>${c.lien('contact', { ancre: 'demande', classe: 'bouton', texte: c.t('accompagnements.action'), attrs: 'data-action-principale data-survol="magnetique"' })}<span class="acc-info" data-info-cle>${c.t('accompagnements.info')}</span></p>
    </div>
    <ul class="portes">
      ${F.map((f, i) => html`<li class="porte porte--${i + 1}">
        <a href="#${f.id}" data-sans-transition>
          ${c.media({ nom: PHOTOS[f.id][0], alt: '', cadrage: PHOTOS[f.id][1], classe: 'porte-disque', sizes: '(max-width: 760px) 30vw, 16vw', priorite: i === 1, attrs: i === 1 ? 'data-iris-centre="disque"' : '' })}
          <span class="porte-nom">${f.court}</span>
        </a>
      </li>`)}
    </ul>
  </div>
</section>

${F.map((f, i) => html`
<section class="formule formule--${f.id}${i === 1 ? ' fond-bleu' : ''}" id="${f.id}">
  <div class="conteneur formule-grille">
    ${c.media({ nom: PHOTOS[f.id][0], alt: c.donnees.images?.[PHOTOS[f.id][0]]?.alt || '', cadrage: PHOTOS[f.id][1], classe: 'formule-photo', sizes: '(max-width: 760px) 100vw, 42vw', attrs: i === 2 ? 'data-fx="parallaxe"' : 'data-anime="rideau"' })}
    <div class="formule-texte">
      <h2 data-anime="lignes">${f.titre}</h2>
      <p class="formule-desc" data-anime>${f.texte}</p>
      <ul class="mots-cles" aria-label="${c.s('accompagnements.pourquoi')}">
        ${f.mots.map((m, j) => html`<li style="--j:${j}" data-effet="mots-cles">${m}</li>`)}
      </ul>
      <p data-anime>${c.lien('contact', { ancre: 'demande', params: `motif=${f.id}`, classe: 'bouton', texte: f.bouton })}</p>
    </div>
  </div>
</section>`)}

<section class="tarif fond-profond" id="tarif">
  <div class="conteneur tarif-grille">
    <h2 data-anime="lignes">${c.t('accompagnements.tarifs.titre')}</h2>
    <div>
      <p class="tarif-texte" data-anime>${c.t('accompagnements.tarifs.texte')}</p>
      <p data-anime>${c.lien('contact', { ancre: 'demande', classe: 'bouton bouton--blanc', texte: c.t('accompagnements.tarifs.action') })}</p>
    </div>
  </div>
</section>

<section class="hesite" id="hesite">
  <div class="conteneur hesite-carte" data-anime>
    <img src="/assets/images/logo.svg" alt="" width="72" height="72" class="hesite-logo" data-effet="roule">
    <div>
      <h2>${c.t('accompagnements.hesite.titre')}</h2>
      <p>${c.t('accompagnements.hesite.texte')}</p>
    </div>
    ${c.lien('accueil', { ancre: 'ordonnance', classe: 'lien-fleche', texte: c.t('accompagnements.hesite.action') })}
  </div>
</section>
`;
};
