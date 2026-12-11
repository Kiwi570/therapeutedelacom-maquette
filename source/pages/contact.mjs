/* Contact : ouverture avec Manon détourée et sa bulle, formulaire en trois étapes (motif prérempli par l'ordonnance), coordonnées. */
import { html } from '../../outils/gabarit.mjs';
import { plume } from '../gabarits/dessins.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'contact-portrait-640.webp' };

export default (c) => {
  const k = c.site.contact, f = (x) => c.t(`contact.form.${x}`);
  const motifs = [['clair', 'm1'], ['main', 'm2'], ['deleguer', 'm3'], ['pas-encore', 'm4']];
  return html`
<section class="ct-tete" id="debut">
  <div class="conteneur ct-tete-grille">
    <div>
      <h1 class="ct-titre" data-anime="gsap"><span data-haut-ligne>${c.t('contact.titre1')}</span> <span data-haut-ligne class="ct-titre-2">${c.t('contact.titre2')}</span></h1>
      <p class="ct-texte" data-haut-apparait>${c.t('contact.texte')}</p>
      <p class="ct-actions" data-haut-apparait><a class="bouton" href="#demande" data-sans-transition data-action-principale>${c.t('contact.action')}</a><span class="ct-info" data-info-cle>${c.t('contact.info')}</span></p>
    </div>
    <div class="ct-visuel">
      <span class="ct-rond" aria-hidden="true"></span>
      ${c.media({ nom: 'contact-portrait', alt: c.s('contact.alt'), cadrage: '48% 40%', priorite: true, classe: 'ct-portrait', sizes: '(max-width: 760px) 70vw, 30vw', attrs: 'data-iris-centre' })}
      <p class="ct-bulle" aria-hidden="true" data-effet="bulle">${c.t('contact.bulle')}</p>
      <span class="ct-plume" aria-hidden="true" data-visuel>${plume()}</span>
    </div>
  </div>
</section>

<section class="demande" id="demande">
  <div class="conteneur demande-grille">
    <form data-formulaire class="formulaire etapes" action="#" novalidate data-etapes>
      <h2 data-anime="lignes">${f('titre')}</h2>
      <ol class="etapes-fil" aria-hidden="true"><li class="actif">1</li><li>2</li><li>3</li></ol>
      <fieldset class="etape" data-etape="1">
        <legend><span class="etape-n">${c.t('contact.form.etapes', { n: 1 })}</span> ${f('e1')}</legend>
        <div class="motifs" role="radiogroup" aria-label="${c.s('contact.form.motif')}">
          ${motifs.map(([v, cle], i) => html`<label class="motif"><input type="radio" name="motif" value="${v}"${i === 3 ? ' checked' : ''}><span>${f(cle)}</span></label>`)}
        </div>
        <p class="etape-nav"><button type="button" class="bouton" data-suivant>${f('continuer')}</button></p>
      </fieldset>
      <fieldset class="etape" data-etape="2">
        <legend><span class="etape-n">${c.t('contact.form.etapes', { n: 2 })}</span> ${f('e2')}</legend>
        <div class="champ"><label for="f-entreprise">${f('entreprise')}</label><input id="f-entreprise" name="entreprise" autocomplete="organization"></div>
        <div class="champ"><label for="f-projet">${f('projet')} *</label><textarea id="f-projet" name="projet" rows="5" required></textarea></div>
        <p class="etape-nav"><button type="button" class="bouton bouton--contour" data-precedent>${f('retour')}</button><button type="button" class="bouton" data-suivant>${f('continuer')}</button></p>
      </fieldset>
      <fieldset class="etape" data-etape="3">
        <legend><span class="etape-n">${c.t('contact.form.etapes', { n: 3 })}</span> ${f('e3')}</legend>
        <div class="champ"><label for="f-nom">${f('nom')} *</label><input id="f-nom" name="nom" autocomplete="name" required></div>
        <div class="champ"><label for="f-email">${f('email')} *</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
        <div class="champ"><label for="f-tel">${f('tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
        <p class="mention-donnees">${f('donnees')}</p>
        <p class="etape-nav"><button type="button" class="bouton bouton--contour" data-precedent>${f('retour')}</button><button type="submit" class="bouton">${f('envoyer')}</button></p>
        <p data-message-envoi data-texte="${c.s('contact.form.envoye')}" role="status" tabindex="-1" hidden></p>
      </fieldset>
    </form>
    <aside class="recap" aria-label="${c.s('contact.form.recap')}">
      <div class="recap-carte" data-anime>
        <p class="recap-titre">${f('recap')}</p>
        <dl>
          <dt>${f('recapMotif')}</dt><dd data-recap="motif">${f('m4')}</dd>
          <dt>${f('recapEntreprise')}</dt><dd data-recap="entreprise" data-vide="${c.s('contact.form.recapVide')}">${f('recapVide')}</dd>
        </dl>
        <p class="recap-titre recap-titre--coord">${c.t('contact.coord.titre')}</p>
        <ul class="coord">
          <li><span>${c.t('contact.coord.tel')}</span><a href="tel:${k.telephoneLien}">${k.telephone}</a></li>
          <li><span>${c.t('contact.coord.email')}</span><a href="mailto:${k.email}">${k.email}</a></li>
          <li><span>${c.t('contact.coord.zone')}</span>${c.t('commun.zone')}</li>
          <li><span>${c.t('contact.coord.insta')}</span><a href="${k.instagram}" target="_blank" rel="noopener">${k.instagramNom}</a></li>
        </ul>
      </div>
    </aside>
  </div>
</section>
`;
};
