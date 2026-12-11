/* Page 404 : le fauteuil vide, la séance est finie. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', partage: false };

export default (c) => html`
<section class="introuvable" id="debut">
  ${c.media({ nom: 'grok/page-404', alt: c.s('introuvable.alt'), cadrage: '62% 55%', priorite: true, classe: 'introuvable-media', sizes: '100vw', attrs: 'data-iris-centre data-fx="zoom"' })}
  <div class="introuvable-carte">
    <p class="introuvable-code" aria-hidden="true" data-effet="balance">404</p>
    <h1 data-haut-ligne>${c.t('introuvable.titre')}</h1>
    <p data-info-cle data-haut-apparait>${c.t('introuvable.texte')}</p>
    <p data-haut-apparait>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
  </div>
</section>
`;
