# Rapport d’audit

Projet : `therapeutedelacom-maquette` · 11/12/2026 15:10:32 · 23 min · 7 page(s) · audit complet

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261211-144801-complet` · version ?v=1
- Échecs : **0**
- À regarder : **11**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (6), intro vers l’objet (1), moment de l’accueil (1), mesures (273), balayage (6), films d’ouverture (12), films de transition (12), bords de l’écran (7), intro accélérable et passable (7), menu (1), clavier (7), liens et boutons (7), liens profonds (11), liens vers la page en cours (6), changements de hauteur (5), fluidité (12), défilement selon l’appareil (5), mouvement (12), effets du plan (14), souris immobile (4), vitesse (6), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261211-135300-rapide-cible | rapide | / | toutes | 6 | 12 | 1 | échecs |
| 20261211-140445-rapide-cible | rapide | /accompagnements,/qui-je-suis,/le-cabinet,/le-cabinet/3-types-de-contenus,/contact,/404 | toutes | 11 | 22 | 1 | échecs |
| 20261211-141912-standard | standard | toutes | toutes | 5 | 10 | 1 | échecs |
| 20261211-143818-complet-partiel | complet | toutes | mesures, ecran | 0 | 7 | 0 | complet |
| 20261211-144435-standard-cible-partiel | standard | /,/le-cabinet/3-types-de-contenus | fichiers, mesures | 0 | 3 | 0 | complet |
| **20261211-144801-complet** (celle-ci) | complet | toutes | toutes | 0 | 11 | 1 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### numéro de version (1)

- **numéro de version** — ?v=1 est celui de la dernière livraison : à changer avant de livrer

### section sans visuel (7)

- **section sans visuel** — `/accompagnements` — section#tarif « ET LE TARIF ? Pas de grille toute faite : chaque a » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#demande « TA DEMANDE, EN TROIS ÉTAPES 1 2 3 Étape 1 sur 3 CE » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/le-cabinet` — section#seance « UNE SÉANCE PAR SEMAINE Chaque semaine, une séance  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/le-cabinet/3-types-de-contenus` — section#intro « Tu penses peut-être que tu dois publier des réels, » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/le-cabinet/3-types-de-contenus` — section#fin « Avec ces 3 types de contenus, tu peux déjà faire 9 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/qui-je-suis` — section#conviction « LA COMMUNICATION DOIT S'ADAPTER À TON ENTREPRISE.  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/qui-je-suis` — section#temoignage « CE QU'EN DIT MARIE BO Ce que j'ai particulièrement » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (18.0 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/accompagnements` — écran différent à la même position après rechargement (9.1 %), voir comparaisons/rechargement-accompagnements-*.png _(1366×768)_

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
- Journal v1 : 10 étape(s) notée(s), 69 min de travail pour 40 min de budget, 4 min d’attente de l’utilisateur.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2566 ms depuis le premier octet
- Ouverture /accompagnements (1366×768) : 2473 ms depuis le premier octet
- film de l'ouverture /accompagnements 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (1366×768) : 2461 ms depuis le premier octet
- Ouverture /le-cabinet (1366×768) : 2415 ms depuis le premier octet
- Ouverture /le-cabinet/3-types-de-contenus (1366×768) : 2480 ms depuis le premier octet
- film de l'ouverture /le-cabinet/3-types-de-contenus 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /qui-je-suis (1366×768) : 2425 ms depuis le premier octet
- Ouverture / (390×844) : 2545 ms depuis le premier octet
- Ouverture /accompagnements (390×844) : 2511 ms depuis le premier octet
- Ouverture /contact (390×844) : 2455 ms depuis le premier octet
- Ouverture /le-cabinet (390×844) : 2470 ms depuis le premier octet
- Ouverture /le-cabinet/3-types-de-contenus (390×844) : 2502 ms depuis le premier octet
- Ouverture /qui-je-suis (390×844) : 2502 ms depuis le premier octet
- Bords de l’écran : 598 images d’intro, 16 de voile et 171 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /contact : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /accompagnements : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /le-cabinet : aucune section épinglée ou plein écran.
- Tient dans l'écran /le-cabinet/3-types-de-contenus : aucune section épinglée ou plein écran.
- Tient dans l'écran /qui-je-suis : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 282, tâche la plus longue 0 ms
- Fluidité /accompagnements 1366×768 (molette) : 0 % d'images lentes sur 234, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 130, tâche la plus longue 0 ms
- Fluidité /le-cabinet 1366×768 (molette) : 0 % d'images lentes sur 184, tâche la plus longue 0 ms
- Fluidité /le-cabinet/3-types-de-contenus 1366×768 (molette) : 0 % d'images lentes sur 176, tâche la plus longue 0 ms
- Fluidité /qui-je-suis 1366×768 (molette) : 0 % d'images lentes sur 225, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1417, tâche la plus longue 0 ms
- Fluidité /accompagnements 390×844 (doigt) : 0 % d'images lentes sur 1338, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1412, tâche la plus longue 0 ms
- Fluidité /le-cabinet 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /le-cabinet/3-types-de-contenus 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /qui-je-suis 390×844 (doigt) : 0 % d'images lentes sur 1362, tâche la plus longue 0 ms
- mouvement / 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /accompagnements 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /contact 1366×768 : 2 section(s) sur 2 bougent au défilement
- mouvement /le-cabinet 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement /le-cabinet/3-types-de-contenus 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement /qui-je-suis 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement / 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /accompagnements 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /contact 390×844 : 2 section(s) sur 2 bougent au défilement
- mouvement /le-cabinet 390×844 : 4 section(s) sur 4 bougent au défilement
- mouvement /le-cabinet/3-types-de-contenus 390×844 : 4 section(s) sur 4 bougent au défilement
- mouvement /qui-je-suis 390×844 : 6 section(s) sur 6 bougent au défilement
- Vitesse / : 0.74 s de calcul au chargement (téléphone ralenti).
- Vitesse /accompagnements : 0.66 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.30 s de calcul au chargement (téléphone ralenti).
- Vitesse /le-cabinet : 0.48 s de calcul au chargement (téléphone ralenti).
- Vitesse /le-cabinet/3-types-de-contenus : 0.44 s de calcul au chargement (téléphone ralenti).
- Vitesse /qui-je-suis : 0.39 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
