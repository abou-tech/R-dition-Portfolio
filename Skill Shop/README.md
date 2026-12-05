# Synthèse — Skill Shop, Marché des Compétences

## Présentation

Skill Shop est une application monopage réalisée uniquement avec HTML, CSS et JavaScript natif. Elle propose un portefeuille de crédits, un catalogue fixe de dix compétences, un panier d'achat, un suivi des compétences acquises et une zone de production de crédits. L'interface s'adapte aux écrans mobiles, prend en charge la navigation clavier et annonce les changements importants aux technologies d'assistance.

Les classes des composants suivent une convention BEM : le bloc nomme le composant, `__` ses éléments et `--` ses variantes ou états. Les mêmes noms sont utilisés dans le HTML, les styles et les classes créées par JavaScript.

Le bouton de thème applique la classe `dark` à l'élément racine. Les couleurs du thème clair et du thème sombre sont définies par variables CSS ; le choix est mémorisé dans `localStorage` sous `portfolio-theme`, avec la préférence système utilisée lors de la première visite. Le même script et la même préférence sont partagés entre les pages du portfolio et Skill Shop.

## Choix d'implémentation

- **Catalogue — option A, données fixes :** les dix offres sont centralisées dans le tableau `CATALOGUE` de `app.js`, avec un identifiant stable, un nom, une catégorie, un prix et une description. Ce choix permet de garder les achats vérifiables et d'éviter que des valeurs saisies dans un formulaire ne contournent les règles du magasin.
- **Panier — option A, bouton « Ajouter » :** chaque carte dispose d'un bouton explicite. Une compétence déjà au panier ou déjà acquise ne peut pas être ajoutée de nouveau. Ce modèle est simple à comprendre, fonctionne au clavier et sur écran tactile, et évite de dépendre du glisser-déposer.
- **Crédits initiaux :** un nouveau navigateur commence avec 500 crédits. Les prix et gains sont exprimés dans la même unité.

## État et persistance

L'application stocke un seul objet JSON sous la clé `skill-shop-state-v1` :

```json
{
  "credits": 500,
  "cart": ["flexbox-grid"],
  "acquired": []
}
```

Les tableaux `cart` et `acquired` contiennent les identifiants du catalogue, plutôt que des copies complètes de ses fiches. Cela évite les incohérences si le texte ou le prix d'une offre est modifié dans le code. L'état est restauré au chargement, vérifié (crédits entiers non négatifs et identifiants connus), puis réécrit après chaque mutation. Un état illisible ou invalide est signalé et réinitialisé ; une erreur de stockage est affichée aux technologies d'assistance et inscrite dans la console.

La validation d'achat calcule d'abord le coût total. Si le solde est insuffisant, aucun état n'est modifié et un message indique le montant manquant. Sinon, le total est débité et tous les articles passent dans les compétences acquises au cours de la même mise à jour.

## Gain et interactions

La production accepte de 0,5 à 24 heures, par incréments de 0,5 heure, et octroie 20 crédits par heure. Le formulaire bloque les valeurs invalides ; après une production réussie, son bouton est désactivé pendant trois secondes au moyen de `setTimeout`, ce qui rend visible le délai avant une nouvelle action.

Les cartes réagissent au survol par une classe CSS ajoutée/retirée en JavaScript. L'ajout au panier et la validation d'achat déclenchent également des classes d'animation. Les raccourcis **C** (vider le panier) et **P** (masquer/afficher le panier) sont ignorés lorsqu'un champ, un bouton ou un autre contrôle est actif, afin de ne pas gêner la saisie.

## Cohérence visuelle et intégration au portfolio

Skill Shop se trouve dans le même dépôt que le portfolio, dans le dossier `Skill Shop`. Les menus des pages d'accueil, de projets et de contact proposent un lien **« Skill Shop »** vers l'application. Son en-tête fournit également un lien de retour vers la page d'accueil du portfolio.

La page reprend les repères visuels du site : fond clair, bleu nuit, gris bleuté et accent orange, ainsi que la police Bricolage Grotesque. Les couleurs et les polices restent centralisées dans les variables CSS de `styles.css` pour faciliter leur évolution avec la charte du portfolio.
