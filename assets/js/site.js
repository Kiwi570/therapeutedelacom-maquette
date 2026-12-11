/* Effets propres à Thérapeute de la Com'. Le socle gère l'ouverture, les transitions, l'en-tête, le menu, les boucles,
   les mesures et la bibliothèque d'effets (posés par attributs dans les pages). Chaque effet propre porte data-effet. */
import { demarrer, boucle, etat, versObjet } from './socle/index.js?v=1';

const gsap = window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* Une seule fois quand la section entre à l'écran : drapeau dans onEnter, le ScrollTrigger reste (piège du socle). */
function uneFois(section, fn, start = 'top 72%') {
  if (!section || !ST()) { fn(); return; }
  let fait = false;
  ST().create({ trigger: section, start, onEnter: () => { if (!fait) { fait = true; fn(); } } });
}

/* ---------- Ouverture de l'accueil : plume qui flotte, photo qui respire. ---------- */
function ouvertureAccueil() {
  const plume = $('.hero-plume');
  if (plume) boucle(plume, (dt, t) => { plume.style.transform = `translate3d(${Math.sin(t * .7) * 10}px, ${Math.sin(t * 1.1) * 14}px, 0) rotate(${Math.sin(t * .9) * 9}deg)`; });
  const img = $('.hero-disque img');
  if (img) boucle(img, (dt, t) => { img.style.transform = `scale(${1.04 + Math.sin(t * .55) * .035})`; });
}

/* ---------- Le moment : l'ordonnance. ---------- */
function ordonnance() {
  const s = $('#ordonnance');
  if (!s) return;
  const boutons = $$('[data-symptome]', s);
  const papier = $('.papier', s), notes = $('[data-notes]', s), terr = $('[data-terrains-liste]', s);
  const tampon = $('[data-tampon]', s), lien = $('[data-ordo-lien]', s), annonce = $('[data-annonce]', s);
  const nomsT = JSON.parse($('[data-noms-terrains]', s)?.textContent || '{}');
  const nomsF = JSON.parse($('[data-noms-formules]', s)?.textContent || '{}');
  const ordre = [];                       /* symptômes cochés, du plus ancien au plus récent */
  let demo = null, touche = false;

  const date = $('[data-date]', s);
  if (date) date.textContent = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

  function rendre() {
    const coches = boutons.filter((b) => b.getAttribute('aria-pressed') === 'true');
    /* Symptômes notés, à la main. */
    if (coches.length) { notes.textContent = coches.map((b) => b.textContent.trim().toLowerCase()).join(', ') + '.'; notes.classList.remove('vide'); }
    else { notes.textContent = notes.dataset.vide; notes.classList.add('vide'); }
    /* Prescription : la formule la plus citée ; à égalité, celle du dernier symptôme coché. */
    const score = {};
    coches.forEach((b) => { score[b.dataset.formule] = (score[b.dataset.formule] || 0) + 1; });
    let choix = null;
    const max = Math.max(0, ...Object.values(score));
    if (max) {
      const ex = Object.keys(score).filter((k) => score[k] === max);
      choix = ex.length === 1 ? ex[0] : [...ordre].reverse().map((id) => boutons.find((b) => b.dataset.symptome === id)?.dataset.formule).find((f) => ex.includes(f));
    }
    $$('[data-prescription]', s).forEach((li) => {
      li.classList.toggle('choisie', li.dataset.prescription === choix);
      li.classList.toggle('ecartee', !!choix && li.dataset.prescription !== choix);
    });
    /* Terrains à travailler. */
    const t = [...new Set(coches.flatMap((b) => b.dataset.terrains.split(' ')))].map((id) => nomsT[id]).filter(Boolean);
    terr.textContent = t.length ? t.join(' · ') : '—';
    tampon.classList.toggle('tamponne', !!choix);
    if (lien) lien.href = `${lien.dataset.base}?motif=${choix || 'pas-encore'}#demande`;
    const res = $('[data-resultat]', s);
    if (res) { if (choix) { res.innerHTML = ''; const st = document.createElement('strong'); st.textContent = nomsF[choix]; res.append(res.dataset.prefixe + ' ', st); } else res.textContent = res.dataset.vide; }
    if (annonce) annonce.textContent = choix ? annonce.dataset.modele.replace('{formule}', nomsF[choix]) : annonce.dataset.vide;
  }

  function basculer(b) {
    const oui = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(oui));
    const id = b.dataset.symptome, i = ordre.indexOf(id);
    if (i > -1) ordre.splice(i, 1);
    if (oui) ordre.push(id);
    rendre();
  }

  function finDemo() {
    if (touche) return;
    touche = true;
    if (demo) { clearTimeout(demo.t); demo.boutons.forEach((b) => { b.setAttribute('aria-pressed', 'false'); }); ordre.length = 0; demo = null; rendre(); }
  }
  boutons.forEach((b) => b.addEventListener('click', () => { finDemo(); basculer(b); }));
  s.addEventListener('pointerdown', (e) => { if (!e.target.closest('[data-symptome]')) finDemo(); }, { passive: true });

  /* Démonstration : seulement si le visiteur s'attarde (1,8 s, scène aux trois cinquièmes), arrêtée au premier geste. */
  if ('IntersectionObserver' in window) {
    let attente = null;
    const io = new IntersectionObserver(([e]) => {
      if (touche) { io.disconnect(); return; }
      if (e.isIntersecting && e.intersectionRatio >= .6) {
        attente = setTimeout(() => {
          if (touche || boutons.some((b) => b.getAttribute('aria-pressed') === 'true')) return;
          const b = boutons.find((x) => x.dataset.symptome === 'temps') || boutons[0];
          demo = { boutons: [b], t: 0 };
          basculer(b);
          io.disconnect();
        }, 1800);
      } else clearTimeout(attente);
    }, { threshold: [0, .6] });
    io.observe(s);
  }
  rendre();

  /* L'ordonnance se pose en suivant le défilement ; les pastilles tombent une fois. */
  if (gsap && ST()) {
    const petit = matchMedia('(max-width: 900px)').matches;
    gsap.fromTo(papier, { rotate: petit ? 2.5 : 7, y: petit ? 40 : 90 }, { rotate: petit ? 0.6 : 1.5, y: 0, ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: 'top 15%', scrub: .6 } });
    const lis = $$('.symptomes > li', s);
    lis.forEach((li) => li.setAttribute('data-effet', 'pastilles'));
    gsap.set(lis, { y: -70, rotate: (i) => (i % 2 ? 8 : -8), opacity: 0 });
    uneFois(s, () => gsap.to(lis, { y: 0, rotate: 0, opacity: 1, duration: .9, ease: 'bounce.out', stagger: .07 }), 'top 70%');
  }
}

