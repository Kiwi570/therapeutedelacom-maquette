/* Le Cabinet : ouverture scindée sur le fauteuil, les ressources, la séance hebdomadaire sur Instagram, fin courte. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'cabinet', fichier: 'le-cabinet', imagePartage: 'grok/cabinet-ouverture-1280.webp' };

export default (c) => html`
<section class="cab-tete" id="debut">
  <div class="cab-tete-texte">
    <h1 class="cab-titre" data-anime="gsap"><span data-haut-ligne>${c.t('cabinet.titre')}</span></h1>
    <p class="cab-texte" data-haut-apparait>${c.t('cabinet.texte')}</p>
    <p class="cab-actions" data-haut-apparait>${c.lien('article-contenus', { classe: 'bouton', texte: c.t('cabinet.action'), attrs: 'data-action-principale' })}<span class="cab-info" data-info-cle>${c.t('cabinet.info')}</span></p>
  </div>
  ${c.media({ nom: 'grok/cabinet-ouverture', alt: c.s('cabinet.alt'), cadrage: '62% 60%', priorite: true, classe: 'cab-photo', sizes: '(max-width: 760px) 100vw, 58vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="6"' })}
</section>

<section class="ressources" id="ressources">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('cabinet.articles.titre')}</h2>
    <ul class="ressources-liste" data-anime="cascade">
      <li class="ressource">
        <a href="${c.url('article-contenus')}" data-libelle="${c.libelle('article-contenus')}" class="ressource-lien" data-survol="incline">
          ${c.media({ nom: 'grok/article-contenus', alt: c.s('articles.contenus.alt'), classe: 'ressource-media', sizes: '(max-width: 760px) 100vw, 40vw' })}
          <span class="ressource-meta">26 septembre 2024 · 1 min de lecture</span>
          <span class="ressource-titre">${c.t('articles.contenus.titre')}</span>
          <span class="ressource-resume">${c.t('articles.contenus.resume')}</span>
          <span class="lien-fleche">${c.t('articles.contenus.lire')}</span>
        </a>
      </li>
      <li class="ressource">
        <div class="ressource-lien">
          ${c.media({ nom: 'grok/article-scan', alt: c.s('articles.scan.alt'), classe: 'ressource-media', sizes: '(max-width: 760px) 100vw, 40vw' })}
          <span class="ressource-meta">26 septembre 2024 · ${c.t('cabinet.scan.pdf')}</span>
          <span class="ressource-titre">${c.t('articles.scan.titre')}</span>
          <span class="ressource-resume">${c.t('cabinet.scan.texte')}</span>
        </div>
      </li>
    </ul>
  </div>
</section>

<section class="seance fond-bleu" id="seance">
  <div class="conteneur seance-grille">
    <div>
      <h2 data-anime="lignes">${c.t('cabinet.insta.titre')}</h2>
      <p data-anime>${c.t('cabinet.insta.texte')}</p>
      <p data-anime><a class="bouton bouton--encre" href="${c.site.contact.instagram}" target="_blank" rel="noopener">${c.t('cabinet.insta.action')}</a></p>
    </div>
    <ul class="fiches">
      ${[1, 2, 3].map((n) => html`<li class="fiche fiche--${n}"><span class="fiche-titre">${c.t(`cabinet.insta.f${n}`)}</span><span class="fiche-texte">${c.t(`cabinet.insta.f${n}t`)}</span></li>`)}
    </ul>
  </div>
</section>

<section class="cab-fin" id="fin">
  <div class="conteneur cab-fin-rangee" data-anime>
    <img src="/assets/images/logo.svg" alt="" width="64" height="64" class="hesite-logo" data-effet="roule">
    <div><p class="cab-fin-titre">${c.t('cabinet.fin.titre')}</p><p>${c.t('cabinet.fin.texte')}</p></div>
    ${c.lien('contact', { ancre: 'demande', classe: 'bouton', texte: c.t('cabinet.fin.action') })}
  </div>
</section>
`;
