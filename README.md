# Maquette · Manon, Thérapeute de la Com'

Maquette de démonstration du futur site de therapeutedelacom.fr. Adresse : https://therapeutedelacom-maquette.vercel.app

Direction A « La consultation » : blanc franc, orange #D76436 et bleu #86B1BC de la marque, titres en capitales Parkinsans, texte en DM Sans, notes manuscrites en Caveat. Le moment de l'accueil est **l'ordonnance** : le visiteur coche ce qui coince dans sa com', l'ordonnance tamponnée lui indique laquelle des trois formules lui va et préremplit le motif du formulaire de contact.

## Pages

| Page | Adresse | Contenu |
|---|---|---|
| Accueil | `/` | ouverture, l'ordonnance, Manon, terrains de jeu, témoignages, Le Cabinet, appel |
| Accompagnements | `/accompagnements` | les trois formules, le tarif, l'ordonnance en rappel |
| Qui je suis | `/qui-je-suis` | parcours, pour qui, conviction, témoignage de Marie Bo |
| Le Cabinet | `/le-cabinet` | ressources (2 articles), la séance hebdomadaire sur Instagram |
| Article | `/le-cabinet/3-types-de-contenus` | l'article de Manon, avec ses trois exemples |
| Contact | `/contact` | formulaire en trois étapes (simulé), coordonnées |
| 404 | `/404` | page introuvable |

Pages du site actuel non reprises : l'article de modèle Wix « Take Control of Your Life and Finances » (à supprimer du site actuel). Les publications Instagram intégrées à l'accueil actuel sont remplacées par un lien vers le compte.

## À fournir par le client (à compléter)

- **Mentions légales** : nom ou raison sociale, statut, adresse, SIRET, directeur de la publication.
- **Hébergeur** : Vercel Inc., adresse à vérifier sur le site de Vercel au moment de la mise en ligne.
- **Politique de confidentialité** (RGPD) : données du formulaire, finalité, durée de conservation, droits.
- **Assurance professionnelle**, si elle doit être citée.
- **Tarifs** : non publiés sur le site actuel. La maquette dit « Chaque accompagnement se chiffre après un premier échange » (accueil de la page Accompagnements, bande « Et le tarif ? »). À remplacer par des prix si Manon le souhaite.
- **Checklist « Scan express » (PDF de 4,43 Mo)** : présente sur le site actuel, pas dans la maquette. La carte de la page Le Cabinet n'a pas encore de bouton de téléchargement : à ajouter avec le fichier.
- **Localisation** : les hashtags Instagram parlent des Hautes-Alpes, le site dit « Toute la France ». La maquette n'affiche que « Toute la France ».
- **Exemples de contenus** (article « 3 types de contenus ») : trois visuels repris du blog actuel, en petit format (628 px). Fournir les originaux si possible, et confirmer l'accord des personnes qui y figurent.
- **Crédits photo** du shooting de Manon (nom du ou de la photographe).

## Images

- Photos de Manon : celles du site actuel (shooting). Les photos de banque d'images du site actuel ne sont pas reprises.
- **Illustrations générées** (Grok) : fauteuil du Cabinet (ordinateur et téléphone), cartes des deux articles, fond de l'appel final, 404. Chacune porte la mention « Illustration générée » : **à garder sur le site final**.

## Mise en ligne définitive : à retirer ou à changer

- `noindex` : balise robots dans `source/gabarits/commun.mjs` et en-tête `X-Robots-Tag` dans `vercel.json`.
- Formulaire simulé : à brancher sur un vrai service d'envoi.
- Mentions « à compléter » du pied de page : à remplacer par des liens vers les vraies pages.
- La phrase sur les tarifs, si des prix sont publiés.

## Technique

Site statique (HTML, CSS, JavaScript), sans étape de construction. Les pages sont générées depuis `donnees/` et `source/` par `node outils/generer.mjs` : ne jamais modifier les fichiers HTML à la main. Audit : `node _audit/audit.mjs` (rapport dans `_audit/rapport/`).
