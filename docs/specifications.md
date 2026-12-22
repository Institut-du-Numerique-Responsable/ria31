# RIA31 : spécifications

Version du 22 décembre 2026. La [conception](2026-12-22-refonte-ria31-conception.md) explique les choix ; ce document fixe les règles à appliquer.

## 1. Utilisateurs

| Rôle | Ce qu'il fait | Compte |
|---|---|---|
| Lecteur | Lit, cherche, filtre, télécharge | Aucun |
| Contributeur | Propose un changement | GitHub, ou aucun par le formulaire |
| Traducteur | Traduit ou relit dans sa langue | GitHub |
| Relecteur du GT | Accepte, corrige ou refuse | GitHub, droit d'écriture |
| Administrateur INR | Gère les droits, le domaine et les versions | GitHub, administrateur |

## 2. Fonctions

| N° | Fonction | Critère d'acceptation |
|---|---|---|
| F1 | Lire une fiche | Tout le texte s'affiche sans JavaScript. |
| F2 | Filtrer | Famille, thème, acteur, difficulté, statut, ODD. Plusieurs valeurs d'un même filtre s'additionnent ; deux filtres différents se croisent. L'adresse de la page garde les filtres. |
| F3 | Chercher | Recherche dans les textes de la langue affichée. |
| F4 | Changer de langue | Le lecteur reste sur la même fiche. |
| F5 | Lire une fiche non traduite | Le texte français s'affiche avec un avertissement. |
| F6 | Modifier une fiche | Le lien ouvre le bon fichier sur GitHub. |
| F7 | Proposer sans compte | Le code du critère est prérempli ; le GT reçoit un courriel. |
| F8 | Télécharger | CSV, JSON et Excel, avec format et poids affichés. |
| F9 | Suivre un ancien lien | `?id=STR-1_01` ouvre la fiche correspondante de la version 1. `?famille=STRATEGIE&reco=STR-1` ouvre la recommandation. |
| F10 | Consulter le glossaire | Chaque terme a un lien direct. |
| F11 | Lire la méthode | Le texte du GT (version 1.21, juin 2024) est une page du site, sans les noms des contributeurs. |
| F12 | Partager une fiche | Chaque critère a sa description ; toutes les pages ont l'image `partage.png`. |

## 3. Versions du référentiel

- **Version 1** : 41 critères et 13 recommandations. Figée, affichée par défaut. Codes d'origine conservés.
- **Version 2** : 82 critères et 23 recommandations. En préparation, avec un bandeau sur chaque fiche.
- L'adoption de la V2 par le GT inverse l'affichage par défaut. La version 1 reste en archive.

## 4. Données d'un critère

### Champs communs aux langues

Un fichier YAML par critère, `src/content/criteres/<version>/<adresse>.yaml`, avec la même adresse que la fiche : `str-1-04`.

| Champ | Obligatoire | Valeurs |
|---|---|---|
| `code` | Oui | V2 : `STR-1.04` ou `STR-1.03.2` |
| `version` | Oui | `v1`, `v2` |
| `famille` | Oui | `strategie`, `cadrage`, `experience`, `interface`, `socle` |
| `recommandation` | Oui | Code de la recommandation, comme `STR-1` |
| `statut` | Oui | `brouillon`, `en-relecture`, `publie` (en ligne, peut changer), `valide` (validé par le GT) |
| `themes` | Oui, liste vide admise | `utilite`, `green-it`, `securite`, `explicabilite`, `socio-ethique`, `conformite`, `apprentissage` |
| `difficulte` | Non | `simple`, `moyen`, `difficile` |
| `recurrence` | Non | `unitaire`, `mise-a-jour`, `periodique` |
| `acteurs` | Oui, liste vide admise | Voir ci-dessous |
| `odd` | Oui, liste vide admise | Nombres de 1 à 17 |
| `impacts` | Oui, liste vide admise | `prosperite`, `personnes`, `planete` |
| `ia_act` | Non | Vrai ou faux |
| `afnor_spec` | Non | Référence de la bonne pratique AFNOR SPEC, comme `BP13` |
| `revue` | Non | Date de la prochaine revue |

Acteurs : `dev`, `designer`, `chef-projet`, `product-owner`, `product-manager`, `manager`, `rse-nr`, `rh`, `dsi`, `equipe-projet`, `data-scientist`, `data-engineer`, `cdo`, `rssi`, `juridique`, `ethique`, `metier`, `referent-ia`, `referent-accessibilite`.

Un champ facultatif absent s'affiche « à compléter » dans la V2.

### Textes traduits

Un fichier Markdown par critère et par langue. Le titre est la question du critère. Sections, dans cet ordre : Pourquoi, Comment tester, Questions par thème, Indicateurs, Limites, Cas d'usage, Avis n° 7 du CNPEN. Une section sans contenu est omise.

| Emplacement | Adresse |
|---|---|
| `src/content/docs/v2/str-1-04.md` | `/v2/str-1-04/` |
| `src/content/docs/en/v2/str-1-04.md` | `/en/v2/str-1-04/` |

