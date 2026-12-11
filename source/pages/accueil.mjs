/* Accueil · direction A « La consultation ».
   Ordre : ouverture → l'ordonnance (le moment) → Manon → terrains de jeu → témoignages → le Cabinet → appel final. */
import { html, brut } from '../../outils/gabarit.mjs';
import { plume, icone, bouee, tampon } from '../gabarits/dessins.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'accueil-ouverture-1280.webp' };

export default (c) => {
  const F = c.donnees.formules, S = c.donnees.symptomes, T = c.donnees.terrains, TM = c.donnees.temoignages;
  const nomTerrain = Object.fromEntries(T.map((t) => [t.id, t.nom]));
  return html`
<section class="hero ecran" id="debut">
  <div class="hero-texte">
    <h1 class="hero-titre" data-anime="gsap"><span class="hero-ligne">${c.t('accueil.hero.titre1')}</span> <span class="hero-ligne">${c.t('accueil.hero.titre2')}</span></h1>
    <p class="hero-sous hero-apparait">${c.t('accueil.hero.sous')}</p>
    <p class="hero-intro hero-apparait masque-ecran-bas">${c.t('accueil.hero.texte')}</p>
    <p class="hero-actions hero-apparait">
      ${c.lien('contact', { classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <span class="hero-info" data-info-cle>${c.t('accueil.hero.info')}</span>
    </p>
  </div>
  <div class="hero-visuel">
    <span class="hero-anneau" aria-hidden="true"></span>
    ${c.media({ nom: 'accueil-ouverture', alt: c.s('accueil.hero.alt'), cadrage: '38% 40%', priorite: true, classe: 'hero-disque', sizes: '(max-width: 760px) 86vw, 46vw', attrs: 'data-iris-centre="disque" data-effet="respire"' })}
    <span class="hero-plume" aria-hidden="true" data-effet="plume" data-visuel>${plume()}</span>
  </div>
</section>

<section class="ordonnance fond-bleu" id="ordonnance" data-moment>
  <div class="ordo-grille conteneur">
    <div class="ordo-gauche">
      <h2 class="ordo-titre" data-anime="lignes">${c.t('accueil.ordonnance.titre')}</h2>
      <p class="ordo-texte" data-anime>${c.t('accueil.ordonnance.texte')}</p>
      <ul class="symptomes" aria-label="${c.s('accueil.ordonnance.groupe')}">
        ${S.map((s, i) => html`<li style="--i:${i}"><button type="button" class="symptome" aria-pressed="false" data-symptome="${s.id}" data-formule="${s.formule}" data-terrains="${s.terrains.join(' ')}"><span class="case" aria-hidden="true"></span><span>${s.texte}</span></button></li>`)}
      </ul>
      <a class="ordo-resultat" href="#ordo-papier" data-sans-transition data-resultat data-prefixe="${c.s('accueil.ordonnance.mobile')}" data-vide="${c.s('accueil.ordonnance.mobileVide')}">${c.t('accueil.ordonnance.mobileVide')}</a>
    </div>
    <div class="ordo-droite">
      <article class="papier" id="ordo-papier" data-effet="ordonnance" aria-labelledby="ordo-entete">
        <header class="papier-tete">
          <img src="/assets/images/logo.svg" alt="" width="44" height="44">
          <div>
            <p class="papier-nom" id="ordo-entete">${c.t('accueil.ordonnance.entete')}</p>
            <p class="papier-qui">Manon · ${c.t('commun.introLigne')} <span class="papier-date" data-date></span></p>
          </div>
        </header>
        <p class="papier-pour manuscrit">${c.t('accueil.ordonnance.pour')}</p>
        <div class="papier-bloc">
          <p class="papier-label">${c.t('accueil.ordonnance.symptomes')}</p>
          <p class="papier-notes manuscrit" data-notes data-vide="${c.s('accueil.ordonnance.aucun')}">${c.t('accueil.ordonnance.aucun')}</p>
        </div>
        <div class="papier-bloc">
          <p class="papier-label">${c.t('accueil.ordonnance.prescription')}</p>
          <ol class="prescriptions">
            ${F.map((f) => html`<li class="prescription" data-prescription="${f.id}">
              <svg class="entoure" viewBox="0 0 300 70" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M34 7 C 120 -1, 268 1, 292 24 C 304 44, 272 66, 160 68 C 62 70, 5 61, 5 37 C 5 16, 42 5, 96 4"/></svg>
              <span class="prescription-nom">${f.court}</span>
              <span class="prescription-mots">${f.mots.join(' • ')}</span>
            </li>`)}
          </ol>
        </div>
        <div class="papier-bloc papier-bloc--terrains">
          <p class="papier-label">${c.t('accueil.ordonnance.terrains')}</p>
          <p class="papier-terrains manuscrit" data-terrains-liste>—</p>
        </div>
        <p class="papier-posologie">${c.t('accueil.ordonnance.posologie')}</p>
        <div class="papier-tampon" aria-hidden="true" data-tampon>${tampon()}</div>
        <p class="papier-actions">
          <a class="bouton" href="${c.url('contact', 'demande', 'motif=pas-encore')}" data-libelle="${c.libelle('contact')}" data-ordo-lien data-base="${c.url('contact')}">${c.t('accueil.ordonnance.envoyer')}</a>
          ${c.lien('accompagnements', { classe: 'lien-fleche', texte: c.t('accueil.ordonnance.voir') })}
        </p>
        <p class="visuellement-cache" role="status" aria-live="polite" data-annonce data-modele="${c.s('accueil.ordonnance.annonce')}" data-vide="${c.s('accueil.ordonnance.annonceVide')}"></p>
      </article>
    </div>
  </div>
  <script type="application/json" data-noms-terrains>${brut(JSON.stringify(nomTerrain).replace(/</g, '\\u003c'))}</script>
  <script type="application/json" data-noms-formules>${brut(JSON.stringify(Object.fromEntries(F.map((f) => [f.id, f.court]))).replace(/</g, '\\u003c'))}</script>
</section>

<section class="manon" id="manon">
  <div class="manon-grille conteneur">
    ${c.media({ nom: 'accueil-manon', alt: c.s('accueil.manon.alt'), cadrage: '35% 30%', classe: 'manon-photo', sizes: '(max-width: 760px) 100vw, 42vw', attrs: 'data-anime="rideau"' })}
    <div class="manon-texte">
      <h2 data-anime="lignes">${c.t('accueil.manon.titre')}</h2>
      <p class="manon-sous" data-anime>${c.t('accueil.manon.sous')}</p>
      <p data-anime>${c.t('accueil.manon.texte1')}</p>
      <p data-anime>${c.t('accueil.manon.texte2')}</p>
      <ul class="manon-reperes" data-anime="cascade">
        <li><span class="repere-grand"><span data-compteur="7">7</span></span><span>${c.t('accueil.manon.ans')}</span></li>
        <li><span class="repere-grand">${c.t('accueil.manon.master')}</span><span>${c.t('accueil.manon.masterTexte')}</span></li>
      </ul>
      <p class="manon-pied">
        <span class="signature manuscrit" data-effet="signature" aria-hidden="true">${c.t('accueil.manon.signature')}</span>
        ${c.lien('manon', { classe: 'lien-fleche', texte: c.t('accueil.manon.lien') })}
      </p>
    </div>
  </div>
</section>

<section class="terrains fond-profond" id="terrains">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('accueil.terrains.titre')}</h2>
    <p class="terrains-texte" data-anime>${c.t('accueil.terrains.texte')}</p>
    <ul class="etiquettes" data-visuel>
      ${T.map((t, i) => html`<li class="etiquette" style="--i:${i}"><span class="etiquette-icone" aria-hidden="true">${icone(t.id)}</span><span>${t.nom}</span></li>`)}
    </ul>
  </div>
</section>

<section class="temoignages" id="temoignages">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('accueil.temoignages.titre')}</h2>
    <div class="temoins">
      ${TM.map((t, i) => html`<figure class="temoin temoin--${i + 1}" data-anime>
        ${i === 0 ? html`<span class="temoin-bouee" aria-hidden="true" data-effet="bouee" data-visuel>${bouee()}</span>` : ''}
        <blockquote>
          <p class="temoin-extrait">«&nbsp;${t.extrait}&nbsp;»</p>
          <details class="temoin-complet">
            <summary>${c.t('accueil.temoignages.lire')}</summary>
            ${t.texte.map((p) => html`<p>${p}</p>`)}
          </details>
        </blockquote>
        <figcaption>${t.auteur}</figcaption>
      </figure>`)}
    </div>
  </div>
</section>

<section class="cabinet-accueil fond-bleu" id="cabinet">
  <div class="conteneur cabinet-grille">
    <div class="cabinet-tete">
      <h2 data-anime="lignes">${c.t('accueil.cabinet.titre')}</h2>
      <p data-anime>${c.t('accueil.cabinet.texte')}</p>
      <p data-anime>${c.lien('cabinet', { classe: 'bouton bouton--encre', texte: c.t('accueil.cabinet.tout') })}</p>
    </div>
    <ul class="articles" data-anime="cascade">
      <li class="article-carte" data-survol="incline">
        <a href="${c.url('article-contenus')}" data-libelle="${c.libelle('article-contenus')}">
          ${c.media({ nom: 'grok/article-contenus', alt: c.s('articles.contenus.alt'), classe: 'article-media', sizes: '(max-width: 760px) 100vw, 28vw' })}
          <span class="article-titre">${c.t('articles.contenus.titre')}</span>
          <span class="article-resume">${c.t('articles.contenus.resume')}</span>
        </a>
      </li>
      <li class="article-carte" data-survol="incline">
        <a href="${c.url('cabinet', 'ressources')}" data-libelle="${c.libelle('cabinet')}">
          ${c.media({ nom: 'grok/article-scan', alt: c.s('articles.scan.alt'), classe: 'article-media', sizes: '(max-width: 760px) 100vw, 28vw' })}
          <span class="article-titre">${c.t('articles.scan.titre')}</span>
          <span class="article-resume">${c.t('articles.scan.resume')}</span>
        </a>
      </li>
    </ul>
    <p class="cabinet-insta" data-anime><a href="${c.site.contact.instagram}" target="_blank" rel="noopener">${c.t('accueil.cabinet.insta')} <span>${c.site.contact.instagramNom}</span></a></p>
  </div>
</section>

<section class="appel" id="appel">
  ${c.media({ nom: 'grok/appel-fond', alt: c.s('accueil.appel.alt'), classe: 'appel-fond', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  <div class="appel-carte" data-anime>
    <h2><span class="appel-l1">${c.t('accueil.appel.titre1')}</span> <span class="appel-l2">${c.t('accueil.appel.titre2')}</span></h2>
    <p>${c.t('accueil.appel.texte')}</p>
    <p class="appel-actions">
      ${c.lien('contact', { ancre: 'demande', classe: 'bouton', texte: c.t('accueil.appel.action'), attrs: 'data-survol="magnetique"' })}
      <a class="appel-tel" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a>
    </p>
    <p class="appel-conviction">${c.t('accueil.appel.conviction')}</p>
  </div>
</section>
`;
};
