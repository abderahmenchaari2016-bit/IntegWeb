# Sfax en escale — IntegWeb

Site statique de découverte de sorties à Sfax, réalisé en HTML, CSS et JavaScript natifs, sans backend ni dépendance à installer.

## Pages

- `index.html` : accueil et sélection de sorties.
- `explorer.html` : grille de six idées de sorties.
- `detail.html` : fiche pratique adaptée à chacune des six sorties sélectionnées.
- `contact.html` : formulaire avec validation HTML et confirmation locale.
- `about.html` : présentation du projet et crédits des contenus.
- `guide-style.html` : guide des composants et des styles.

## Contenus et fonctionnement

Les activités sont des propositions fictives créées pour la maquette. Chaque carte ouvre la fiche correspondante, avec une photo, sa description et ses informations indicatives. Les photos locales du dossier `assets/media/` proviennent de Wikimedia Commons ; leurs auteurs, sources et licences sont crédités dans `about.html`. Le formulaire affiche une confirmation dans le navigateur ; aucune donnée n’est envoyée à un serveur.

Le site comprend une navigation commune, un menu mobile, un choix de thème clair ou sombre mémorisé dans le navigateur, ainsi qu’une mise en page adaptée aux petits et grands écrans.

## Démarrer

Ouvrir `index.html` dans un navigateur ou lancer un serveur statique depuis la racine du projet, par exemple avec Live Server dans VS Code.

## Contraintes du projet

- HTML sémantique, CSS natif et JavaScript natif.
- Aucun framework, aucune bibliothèque de composants et aucun backend.
- Navigation clavier, états de focus visibles et progressive enhancement.
- CSS organisé avec des design tokens, des couches `@layer`, des composants BEM et des mises en page mobile-first.
- Les contrastes, le HTML et le CSS doivent être vérifiés avant toute déclaration de conformité aux critères WCAG.
