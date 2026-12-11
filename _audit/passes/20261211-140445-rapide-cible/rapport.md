# Rapport d’audit

Projet : `therapeutedelacom-maquette` · 11/12/2026 14:18:33 · 14 min · 6 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /accompagnements,/qui-je-suis,/le-cabinet,/le-cabinet/3-types-de-contenus,/contact,/404

## Résumé

- Statut : **11 échec(s)**
- Passe : `20261211-140445-rapide-cible` · version ?v=1
- Échecs : **11**
- À regarder : **22**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (6), intro vers l’objet (1), moment de l’accueil (1), mesures (36), films d’ouverture (10), films de transition (10), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (9), liens vers la page en cours (5), changements de hauteur (4), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (12), souris immobile (2), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261211-135300-rapide-cible | rapide | / | toutes | 6 | 12 | 1 | échecs |
| **20261211-140445-rapide-cible** (celle-ci) | rapide | /accompagnements,/qui-je-suis,/le-cabinet,/le-cabinet/3-types-de-contenus,/contact,/404 | toutes | 11 | 22 | 1 | échecs |

## Échecs

### premier écran : bouton principal hors de l’écran (3)

- **premier écran : bouton principal hors de l’écran** — `/404` — section#debut > div.introuvable-carte > p:nth-of-type(3) > a.bouton « Revenir à l'accueil » _(844×390 normal)_
- **premier écran : bouton principal hors de l’écran** — `/accompagnements` — div.conteneur.acc-tete-grille > div > p.acc-actions:nth-of-type(2) > a.bouton « On parle de ta com' ? » _(844×390 normal)_
- **premier écran : bouton principal hors de l’écran** — `/le-cabinet/3-types-de-contenus` — div.conteneur.art-tete-grille > div > p:nth-of-type(3) > a.bouton « Lire l'article » _(844×390 normal)_

### contraste insuffisant (1)

- **contraste insuffisant** — `/contact` — div.conteneur.demande-grille > form.formulaire.etapes > ol.etapes-fil > li.actif:nth-of-type(1) « 1 » — 3.64:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### texte coupé (4)

- **texte coupé** — `/le-cabinet` — div.conteneur.seance-grille > ul.fiches > li.fiche.fiche--1:nth-of-type(1) > span.fiche-titre:nth-of-type(1) « LE TEST DES 10 SECONDES » — coupé par section#seance « UNE SÉANCE PAR SEMAINE Chaque semaine, une séance  » _(390×844 normal, 390×844 sansWebgl)_
- **texte coupé** — `/le-cabinet` — div.conteneur.seance-grille > ul.fiches > li.fiche.fiche--1:nth-of-type(1) > span.fiche-texte:nth-of-type(2) « Ton profil ou ton site : est-ce qu'on comprend ce  » — coupé par section#seance « UNE SÉANCE PAR SEMAINE Chaque semaine, une séance  » _(390×844 normal, 390×844 sansWebgl)_
- **texte coupé** — `/le-cabinet/3-types-de-contenus` — section#types > ol.conteneur.types-liste > li.type.type--1:nth-of-type(1) > span.type-num « 1 » — coupé par section#types « 1 LE CONTENU ÉDUCATIF Pour expliquer ce que tu fai » _(390×844 normal, 390×844 sansWebgl)_
- **texte coupé** — `/le-cabinet/3-types-de-contenus` — section#types > ol.conteneur.types-liste > li.type.type--3:nth-of-type(3) > span.type-num « 3 » — coupé par section#types « 1 LE CONTENU ÉDUCATIF Pour expliquer ce que tu fai » _(390×844 normal, 390×844 sansWebgl)_

### section sans effet au défilement (1)

- **section sans effet au défilement** — `/qui-je-suis` — section#fin.qui-fin.fond-bleu — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou petite animation du projet marquée data-effet) _(1366×768 normal, 390×844 normal)_

### effet du plan absent (2)

- **effet du plan absent** — « pastilles » : aucun élément data-effet="pastilles"
- **effet du plan absent** — « etiquettes » : aucun élément data-effet="etiquettes"

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### premier écran : information clé hors de l’écran (3)

- **premier écran : information clé hors de l’écran** — `/accompagnements` — div.conteneur.acc-tete-grille > div > p.acc-actions:nth-of-type(2) > span.acc-info « Chaque accompagnement se chiffre après un premier  » _(844×390 normal)_
- **premier écran : information clé hors de l’écran** — `/contact` — div.conteneur.ct-tete-grille > div:nth-of-type(1) > p.ct-actions:nth-of-type(2) > span.ct-info « Toute la France · 07 61 11 40 96 » _(844×390 normal)_
- **premier écran : information clé hors de l’écran** — `/le-cabinet` — section#debut > div.cab-tete-texte > p.cab-actions:nth-of-type(2) > span.cab-info « Et une séance chaque semaine sur Instagram » _(844×390 normal)_

### section sans visuel (8)

- **section sans visuel** — `/accompagnements` — section#tarif « ET LE TARIF ? Pas de grille toute faite : chaque a » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/contact` — section#demande « TA DEMANDE, EN TROIS ÉTAPES 1 2 3 Étape 1 sur 3 CE » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/le-cabinet` — section#seance « UNE SÉANCE PAR SEMAINE Chaque semaine, une séance  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/le-cabinet/3-types-de-contenus` — section#intro « Tu penses peut-être que tu dois publier des réels, » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/le-cabinet/3-types-de-contenus` — section#fin « Avec ces 3 types de contenus, tu peux déjà faire 9 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/qui-je-suis` — section#conviction « LA COMMUNICATION DOIT S'ADAPTER À TON ENTREPRISE.  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/qui-je-suis` — section#temoignage « CE QU'EN DIT MARIE BO Ce que j'ai particulièrement » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/qui-je-suis` — section#fin « ET TOI, QU'EST-CE QUI SE PASSE DANS TA COM' ? Raco » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### typographie française (3)

