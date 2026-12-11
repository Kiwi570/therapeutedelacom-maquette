/* Petits dessins en SVG du site (plume du logo, icônes des terrains de jeu, bouée, tampon de l'ordonnance).
   Renvoyés en brut : la typographie française du gabarit ne touche pas aux tracés. */
import { brut } from '../../outils/gabarit.mjs';

export const plume = () => brut(`<svg viewBox="0 0 120 200" width="120" height="200"><g class="plume-corps"><path d="M60 8 C 98 40, 104 96, 70 150 C 64 160, 58 168, 54 176 C 50 160, 26 120, 30 80 C 33 46, 46 22, 60 8 Z" fill="#b9d3da"/><path d="M60 14 C 58 60, 56 120, 50 192" fill="none" stroke="#2f5f6b" stroke-width="3" stroke-linecap="round"/><path d="M58 48 L 82 34 M57 70 L 88 56 M56 92 L 86 82 M55 114 L 80 108 M58 52 L 38 40 M57 76 L 34 66 M55 100 L 36 94" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/></g></svg>`);

const ICONES = {
  strategie: '<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="9"/><circle cx="24" cy="24" r="2.5" class="plein"/><path d="M24 24 L 40 8 M34 8 h6 v6"/>',
  reseaux: '<rect x="11" y="5" width="26" height="38" rx="6"/><path d="M19 37 h10"/><path d="M24 15 c-3-4-9-1-7 4 c1 3 7 7 7 7 s6-4 7-7 c2-5-4-8-7-4z" class="plein"/>',
  site: '<rect x="5" y="9" width="38" height="30" rx="4"/><path d="M5 17 h38"/><circle cx="10" cy="13" r="1.4" class="plein"/><circle cx="14.5" cy="13" r="1.4" class="plein"/><path d="M12 25 h14 M12 31 h22"/>',
  google: '<path d="M24 43 C 24 43, 10 30, 10 19 a14 14 0 0 1 28 0 C 38 30, 24 43, 24 43 z"/><circle cx="24" cy="19" r="5"/>',
  photos: '<rect x="5" y="13" width="38" height="26" rx="5"/><path d="M16 13 l3-5 h10 l3 5"/><circle cx="24" cy="26" r="7"/>',
  supports: '<path d="M10 6 h20 l8 8 v28 h-28 z"/><path d="M30 6 v8 h8"/><path d="M16 22 h16 M16 28 h16 M16 34 h10"/>',
  canva: '<path d="M8 40 L 30 18"/><path d="M30 18 l6-6 a3 3 0 0 1 4 4 l-6 6 z" class="plein"/><circle cx="14" cy="14" r="5"/><path d="M33 33 l8 4 l-8 4 z" class="plein"/>',
};
export const icone = (id) => brut(`<svg viewBox="0 0 48 48" width="40" height="40" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${ICONES[id] || ''}</svg>`);

/* Bouée : anneau orange et blanc, comme le cercle du logo. */
export const bouee = () => brut(`<svg viewBox="0 0 120 120" width="120" height="120"><g class="bouee-corps"><circle cx="60" cy="60" r="44" fill="none" stroke="#d76436" stroke-width="22"/><circle cx="60" cy="60" r="44" fill="none" stroke="#ffffff" stroke-width="22" stroke-dasharray="23 46.1" stroke-dashoffset="11"/><circle cx="60" cy="60" r="55" fill="none" stroke="#1c2b2e" stroke-width="2"/><circle cx="60" cy="60" r="33" fill="none" stroke="#1c2b2e" stroke-width="2"/></g></svg>`);

/* Tampon rond de l'ordonnance : texte sur un cercle, plume au centre. */
export const tampon = () => brut(`<svg viewBox="0 0 140 140" width="140" height="140"><defs><path id="tampon-cercle" d="M70 70 m -48 0 a 48 48 0 1 1 96 0 a 48 48 0 1 1 -96 0"/></defs><g fill="none" stroke="currentColor"><circle cx="70" cy="70" r="64" stroke-width="4"/><circle cx="70" cy="70" r="36" stroke-width="2.5"/></g><text font-size="13.5" font-weight="800" letter-spacing="2.2" fill="currentColor"><textPath href="#tampon-cercle">MANON · THÉRAPEUTE DE LA COM' ·</textPath></text><path d="M70 46 C 84 58, 84 76, 72 92 C 70 95, 69 97, 68 99 C 66 92, 58 80, 60 66 C 61 57, 65 50, 70 46 Z" fill="currentColor"/></svg>`);
