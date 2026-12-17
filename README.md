# Portfolio — Aboutou Ouattara

## Présentation succincte

Ce projet est un portfolio professionnel réalisé pour présenter mon parcours, mes compétences techniques, mes expériences, mes formations et une sélection de projets web et logiciels.

Conçu en HTML, CSS et JavaScript, avec une intégration locale sous XAMPP, il propose une interface responsive en français, plusieurs vues thématiques et une navigation entre les projets, les certifications et une application interactive nommée Skill Shop.

L'objectif est de disposer d'une présentation accessible, cohérente et évolutive permettant de valoriser mon profil de développeur full stack auprès d'un recruteur, d'une entreprise ou d'un établissement de formation.

**Contexte :** TP noté « Outils et architecture web »

**Nature du projet :** portfolio personnel et CV numérique

**Technologies principales :** HTML5, CSS3, JavaScript, PHP, Java, C#, Python et MySQL

## Document de synthèse du TP

### Déroulement du déploiement

Le dossier du projet est conservé dans `cv/Réédition Portfolio` sur le serveur universitaire. Le `.htaccess` de ce dépôt est placé à la racine du dossier `Réédition Portfolio`; un second `.htaccess`, placé dans `cv`, redirige l'adresse d'entrée et les routes principales vers ce sous-dossier.

Adresse d'entrée de notation : `http://10.56.8.63/cv/`

La structure des fichiers HTML, CSS, JavaScript, images et dossiers reste intacte dans `cv/Réédition Portfolio`. Les URL canoniques sont `/cv/Réédition%20Portfolio/`, `/cv/Réédition%20Portfolio/cv`, `/cv/Réédition%20Portfolio/portfolio` et `/cv/Réédition%20Portfolio/contact`. Les alias `/cv/`, `/cv/cv`, `/cv/portfolio` et `/cv/contact` redirigent vers ces pages. `/cv/Réédition%20Portfolio/formations` redirige vers la section Formations de la page CV.

Le serveur Apache doit autoriser les fichiers `.htaccess` et avoir les modules `mod_rewrite`, `mod_headers`, `mod_deflate` et `mod_expires` activés. Pour l'indexation, `robots.txt` et `sitemap.xml` doivent également être copiés ou rendus accessibles depuis la racine HTTP du serveur, et non uniquement depuis le sous-dossier du projet.

### Objectif

Concevoir et mettre en œuvre une application web structurée présentant mon parcours professionnel et mes réalisations techniques.

### Besoin identifié

Le besoin consiste à centraliser sur une interface unique les éléments nécessaires à une candidature : identité, formation, compétences, expériences, certifications, projets et moyens de contact.

### Réalisations

- Création d'une page d'accueil structurée comme un CV web
- Mise en place d'une navigation responsive
- Présentation détaillée de projets personnels et professionnels
- Ajout d'un système de filtrage des projets
- Mise en œuvre d'un thème clair/sombre persistant
- Développement de l'application interactive Skill Shop
- Génération d'un QR code donnant accès au portfolio
- Organisation des ressources dans une architecture de dossiers claire

### Outils et architecture

Le portfolio repose sur des pages HTML reliées à des feuilles de styles CSS et à des scripts JavaScript. Les contenus sont organisés dans des dossiers dédiés aux images, projets, certifications, scripts et feuilles de styles. Les données de Skill Shop sont conservées localement dans le navigateur avec `localStorage`.

Le développement peut être exécuté avec un serveur web local tel que XAMPP. Cette approche facilite les tests, la lecture des fichiers et l'intégration dans un environnement proche de celui d'un hébergement web.

### Résultats

Le projet fournit un portfolio consultable sur ordinateur et sur mobile. La navigation, le changement de thème et les interactions JavaScript sont centralisés afin de maintenir une expérience homogène entre les différentes pages.

Le sujet et les critères du TP sont disponibles dans [`TP CV.pdf`](./TP%20CV.pdf). Les visuels, maquettes et captures des projets sont conservés dans le dossier [`projets/`](./projets/).

### SEO et URLs

- Réécriture des pages principales sous des URLs sans extension dans `cv/Réédition Portfolio`
- Redirection permanente des anciennes URLs `.html`
- Exclusion explicite de `data_exclu.xml` dans les règles de réécriture
- Métadonnées de description, titre, auteur et couleur du thème
- URLs canoniques sur les pages principales
- Sitemap XML et fichier `robots.txt` configurés pour l'adresse de notation

### Performance

- Images principales converties au format WebP afin de réduire leur poids
- Versions normales et minifiées disponibles pour les fichiers CSS et JavaScript
- CSS critique de la page d'accueil centralisé dans `css/critical.css`
- Feuilles de styles restantes chargées de manière asynchrone
- Règles de cache et de compression configurées dans `.htaccess` (elles nécessitent `mod_expires` et `mod_deflate`)