/* ---------- Manon : la signature s'écrit. ---------- */
function signature() {
  const sg = $('[data-effet="signature"]');
  if (!sg || !gsap) return;
  gsap.set(sg, { clipPath: 'inset(-20% 100% -30% 0)' });
  uneFois(sg.closest('section'), () => gsap.to(sg, { clipPath: 'inset(-20% 0% -30% 0)', duration: 1.4, ease: 'power2.inOut', delay: .4 }), 'top 55%');
}

/* ---------- Terrains de jeu : les étiquettes tombent et rebondissent. ---------- */
function etiquettes() {
  const ul = $('.etiquettes');
  if (!ul || !gsap) return;
  const lis = $$('.etiquette', ul);
  lis.forEach((li) => li.setAttribute('data-effet', 'etiquettes'));
  gsap.set(lis, { y: -160, rotate: (i) => [-10, 7, -5, 12, -8, 5, -12][i % 7], opacity: 0 });
  uneFois(ul.closest('section'), () => gsap.to(lis, { y: 0, rotate: 0, opacity: 1, duration: 1.1, ease: 'bounce.out', stagger: { each: .09, from: 'random' } }), 'top 65%');
}

/* ---------- Témoignages : la bouée flotte. ---------- */
function bouee() {
  const b = $('[data-effet="bouee"]');
  if (b) boucle(b, (dt, t) => { b.style.transform = `translate3d(0, ${Math.sin(t * 1.3) * 8}px, 0) rotate(${Math.sin(t * .8) * 10}deg)`; });
}


