# Consignes pour les outils d'IA

Lire `docs/specifications.md` avant toute modification.

## Contenus

- Ne pas inventer un critère, une source, un indicateur ou une valeur. Un champ inconnu reste vide.
- Ne pas passer un critère à `valide` ni une traduction à `validee` : une personne du GT le fait.
- Ne pas changer le code d'un critère publié.
- Ne pas modifier la version 1 : elle est figée.

## Données personnelles

- Ne pas lire l'onglet `INSCRITS` du classeur source et ne pas versionner le classeur.
- Ne pas ajouter de nom sans l'accord de la personne.

## Code

- Garder le thème Starlight d'origine et le minimum de code sur mesure.
- Pas de service tiers, de police téléchargée ni d'IA dans le site publié. Seule exception : la mesure d'audience par le Matomo de l'INR, sans cookie (`src/lib/mesure.ts`).
- Budget : 100 Ko transférés et 10 requêtes par page.
- Toute fonction reste utilisable au clavier.
- Versions des dépendances figées. Demander avant d'en ajouter une.

## Git

- Utiliser l'identité git de la personne, sans la modifier.
- Ne pas mentionner un outil d'IA comme auteur ou coauteur.