### Traductions

- Le traducteur saisit `a-relire` ou `validee`.
- Le site calcule « à traduire » si le fichier manque, et « à mettre à jour » si le texte français a changé depuis la traduction. Chaque traduction garde pour cela une empreinte du texte français.
- Langues au lancement : français et anglais. Ajouter une langue demande une ligne de configuration, un dossier et les libellés de l'interface.

### Icônes des ODD

Le site affiche les icônes officielles de l'ONU, en français et en anglais. `public/odd-fr.webp` et `public/odd-en.webp` contiennent chacun les 17 icônes, pour ne charger qu'une image par page.

- Ne pas redessiner, recolorer ni recadrer une icône : l'ONU demande de la montrer entière, avec son texte.
- Garder le logo INR sur la page et le lien vers les règles d'usage de l'ONU sous les icônes.
- Usage informatif seulement. L'ONU demande une autorisation écrite pour un usage commercial ou une collecte de fonds.
- Sources : fichiers français du site de l'ONU, repris de Wikimedia Commons (`F_SDG-goals_icons-individual-rgb-*.png`) ; affiche anglaise officielle de 2020.

## 5. Reprise du classeur

| Valeur du classeur | Valeur retenue |
|---|---|
| `STR3-01`, `STR-1.03-4`, `CAD-4.4` | `STR-3.01`, `STR-1.03.4`, `CAD-4.04` |
| « Socio-éthique », « socio-ethique » | `socio-ethique` |
| « Sociétal » (une ligne) | `socio-ethique`, à confirmer par le GT |
| « JPM CONFORMITE REGLEMENTAIRE et DATA ACT » | `conformite` |
| « Once », « Unitaire » | `unitaire` |
| « Update », « Mise à jour » | `mise-a-jour` |
| « Periodic », « Périodique » | `periodique` |
| « IARef », « IA Referent », « lA referent » et variantes | `referent-ia` |
| « Dépend-du-service-IA » dans les ODD | Liste vide, signalée au GT |

Règles :

- Le script lit une liste fermée d'onglets et de colonnes. `INSCRITS` n'en fait pas partie.
- Il s'arrête sur une valeur inconnue au lieu de la deviner.
- Sur 18 critères récents, l'argumentaire, le test et la difficulté ont glissé d'une colonne. Le script les remet en place.
- Il compare code et texte avant de fusionner la V2 et la V3-2. Il produit une liste des écarts pour le GT, dont `STR-1.05.1`, `STR-1.05.2` et `BCK-1.02`.
- Sur la version 1, le second `STR-1.03-1` garde son code et reçoit l'adresse `/v1/str-1-03-1-bis/`.

## 6. Contribution et relecture

1. Une proposition arrive par GitHub ou par courriel.
2. Les contrôles automatiques vérifient les fiches.
3. Un relecteur du GT décide. Il explique ses refus.
4. L'acceptation déclenche la publication.

GitHub refuse une modification de `main` sans relecture ni contrôles réussis. Sur l'offre gratuite, l'INR doit rendre le dépôt public pour activer cette protection et GitHub Pages.

### Formulaire sans compte

- Champs : code du critère, proposition (3 000 caractères au plus), courriel facultatif.
- Hébergé par l'INR, sans service tiers ni base de données. Le message part par courriel au GT.
- Protection : champ piège, délai minimal, limite d'envois par adresse IP. Pas de CAPTCHA.
- La mention RGPD précise l'usage, la durée de conservation et le contact. L'INR fixe la durée.
- Une erreur d'envoi conserve le texte saisi et affiche l'adresse du GT.

## 7. Exigences

| Domaine | Exigence |
|---|---|
| Poids | 100 Ko transférés et 10 requêtes au plus par page, recherche non ouverte |
| Accessibilité | RGAA niveau AA visé, parcours complet au clavier, écran de 320 px |
| Vie privée | Aucun cookie, aucun service tiers. Mesure d'audience par le Matomo de l'INR, avec un bouton de refus |
| Sécurité | Versions figées, alertes suivies, mise à jour testée chaque trimestre |
| Pérennité | Contenus en Markdown et YAML, lisibles sans le site |

## 8. Contrôles automatiques

- Champs et valeurs autorisées, code unique dans une version.
- Chaque fiche a ses données, et chaque donnée a sa fiche française.
- Liens internes valides.
- Budget de poids et de requêtes.
- Aucun classeur versionné.

## 9. Décisions attendues de l'INR

1. Licences, décidées le 22 décembre 2026 : EUPL 1.2 pour le code, CC BY-SA 4.0 pour les contenus, hors logos et icônes de l'ONU.
2. Relecteurs du GT.
3. Formulaire sans compte dès la première version : proposé.
4. Langues au lancement : français et anglais proposés.
5. Durée de conservation des messages du formulaire.
6. Personnes à citer, avec leur accord.