/* ---------- Pages intérieures ---------- */
function pagesInterieures() {
  if (!gsap || !ST()) return;
  /* Accompagnements : les trois disques tournent avec le défilement. */
  $$('.porte-disque img').forEach((img, i) => {
    img.setAttribute('data-effet', 'disques');
    gsap.fromTo(img, { rotate: 0 }, { rotate: i % 2 ? 14 : -14, ease: 'none', scrollTrigger: { trigger: img.closest('section'), start: 'top top', end: 'bottom top', scrub: .5 } });
  });
  /* Mots-clés qui s'allument un par un. */
  $$('.mots-cles').forEach((ul) => {
    const lis = $$('li', ul);
    gsap.set(lis, { scale: .8, opacity: 0 });
    uneFois(ul.closest('section'), () => lis.forEach((li, j) => gsap.to(li, { scale: 1, opacity: 1, duration: .45, ease: 'back.out(2.4)', delay: .35 + j * .28, onStart: () => li.classList.add('allume') })), 'top 60%');
  });
  /* Le Cabinet : les fiches se rangent en défilant. */
  const fiches = $$('.fiche');
  fiches.forEach((f, i) => {
    f.setAttribute('data-effet', 'fiches');
    const k = matchMedia('(max-width: 900px)').matches ? .14 : 1;
    gsap.fromTo(f, { x: [-70, 50, -40][i % 3] * k, rotate: [-2, 2, -1.5][i % 3] }, { x: 0, rotate: 0, ease: 'none', scrollTrigger: { trigger: f.closest('section'), start: 'top bottom', end: 'top 25%', scrub: .6 } });
  });
  /* Article : les trois types arrivent de côté. */
  const kt = matchMedia('(max-width: 900px)').matches ? 14 : 60;
  $$('.type').forEach((t, i) => gsap.fromTo(t, { x: i % 2 ? kt : -kt }, { x: 0, ease: 'none', scrollTrigger: { trigger: t, start: 'top bottom', end: 'top 55%', scrub: .5 } }));
  /* Le logo roule jusqu'à sa place (fins de page). */
  $$('[data-effet="roule"]').forEach((l) => gsap.fromTo(l, { x: -90, rotate: -300 }, { x: 0, rotate: 0, ease: 'none', scrollTrigger: { trigger: l.closest('section'), start: 'top bottom', end: 'top 45%', scrub: .6 } }));
}

/* Boucles : la bulle du contact, la photo de Qui je suis qui respire, le 404 qui se balance. */
function boucles() {
  const bulle = $('[data-effet="bulle"]');
  if (bulle) boucle(bulle, (dt, t) => { bulle.style.transform = `translate3d(0, ${Math.sin(t * 1.4) * 7}px, 0) rotate(${Math.sin(t * .9) * 3}deg)`; });
  const qui = $('.qui-photo img');
  if (qui) boucle(qui, (dt, t) => { qui.style.transform = `scale(${1.04 + Math.sin(t * .5) * .035})`; });
  const code = $('[data-effet="balance"]');
  if (code) { code.style.transformOrigin = '50% 0'; boucle(code, (dt, t) => { code.style.transform = `rotate(${Math.sin(t * 1.6) * 5}deg)`; }); }
  const plume = $('.ct-plume');
  if (plume) { plume.setAttribute('data-effet', 'plume'); boucle(plume, (dt, t) => { plume.style.transform = `translate3d(${Math.sin(t * .7) * 8}px, ${Math.sin(t * 1.1) * 12}px, 0) rotate(${Math.sin(t * .9) * 10}deg)`; }); }
}

