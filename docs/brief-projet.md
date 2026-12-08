# Cahier des charges — Sfax en escale

## Idée

Créer un guide web accessible et responsive qui donne envie de découvrir Sfax et ses environs à travers des idées de balades, de patrimoine, de nature et d’artisanat. Les lieux et les photos sont réels ; les activités et leurs informations pratiques sont des propositions fictives de la maquette.

## Public cible

- Visiteurs et touristes qui disposent de peu de temps et cherchent une idée de sortie.
- Habitants de Sfax qui souhaitent redécouvrir leur région.
- Toute personne qui consulte le guide sur téléphone, tablette ou ordinateur.

Le contenu doit rester lisible sans connaissance préalable de la région et utilisable au clavier ou avec un lecteur d’écran.

## Objectifs

1. Présenter six idées de sorties dans une grille illustrée par des photos de Sfax et de Kerkennah.
2. Permettre de consulter une fiche détaillée et de retrouver facilement la liste.
3. Fournir une navigation commune, un menu mobile, un thème clair/sombre et une expérience clavier prévisible.
4. Montrer une réalisation pédagogique en HTML, CSS et JavaScript natifs, sans framework ni backend.
5. Documenter les sources des photos et l’usage de l’IA.

## Arborescence des pages

Les cinq pages de contenu partagent la même navigation principale :

```text
Accueil (index.html)
├── Explorer (explorer.html) — grille de six sorties
│   └── Une sortie (detail.html) — fiche détaillée de la médina
├── Contact (contact.html) — formulaire de démonstration
└── À propos (about.html) — projet, accessibilité et crédits

Guide de style (guide-style.html) — page de référence des composants
```

Le guide de style est une page documentaire complémentaire, avec un sommaire interne. Les liens depuis les cartes ouvrent la fiche disponible ; les autres activités n’ont pas encore de fiche individuelle.

## Périmètre fonctionnel

### Inclus

- Navigation commune entre les cinq pages de contenu et lien d’évitement vers le contenu principal.
- Accueil et grille de six cartes avec images locales, textes alternatifs, crédits et variantes d’image responsives.
- Une fiche détaillée de sortie et des liens de retour vers la grille.
- Formulaire avec libellés, aides, validation HTML native et annonce de confirmation via `aria-live`. Il ne transmet et n’enregistre aucune donnée.
- Menu mobile, thème clair/sombre, prise en charge du focus, Échap pour fermer le menu et déplacement par flèches entre liens concernés. Tab conserve son comportement natif.
- Présentation À propos, guide de style et rapport d’usage de l’IA (`docs/ia-usage.md`).

### Hors périmètre actuel

- Réservation, compte utilisateur, envoi réel du formulaire, stockage ou API.
- Filtres dynamiques, recherche, carte interactive et fiches individuelles pour les six cartes.
- Promesse de conformité officielle : une validation W3C et un audit WCAG 2.2 AA complets restent à effectuer avant de revendiquer cette conformité.

## Architecture et règles de réalisation

- Pages statiques à la racine du projet, en HTML sémantique (`header`, navigation, `main`, sections nommées, articles de cartes, figures et formulaire avec labels).
- CSS natif dans `assets/css/` : tokens de base et sémantiques dans `tokens.css`, composants et dispositions dans `main.css` et `pages.css`. Les couches `@layer`, le nesting et les conventions BEM structurent le système.
- JavaScript natif dans `assets/js/main.js` pour le menu, le thème, les améliorations clavier et la démonstration du formulaire.
- Photos et variantes locales dans `assets/media/`; les crédits et licences apparaissent au plus près des images. Aucun service distant n’est nécessaire au rendu des pages.
- Mise en page mobile-first utilisant Grid, Flexbox, unités fluides et une container query. Les grilles s’adaptent d’une colonne mobile à plusieurs colonnes sur écran plus large.
- Les noms accessibles, l’ordre des titres, le focus visible et le fonctionnement sans interception de Tab sont à préserver lors de toute évolution.

## Maquettes filaires mobile et bureau

Ces schémas basse fidélité décrivent l’ordre et la disposition des blocs. Le thème sombre reprend la même structure que le thème clair ; les états de focus restent visibles dans les deux thèmes.

### Accueil

```text
MOBILE                              BUREAU
+----------------------+            +--------------------------------------+
| Marque          Menu |            | Marque | Navigation | Thème          |
+----------------------+            +--------------------------------------+
| Titre et introduction|            | Titre, texte, actions | Note locale  |
| Actions              |            +--------------------------------------+
| Note locale          |            | Titre de section                     |
+----------------------+            | [Carte] [Carte] [Carte]              |
| Titre de section     |            | [Carte] [Carte] [Carte]              |
| [Carte]              |            +--------------------------------------+
| [Carte]              |            | Pied de page                         |
| ...                  |            +--------------------------------------+
+----------------------+
| Pied de page         |
+----------------------+
```

### Explorer — grille des sorties

```text
MOBILE                              BUREAU
+----------------------+            +--------------------------------------+
| Marque          Menu |            | Marque | Navigation | Thème          |
+----------------------+            +--------------------------------------+
| Titre et introduction|            | Titre et introduction                |
| [Carte photo]        |            | [Carte]   [Carte]   [Carte]          |
| [Carte photo]        |            | [Carte]   [Carte]   [Carte]          |
| [Carte photo]        |            +--------------------------------------+
| ... (6 cartes)       |            | Pied de page                         |
+----------------------+            +--------------------------------------+
| Pied de page         |
+----------------------+
```

### Détail d’une sortie

```text
MOBILE                              BUREAU
+----------------------+            +--------------------------------------+
| Marque          Menu |            | Marque | Navigation | Thème          |
+----------------------+            +--------------------------------------+
| Titre et introduction|            | Titre et introduction                |
| [Grande photo]       |            | [Grande photo]  | Infos pratiques    |
| Crédit photo         |            | Description     | Action contact     |
| Description          |            | Conseils        | Retour à la grille |
| Conseils             |            +--------------------------------------+
| Infos pratiques      |            | Pied de page                         |
| Action / retour      |            +--------------------------------------+
+----------------------+
| Pied de page         |
+----------------------+
```

### Contact

```text
MOBILE                              BUREAU
+----------------------+            +--------------------------------------+
| Marque          Menu |            | Marque | Navigation | Thème          |
+----------------------+            +--------------------------------------+
| Titre et introduction|            | Titre et introduction                |
| Nom [____________]   |            | Nom [____________] | À propos        |
| E-mail [__________]  |            | E-mail [__________] | du guide       |
| Sujet [___________]  |            | Sujet [___________] |                |
| Message              |            | Message             |                |
| [Envoyer]            |            | [Envoyer]           |                |
| Confirmation/erreur  |            +--------------------------------------+
+----------------------+            | Pied de page                         |
| Pied de page         |            +--------------------------------------+
+----------------------+
```

Le formulaire garde des libellés persistants, des consignes associées aux champs et des erreurs compréhensibles. Le focus clavier est visible ; les états de validation et de confirmation sont annoncés. Les contrôles de thème ne changent pas l’ordre ni la structure des contenus.