- **typographie française** — `/le-cabinet/3-types-de-contenus` — li.type.type--1:nth-of-type(1) > div.type-texte > p:nth-of-type(2) > strong « Exemple : » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/le-cabinet/3-types-de-contenus` — li.type.type--2:nth-of-type(2) > div.type-texte > p:nth-of-type(2) > strong « Exemple : » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/le-cabinet/3-types-de-contenus` — li.type.type--3:nth-of-type(3) > div.type-texte > p:nth-of-type(2) > strong « Exemple : » — espace insécable manquante avant ou après « : » _(1366×768 normal)_

### retour arrière : changement brusque (2)

- **retour arrière : changement brusque** — `/accompagnements` — à 67 ms (différence 32 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_
- **retour arrière : changement brusque** — `/accompagnements` — à 86 ms (différence 27 %) (films/retour-arrière-390.png) _(390×844 retour arrière)_

### retour avant : changement brusque (2)

- **retour avant : changement brusque** — `/qui-je-suis` — à 66 ms (différence 33 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_
- **retour avant : changement brusque** — `/qui-je-suis` — à 78 ms (différence 26 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/accompagnements` — écran différent à la même position après rechargement (9.1 %), voir comparaisons/rechargement-accompagnements-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (2)

- **effet qui ne bouge pas au défilement** — `/contact` — ol.etapes-fil — fil-etapes : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/le-cabinet` — ul.fiches — fiches : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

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
- Journal v1 : 6 étape(s) notée(s), 28 min de travail pour 35 min de budget, 4 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /accompagnements, /contact, /le-cabinet, /le-cabinet/3-types-de-contenus, /qui-je-suis.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /accompagnements (1366×768) : 2474 ms depuis le premier octet
- film de l'ouverture /accompagnements 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (1366×768) : 2451 ms depuis le premier octet
- Ouverture /le-cabinet (1366×768) : 2510 ms depuis le premier octet
- Ouverture /le-cabinet/3-types-de-contenus (1366×768) : 2493 ms depuis le premier octet
- Ouverture /qui-je-suis (1366×768) : 2511 ms depuis le premier octet
- Ouverture /accompagnements (390×844) : 2443 ms depuis le premier octet
- Ouverture /contact (390×844) : 2484 ms depuis le premier octet
- Ouverture /le-cabinet (390×844) : 2444 ms depuis le premier octet
- Ouverture /le-cabinet/3-types-de-contenus (390×844) : 2525 ms depuis le premier octet
- Ouverture /qui-je-suis (390×844) : 2521 ms depuis le premier octet
- Bords de l’écran : 401 images d’intro, 12 de voile et 124 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /contact : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /accompagnements : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /le-cabinet : aucune section épinglée ou plein écran.
- Tient dans l'écran /le-cabinet/3-types-de-contenus : aucune section épinglée ou plein écran.
- Tient dans l'écran /qui-je-suis : aucune section épinglée ou plein écran.
- Fluidité /accompagnements 1366×768 (molette) : 0 % d'images lentes sur 227, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 129, tâche la plus longue 0 ms
- Fluidité /le-cabinet 1366×768 (molette) : 0 % d'images lentes sur 181, tâche la plus longue 0 ms
- Fluidité /le-cabinet/3-types-de-contenus 1366×768 (molette) : 0 % d'images lentes sur 179, tâche la plus longue 0 ms
- Fluidité /qui-je-suis 1366×768 (molette) : 0 % d'images lentes sur 228, tâche la plus longue 0 ms
- Fluidité /accompagnements 390×844 (doigt) : 0 % d'images lentes sur 1335, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1414, tâche la plus longue 0 ms
- Fluidité /le-cabinet 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Fluidité /le-cabinet/3-types-de-contenus 390×844 (doigt) : 0 % d'images lentes sur 1351, tâche la plus longue 0 ms
- Fluidité /qui-je-suis 390×844 (doigt) : 0 % d'images lentes sur 1364, tâche la plus longue 0 ms
- mouvement /accompagnements 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /contact 1366×768 : 2 section(s) sur 2 bougent au défilement
- mouvement /le-cabinet 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement /le-cabinet/3-types-de-contenus 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement /qui-je-suis 1366×768 : 5 section(s) sur 6 bougent au défilement
- mouvement /accompagnements 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /contact 390×844 : 2 section(s) sur 2 bougent au défilement
- mouvement /le-cabinet 390×844 : 4 section(s) sur 4 bougent au défilement
- mouvement /le-cabinet/3-types-de-contenus 390×844 : 4 section(s) sur 4 bougent au défilement
- mouvement /qui-je-suis 390×844 : 5 section(s) sur 6 bougent au défilement
- Vitesse /accompagnements : 0.41 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.27 s de calcul au chargement (téléphone ralenti).
- Vitesse /le-cabinet : 0.32 s de calcul au chargement (téléphone ralenti).
- Vitesse /le-cabinet/3-types-de-contenus : 0.43 s de calcul au chargement (téléphone ralenti).
- Vitesse /qui-je-suis : 0.30 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,mouvement
```