/* Contact : formulaire en trois étapes, récapitulatif en direct. */
function etapes() {
  const f = $('[data-etapes]');
  if (!f) return;
  const blocs = $$('[data-etape]', f), fil = $$('.etapes-fil li', f);
  let n = 0;
  const montrer = (i, focus) => {
    n = i;
    blocs.forEach((b, j) => b.classList.toggle('active', j === i));
    fil.forEach((li, j) => { li.classList.toggle('actif', j === i); li.classList.toggle('fait', j < i); });
    if (focus) { const c = blocs[i].querySelector('input:not([type=radio]), textarea, input:checked'); if (c) c.focus({ preventScroll: true }); blocs[i].scrollIntoView({ block: 'nearest' }); }
    window.ScrollTrigger?.refresh();
  };
  const signaler = (c) => {
    const id = 'erreur-' + (c.id || c.name);
    let p = document.getElementById(id);
    if (!p) { p = document.createElement('p'); p.id = id; p.className = 'champ-erreur'; p.setAttribute('aria-live', 'polite'); (c.closest('.champ') || c.parentElement).appendChild(p); c.setAttribute('aria-describedby', [c.getAttribute('aria-describedby'), id].filter(Boolean).join(' ')); }
    p.textContent = 'Ce champ est à remplir.';
    c.setAttribute('aria-invalid', 'true');
  };
  f.addEventListener('click', (e) => {
    if (e.target.closest('[data-suivant]')) {
      const b = blocs[n];
      const vides = $$('[required]', b).filter((c) => !c.value.trim());
      if (vides.length) { vides.forEach(signaler); vides[0].focus(); return; }
      montrer(Math.min(n + 1, blocs.length - 1), true);
    }
    if (e.target.closest('[data-precedent]')) montrer(Math.max(n - 1, 0), true);
  });
  /* Récapitulatif. */
  const recapMotif = $('[data-recap="motif"]'), recapEnt = $('[data-recap="entreprise"]');
  const maj = () => {
    const m = $('input[name="motif"]:checked', f);
    if (m && recapMotif) recapMotif.textContent = m.parentElement.textContent.trim();
    const e = $('[name="entreprise"]', f);
    if (recapEnt) recapEnt.textContent = e && e.value.trim() ? e.value.trim() : recapEnt.dataset.vide;
  };
  f.addEventListener('input', maj); f.addEventListener('change', maj);
  montrer(0, false); maj();
  /* Arrivée depuis l'ordonnance (?motif=…) : le motif est déjà coché, on passe à l'étape 2. */
  if (new URLSearchParams(location.search).get('motif') && $('input[name="motif"]:checked', f)) { setTimeout(maj, 50); }
}

const ETATS_FINAUX = () => {
  if (!gsap) return;
  gsap.set('.symptomes > li, .etiquette, .mots-cles li', { clearProps: 'transform,opacity' });
  $$('.mots-cles li').forEach((li) => li.classList.add('allume'));
  const sg = $('[data-effet="signature"]'); if (sg) gsap.set(sg, { clipPath: 'inset(-20% 0% -30% 0)' });
};

demarrer({
  preparer() {
    ouvertureAccueil();
    ordonnance();
    signature();
    etiquettes();
    bouee();
    pagesInterieures();
    boucles();
    etapes();
  },
  /* Intro : le cercle du logo roule jusqu'au centre, le nom s'écrit, puis le cercle glisse jusqu'à l'objet d'ouverture
     de la page et le panneau s'ouvre en cercle depuis lui (versObjet). */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-logo', { x: () => -Math.min(window.innerWidth * .4, 420), rotate: -320 }, { x: 0, rotate: 0, duration: .75, ease: 'power2.out' }, 0)
      .fromTo('.ouverture-nom', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .4 }, .45)
      .fromTo('.ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: .45 }, .6)
      .fromTo('.ouverture-ligne', { opacity: 0 }, { opacity: 1, duration: .3 }, .7)
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-trait', { opacity: 0, duration: .25 }, 1.0);
    versObjet(tl, { a: 1.0 });
    tl.call(arriveeHaut, null, 1.5);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set('.hero-titre .hero-ligne, .hero-apparait', { clearProps: 'transform,opacity', opacity: 1 });
    ETATS_FINAUX();
  },
  arrivee() { arriveeHaut(.1); },
});

/* Premier écran de chaque page : titre ligne à ligne, puis le reste. */
function arriveeHaut(delai = 0) {
  if (!gsap) return;
  const lignes = $$('.hero-titre .hero-ligne, [data-haut-ligne]');
  if (lignes.length) gsap.fromTo(lignes, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .7, stagger: .12, ease: 'power3.out', delay: typeof delai === 'number' ? delai : 0 });
  const autres = $$('.hero-apparait, [data-haut-apparait]');
  if (autres.length) gsap.fromTo(autres, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .6, stagger: .08, ease: 'power3.out', delay: (typeof delai === 'number' ? delai : 0) + .25 });
}
