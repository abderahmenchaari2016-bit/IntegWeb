# Brief de départ — proposition à valider

## Idée

Sfax en escale : un guide de sorties présentant des activités culturelles, des balades et des ateliers. Le contenu peut être fictif ou libre de droits, comme l’autorise le sujet.

## Public et objectif

Le site s’adresse aux personnes qui veulent parcourir des idées de sorties depuis un téléphone ou un ordinateur. Il aide à explorer une liste, lire une fiche détaillée et envoyer une demande via un formulaire sans compte ni backend.

## Arborescence proposée

1. Accueil : présentation du guide et accès aux catégories.
2. Explorer : grille d’au moins six sorties avec filtres simples si le temps le permet.
3. Détail d’une sortie : description, durée indicative, conseils et médias optimisés.
4. À propos : intention du projet, équipe et crédits de contenus.
5. Contact : formulaire HTML accessible avec messages d’aide et de validation.

## Périmètre fonctionnel

- Navigation commune, utilisable au clavier.
- Parcours entre liste et fiche détaillée.
- Formulaire sans backend; prévoir une réponse statique ou une confirmation côté interface.
- Menu mobile et préférence de thème ajoutés progressivement avec JavaScript natif.
- Contenus et images vérifiés par l’équipe avant publication.

## Architecture proposée

- Pages HTML à la racine ou dans pages/.
- Styles dans assets/css/, séparés en tokens et composants.
- Modules JavaScript dans assets/js/.
- Icônes SVG et images optimisées dans assets/media/.
- Les règles métier de contenu restent dans HTML ou dans un fichier JSON statique.

## Maquettes à produire par l’équipe

Préparer au moins une vue mobile et une vue bureau pour l’accueil, la grille, la fiche et le formulaire. Montrer les états clair et sombre, ainsi que les états de focus et d’erreur du formulaire.