### Sécurité

- Désactivation du listage des dossiers
- Protection contre le hotlinking des fichiers images
- Pages personnalisées pour les erreurs HTTP 403 et 404
- En-têtes `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` et `Permissions-Policy` configurés dans `.htaccess` (ils nécessitent `mod_headers`)

## Aperçu

- Page d'accueil structurée comme un CV web
- Présentation du profil et des centres d'intérêt
- Parcours de formation et expériences professionnelles
- Galerie de projets professionnels et personnels
- Formulaire de contact
- Application interactive **Skill Shop**
- Certifications et documents téléchargeables

## Pages du portfolio

| Page | Description |
| --- | --- |
| `index.html` | Accueil, profil et aperçu du parcours |
| `cv.html` | CV web détaillé avec expériences, formations, compétences et centres d'intérêt |
| `portfolio.html` | Présentation détaillée des projets et captures d'écran |
| `contact.html` | Formulaire de prise de contact |
| `Skill Shop/index.html` | Application de gestion de crédits et d'acquisition de compétences |

## Projets présentés

| Projet | Description | Technologies |
| --- | --- | --- |
| Application Atlantik | Réservation de traversées maritimes | C#, MySQL |
| Bibliodrive | Réservation de livres en ligne pour une bibliothèque | PHP, MySQL |
| Autisme Trégor | Gestion des membres et des dons | Java, API REST, MySQL |
| Port de Pontrieux | Site avec carrousel et annonces | Symfony, PHP, MySQL |
| Pôle de Santé | Maquette de site vitrine | Figma |
| Skill Shop | Marché virtuel de compétences avec panier, crédits et persistance locale | HTML, CSS, JavaScript |

## Compétences mises en avant

- HTML5 et CSS3
- JavaScript
- Responsive design
- PHP
- Java
- C#
- Python
- TypeScript
- MySQL
- Symfony
- Angular
- API REST
- Git
- Tests et automatisation

## Fonctionnalités

- Navigation adaptée aux écrans mobiles
- Filtrage des projets professionnels et personnels
- Galerie de captures d'écran
- Chronologie des formations et expériences
- Affichage des certifications
- QR code généré sur les pages
- Thème clair/sombre mémorisé dans `localStorage`
- Application Skill Shop avec panier, portefeuille virtuel et compétences acquises

## Structure du dossier

```text
Réédition Portfolio/
├── index.html
├── cv.html
├── portfolio.html
├── contact.html
├── README.md
├── TP CV.pdf
├── portfolio.zip
├── .htaccess
├── robots.txt
├── sitemap.xml
├── assets/
├── certifications/
├── css/
│   ├── critical.css
│   ├── critical.min.css
├── fonts/
├── images/
├── js/
├── projets/
├── upload/
└── Skill Shop/
    ├── index.html
    ├── app.js
    ├── styles.css
    ├── README.md
    └── Skill Shop.pdf
```

## Technologies utilisées

- HTML5
- CSS3
- JavaScript
- Google Fonts
- QRCode.js
- PHP, Java, C#, Python et Symfony selon les projets présentés

## Installation en local

Le portfolio peut être ouvert directement dans un navigateur. Pour une utilisation locale avec un serveur web, placer le dossier dans le dossier `htdocs` de XAMPP, puis lancer Apache.

```text
http://localhost/Réédition Portfolio/
```

Les pages **index**, **portfolio** et **contact** peuvent ensuite être ouvertes depuis cette adresse. Pour que les URL canoniques de production et le sitemap correspondent à l'hébergement universitaire, mettez à jour l'adresse IP dans les métadonnées et fichiers SEO si elle change. Les fichiers `robots.txt` et `sitemap.xml` doivent aussi être accessibles depuis la racine HTTP du serveur pour les robots d'indexation.

## Application Skill Shop

La démonstration Skill Shop est accessible depuis le menu principal du portfolio ou directement à l'adresse suivante :

```text
http://localhost/Réédition Portfolio/Skill%20Shop/
```

Elle permet de :

- parcourir un catalogue de dix compétences ;
- ajouter ou retirer des compétences du panier ;
- produire des crédits virtuels ;
- acheter des compétences ;
- conserver l'état de l'application dans le navigateur ;
- basculer entre les thèmes clair et sombre.

La documentation détaillée de cette application se trouve dans [`Skill Shop/README.md`](./Skill%20Shop/README.md).

## Auteur

**Aboutou Ouattara**

- Étudiant en Licence Professionnelle CRRW
- Parcours Intégration et Web Design
- Développeur full stack
- E-mail : [aboutou.ouattara@etudiant.univ-reims.fr](mailto:aboutou.ouattara@etudiant.univ-reims.fr)

## Licence

Ce dépôt présente un portfolio personnel et ses projets réalisés dans un cadre éducatif ou professionnel.
