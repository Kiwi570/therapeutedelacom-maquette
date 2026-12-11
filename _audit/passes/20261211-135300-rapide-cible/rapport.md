# Rapport d’audit

Projet : `therapeutedelacom-maquette` · 11/12/2026 13:57:20 · 4 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /

## Résumé

- Statut : **6 échec(s)**
- Passe : `20261211-135300-rapide-cible` · version ?v=1
- Échecs : **6**
- À regarder : **12**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (6), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (6), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (13), souris immobile (2), vitesse (1), captures (1)

## Échecs

### texte coupé (2)

- **texte coupé** — `/` — article#ordo-papier > header.papier-tete > div > p.papier-qui:nth-of-type(2) « Manon · Thérapeute de la com' 11 décembre 2026 » — coupé par section#ordonnance « QU'EST-CE QUI COINCE DANS TA COM' ? Coche ce qui t » _(390×844 normal, 390×844 sansWebgl)_
- **texte coupé** — `/` — header.papier-tete > div > p.papier-qui:nth-of-type(2) > span.papier-date « 11 décembre 2026 » — coupé par section#ordonnance « QU'EST-CE QUI COINCE DANS TA COM' ? Coche ce qui t » _(390×844 normal, 390×844 sansWebgl)_

### élément recouvert (1)

- **élément recouvert** — `/` — section#temoignages > div.conteneur > h2 « CE QUE L'ON DIT DE MOI… » — par div.temoins > figure.temoin.temoin--1:nth-of-type(1) > span.temoin-bouee > svg _(390×844 normal)_

### lien profond (2)

- **lien profond** — `/ → /le-cabinet#scan` — section cachée sous l'en-tête (16 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /le-cabinet#scan` — section cachée sous l'en-tête (17 px) _(390×844 lien profond)_

### effet du plan absent (1)

- **effet du plan absent** — « disques » : aucun élément data-effet="disques"

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### texte de contenu sous 13 px (ordinateur) (7)

- **texte de contenu sous 13 px (ordinateur)** — `/` — div.entete-rangee > a.entete-logo > span.logo-mots > span.logo-sous:nth-of-type(2) « Thérapeute de la com' » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — article#ordo-papier > div.papier-bloc:nth-of-type(1) > p.papier-label:nth-of-type(1) « SYMPTÔMES NOTÉS » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — article#ordo-papier > div.papier-bloc:nth-of-type(2) > p.papier-label « PRESCRIPTION » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — article#ordo-papier > div.papier-bloc.papier-bloc--terrains:nth-of-type(3) > p.papier-label:nth-of-type(1) « À TRAVAILLER » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.article-carte:nth-of-type(1) > a > figure.media.article-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.article-carte:nth-of-type(2) > a > figure.media.article-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#appel > figure.media.appel-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (1)

- **section sans visuel** — `/` — section#terrains « MES TERRAINS DE JEU De la stratégie aux outils du  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (18.7 %), voir comparaisons/rechargement-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (2)

- **effet qui ne bouge pas au défilement** — `/` — section#ordonnance.ordonnance.fond-bleu — ordonnance-scene : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/` — ul.etiquettes — etiquettes : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 3 étape(s) notée(s), 10 min de travail pour 30 min de budget, 4 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2532 ms depuis le premier octet
- Ouverture / (390×844) : 2491 ms depuis le premier octet
- Bords de l’écran : 77 images d’intro, 2 de voile et 23 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 275, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1419, tâche la plus longue 0 ms
- mouvement / 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement / 390×844 : 7 section(s) sur 7 bougent au défilement
- Vitesse / : 0.81 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,parcours,mouvement
```
