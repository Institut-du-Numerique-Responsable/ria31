# Refonte du site RIA31 : conception

Date : 22 décembre 2026. Statut : à valider.

## Pourquoi

Le GT IA de l'INR écrit le RIA31, son référentiel IA éthique et responsable, dans un classeur Excel. Un administrateur l'importe à la main sur `ref-ia.isit-europe.org`. Les lecteurs n'ont que le courriel pour proposer un changement. L'INR remplace ce site pour publier la V2, recevoir des contributions et se passer de l'import Excel.

## Objectifs

- Écrire, corriger et enrichir les critères depuis le web, sans fichier Excel à faire circuler.
- Recevoir les propositions des internautes ; le GT décide de ce qu'il publie.
- Garder l'historique : qui a changé quoi, quand et pourquoi.
- Supprimer la base PHP, l'import Excel et l'espace d'administration.
- Publier le référentiel en plusieurs langues, avec le français comme référence.
- Conserver l'adresse actuelle et les liens déjà partagés vers les critères.

## Hors périmètre de la première version

- Outil d'autoévaluation avec score.
- Comptes utilisateurs et commentaires hébergés sur le site.

## Ce qu'il faut éviter

- Publier une donnée personnelle issue du classeur.
- Présenter un brouillon comme une règle validée par l'INR.
- Laisser deux sources de vérité, Excel et site, évoluer en parallèle.

## État des lieux

| Source | Contenu |
|---|---|
| Site, copie locale des données (décembre 2024) | 13 recommandations, 41 critères |
| Classeur, onglet « RIA V2 - Work in Progress » | 23 recommandations, 77 critères, 162 questions par thème |
| Classeur, onglet masqué « RIA31-Stable - V3-2 » | 23 recommandations, 74 critères, avec difficulté, ODD, acteurs, indicateurs, récurrence, limites |
| Classeur, onglet « Glossaire » | une vingtaine de termes |

Points relevés :

- Sur le site, deux critères portent le même code `STR-1_03-1`. Le second n'a donc pas de lien propre.
- Dans la V2, 13 critères n'ont pas d'argumentaire et 13 n'ont pas de test.
- Des commentaires de travail subsistent dans les textes `STR-1.05.1` et `STR-1.05.3`, et dans un nom de thème.
- `STR-1.05.2` ne désigne pas le même critère dans la V2 et dans la V3-2. Un rapprochement par code seul attribuerait à un critère les acteurs et indicateurs d'un autre.
- `CAD-4.4` (V2) et `CAD-4.04` (V3-2) sont le même critère.
- Les définitions de PUE, WUE et CUE sont à corriger : le glossaire écrit « Useless » au lieu de « Usage ».
- Les mentions de licence se contredisent : CC BY-SA 4.0 dans le classeur et les paramètres du site, Licence Ouverte 2.0 dans le pied de page.

## Approches étudiées

| Approche | Avantages | Inconvénients |
|---|---|---|
| **A. Dépôt GitHub et site statique (retenue)** | Pas de serveur ni de base à maintenir. Historique et relecture intégrés. Principe déjà utilisé par l'INR pour le guide Architecture informatique responsable. | Compte GitHub gratuit nécessaire pour contribuer directement. |
| B. Wiki MediaWiki | Édition en ligne connue du public. | Une modification paraît avant relecture. Champs structurés, filtres et exports difficiles à garantir. |
| C. Application sur mesure (PHP et base de données) | Contribution sans compte GitHub, interface libre. | Comptes, spam, sécurité, RGPD et sauvegardes à gérer. L'INR devrait maintenir l'application. |

L'INR a retenu l'approche A, avec Starlight, le 22 décembre 2026.

### Choix de l'outil

Essai du 22 décembre 2026 : les mêmes 77 fiches de test, réglages d'origine. Poids d'une fiche compressée, calculé depuis les fichiers produits, recherche non ouverte.

| Outil | Poids | Raison du choix ou du rejet |
|---|---:|---|
| **Starlight 0.43.4 (retenu)** | 22 Ko | Multilingue fourni, champs des fiches contrôlés, équipe active, documentation accessible aux IA de développement. |
| Zensical 0.1.7 (plan B) | 85 Ko | Outil jeune. Le multilingue figure sur sa feuille de route, sans date. |
| VitePress 1.6.4 | 145 Ko | Filtres à écrire en Vue. |
| Docusaurus 3.10.2 | 178 Ko | Pages plus lourdes, une personne fait l'essentiel du développement. |
| MkDocs Material | non testé | Fin de vie annoncée au 5 mai 2027. |

