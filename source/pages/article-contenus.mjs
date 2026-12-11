/* Article du Cabinet : « 3 types de contenus à faire quand tu es pro du bien-être » (texte de Manon, repris de son blog). */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'article-contenus', fichier: 'le-cabinet/3-types-de-contenus', imagePartage: 'grok/article-contenus-1168.webp' };

const EXEMPLES = ['exemple-educatif', 'exemple-humain', 'exemple-transformation'];

export default (c) => html`
<div data-barre-lecture aria-hidden="true"></div>
<section class="art-tete" id="debut">
  <div class="conteneur art-tete-grille">
    <div>
      <p class="art-retour" data-haut-apparait>${c.lien('cabinet', { classe: 'lien-fleche lien-fleche--retour', texte: c.t('article.retour') })}</p>
      <h1 class="art-titre" data-anime="gsap"><span data-haut-ligne>${c.t('articles.contenus.titre')}</span></h1>
      <p class="art-meta" data-haut-apparait data-info-cle>${c.t('article.meta')}</p>
      <p data-haut-apparait><a class="bouton" href="#types" data-sans-transition data-action-principale>${c.t('articles.contenus.lire')}</a></p>
    </div>
    ${c.media({ nom: 'grok/article-contenus', alt: c.s('articles.contenus.alt'), priorite: true, classe: 'art-photo', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-iris-centre data-fx="zoom"' })}
  </div>
</section>

<section class="art-intro" id="intro">
  <div class="conteneur art-colonne">
    <p data-anime>${c.t('article.intro1')}</p>
    <p class="art-gros" data-anime="mots">${c.t('article.intro2')}</p>
    <p data-anime>${c.t('article.intro3')}</p>
  </div>
</section>

<section class="types" id="types">
  <ol class="conteneur types-liste">
    ${[1, 2, 3].map((n) => html`<li class="type type--${n}" data-effet="types">
      <span class="type-num" aria-hidden="true">${n}</span>
      <div class="type-texte">
        <h2>${c.t(`article.t${n}`)}</h2>
        <p class="type-sous">${c.t(`article.t${n}s`)}</p>
        <p><strong>${c.t('article.exemple')}</strong> ${c.t(`article.t${n}l`)}</p>
      </div>
      ${c.media({ nom: EXEMPLES[n - 1], alt: c.donnees.images?.[EXEMPLES[n - 1]]?.alt || '', classe: 'type-exemple', sizes: '200px' })}
    </li>`)}
  </ol>
</section>

<section class="art-fin fond-bleu" id="fin">
  <div class="conteneur art-colonne">
    <p class="art-gros" data-anime="mots">${c.t('article.c1')}</p>
    <p class="art-cle" data-anime>${c.t('article.c2')}</p>
    <p data-anime>${c.t('article.fin')}</p>
    <p data-anime>${c.lien('contact', { ancre: 'demande', params: 'motif=main', classe: 'bouton bouton--encre', texte: c.t('article.action') })}</p>
  </div>
</section>
`;
