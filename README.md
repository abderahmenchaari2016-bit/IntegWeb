# Sfax en escale — IntegWeb

Site statique de découverte de sorties à Sfax, réalisé en HTML, CSS et JavaScript natifs, sans backend ni dépendance à installer.

## Pages

- `index.html` : accueil et sélection de sorties.
- `explorer.html` : grille de six idées de sorties.
- `detail.html` : fiche pratique d’une sortie.
- `contact.html` : formulaire avec validation HTML et confirmation locale.
- `about.html` : présentation du projet et crédits des contenus.
- `guide-style.html` : guide des composants et des styles.

## Contenus et fonctionnement

Les activités sont des propositions créées pour la maquette. Les illustrations SVG de `assets/media/` sont originales et réalisées pour le projet. Les pages d’accueil, Explorer et détail utilisent aussi des photos locales de Sfax et de Kerkennah, sous licence Creative Commons ; les auteurs, licences et pages sources sont indiqués sous chaque image. Le formulaire affiche une confirmation dans le navigateur ; aucune donnée n’est envoyée à un serveur.

Le site comprend une navigation commune, un menu mobile, un choix de thème clair ou sombre mémorisé dans le navigateur, ainsi qu’une mise en page adaptée aux petits et grands écrans.

## Démarrer

Ouvrir `index.html` dans un navigateur ou lancer un serveur statique depuis la racine du projet, par exemple avec Live Server dans VS Code.

## Contraintes du projet

- HTML sémantique, CSS natif et JavaScript natif.
- Aucun framework, aucune bibliothèque de composants et aucun backend.
- Navigation clavier, états de focus visibles et progressive enhancement.
- CSS organisé avec des design tokens, des couches `@layer`, des composants BEM et des mises en page mobile-first.
- Les contrastes, le HTML et le CSS doivent être vérifiés avant toute déclaration de conformité aux critères WCAG.