Risques de Starlight : version 0.x, dépendance à Cloudflare qui emploie l'équipe d'Astro, 6 alertes de sécurité modérées dans un composant de fabrication. Réponse : versions figées, mise à jour testée chaque trimestre, contenu en Markdown réutilisable.

## Ce que voit le lecteur

- **Accueil** : présentation, cinq familles, recherche, accès à la version publiée et à la V2 en préparation.
- **Page d'un critère** : code, question, recommandation, argumentaire, test, questions par thème, difficulté, acteurs, ODD, indicateurs, limites et statut.
- **Listes filtrables** : par famille, thème, acteur, difficulté et statut.
- **Glossaire**, **méthode**, **contributeurs** et **téléchargements**.

```
STR-1.03.2 · Stratégie                     [ Brouillon ]
Peut-on répondre au besoin sans IA ?

Pourquoi       ...
Comment tester ...
Questions      Utilité · Green IT · Sécurité
Fiche          Difficulté · Acteurs · ODD · Indicateurs

[ Modifier cette page ]  [ Signaler un problème ]
```

(Texte du critère abrégé pour l'exemple.)

## Deux versions côte à côte

- **Version publiée** : les 41 critères actuels, figés. Elle reste la référence affichée par défaut.
- **V2 en préparation** : les 77 critères, ouverts aux contributions, avec un bandeau « travail en cours ».

Chaque critère de la V2 est « brouillon », « en relecture » ou « validé ». Tous commencent en brouillon. Quand le GT adopte la V2, elle devient la version par défaut et la précédente passe en archive.

## Comment on contribue

1. **Formulaire GitHub** : signaler un problème, proposer un critère ou un terme de glossaire. Compte GitHub gratuit.
2. **Modification directe** : le lien « Modifier cette page » ouvre la fiche dans le navigateur et crée une proposition. Compte GitHub gratuit.
3. **Formulaire sans compte, sur chaque fiche (à confirmer)** : le code du critère est prérempli et le GT reçoit la proposition par courriel. Un membre reporte sur GitHub celles que le GT retient. À défaut, la page affiche l'adresse de courriel du GT.

Des contrôles automatiques vérifient les fiches modifiées : code unique, champs obligatoires, thème et statut connus. Une personne désignée par le GT relit et accepte. Le site se met alors à jour.

La page « Contribuer » prévient que les échanges sur GitHub sont publics.

Le formulaire sans compte demande un petit script sur l'hébergement de l'INR, une protection contre le spam et une mention RGPD. L'adresse de courriel du lecteur reste facultative. Aucun service tiers.

## Organisation technique

- Projet dans `inr/ria31/`, avec son propre dépôt Git. L'ancien site reste intact dans `guide_IA/`.
- Starlight fabrique le site et GitHub Actions le publie. Thème d'origine, peu de code sur mesure.
- Un fichier Markdown par critère et par langue.
- Un fichier de données par critère pour les champs communs aux langues : difficulté, acteurs, ODD, thèmes, statut.
- Code à écrire : filtres, suivi des traductions, exports, redirection des anciens liens.
- Codes unifiés au format `STR-1.03.2`. Une table conserve les anciens codes. Le GT ne réattribue pas un code publié.
- Les anciens liens `?id=STR-1_01` renvoient vers la fiche française grâce à un court script sur l'accueil.
- Exports Excel, CSV et JSON produits à chaque publication, pour la consultation seulement.
- Un fichier `AGENTS.md` donne aux IA de développement les règles du projet. Une personne relit le code qu'elles écrivent.
- Aucun cookie. Accessibilité visée : RGAA, niveau AA.

## Multilingue

- Lancement proposé en français et en anglais. Espagnol, allemand et néerlandais ensuite, comme sur le wiki NR.
- Le GT valide un critère en français avant sa traduction.
- Un critère garde le même code dans toutes les langues.
- Chaque traduction a un statut : « à traduire », « à relire », « validée » ou « à mettre à jour » quand le français a changé.
- Une personne dont c'est la langue relit la traduction. Une IA peut préparer le brouillon.
- Une fiche non traduite s'affiche en français, avec un avertissement.

## Sobriété et inclusion

Règles Green Claude appliquées, avec le critère RGESN 2024 correspondant. Les seuils chiffrés sont des choix du projet.

- **Budget par page** : 100 Ko transférés et 10 requêtes au plus, contrôlés à chaque modification (`ECO-FRONT-15`, RGESN 6.1).
- **Mesure avant et après** : même parcours, de l'accueil à une fiche, sur l'ancien et le nouveau site (`ECO-STRAT-01`, RGESN 1.4 et 1.5).
- **Lecture sans JavaScript** : les fiches sont du HTML. Les scripts servent à la recherche, aux filtres, au menu, au thème clair ou sombre et aux anciens liens.
- **Recherche et filtres dans le navigateur** : l'index est chargé à la première utilisation (`ECO-FRONT-02`, RGESN 6.5).
- **Polices du système, pictogrammes SVG** : ni jQuery, ni police téléchargée, ni service tiers (`ECO-UX-05`, `ECO-CONT-03`, `ECO-SPEC-04`).
- **Appareils anciens, connexion lente, écran de 320 px** : testés avant mise en ligne (`ECO-SPEC-02`, `ECO-SPEC-03`, `ECO-SPEC-06`).
- **Clavier et lecteur d'écran** : lien d'évitement, focus visible, titres et champs correctement balisés (`ECO-UX-08`).
- **Téléchargements** : format et poids affichés à côté du lien (`ECO-CONT-06`, RGESN 5.7).
- **Fin de vie** : date de revue sur chaque critère ; les critères retirés restent consultables en archive (`ECO-STRAT-07`).
- **Pas d'IA dans le site** : la recherche et les filtres couvrent le besoin (`ECO-ALGO-08`).

## Reprise des données

Un script d'import, utilisé une seule fois, lit uniquement des colonnes explicitement autorisées.

- Textes : onglet V2.
- Difficulté, ODD, acteurs, indicateurs, récurrence et limites : onglet V3-2, rapprochés par code **et** par texte. Les cas douteux vont dans une liste à vérifier par une personne.
- Version publiée : données du site actuel, après comparaison avec le site en ligne.
- Le script laisse vides les champs manquants et le site les signale « à compléter ».
- Le script retire les commentaires de travail et les liste pour le GT.
- Le script ne lit pas l'onglet `INSCRITS`. Le `.gitignore` exclut le classeur du dépôt. L'INR demande l'accord d'un contributeur avant de le nommer.

## Vérifications avant mise en ligne

- 41 critères publiés et 77 critères V2 présents, sans doublon de code.
- Aucun nom de l'onglet `INSCRITS` dans le dépôt ni dans le site, sauf accord.
- Tous les anciens liens fonctionnent. Le cas `STR-1_03-1` mène au premier des deux critères, comme aujourd'hui.
- Budget de poids et de requêtes respecté sur l'accueil, une liste et une fiche.
- Site utilisable au clavier et sur mobile, contrastes contrôlés.
- Une fiche non traduite affiche le français et son avertissement.
- Une contribution d'essai suivie de bout en bout.

## Étapes

1. Maquette de l'accueil avec ses filtres et d'une fiche en français et en anglais, à valider. Si les filtres ou le budget de poids échouent, retour au choix de l'outil.
2. Construire le projet et importer les données en local, puis faire relire le résultat.
3. Créer le dépôt GitHub public et publier à une adresse provisoire, après accord explicite.
4. Essai avec quelques membres du GT.
5. Basculer `ref-ia.isit-europe.org` (modification DNS), après accord explicite. L'ancien site reste disponible pour un retour arrière.

## À confirmer par l'INR

- Formulaire sans compte dès la première version : proposé.
- Langues au lancement : français et anglais proposés.
- Licence unique : CC BY-SA 4.0 proposée, car c'est celle du classeur et de la méthode.
- Personnes du GT chargées de relire et d'accepter les propositions.
- Accord des personnes à citer comme contributrices.

L'INR tranche ces points avant la publication. La construction locale peut commencer sans eux.
