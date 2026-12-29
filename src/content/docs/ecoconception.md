---
title: Rapport d'écoconception
description: "Audit d'écoconception du site RIA31 avec nr-analysis-cli : notes, poids et requêtes de dix pages, corrections, points restants et limites."
editUrl: false
tableOfContents: false
---

Mesure du 29 décembre 2026, sur dix pages du site en ligne.

L'INR a audité ce site avec [nr-analysis-cli](https://github.com/Institut-du-Numerique-Responsable/nr-analysis-cli), version 2.2.0. Cet outil libre contrôle des pages web d'après le RGESN, le GR491 et les Web Sustainability Guidelines. L'INR édite à la fois l'outil et ce site : ce rapport est une autoévaluation.

## Résultats

| Axe | Note moyenne |
|---|---|
| Écoconception (37 règles) | 82 sur 100 (B) |
| EcoIndex | 75 sur 100 (B) |
| Accessibilité (17 contrôles automatiques) | 100 sur 100 (A) |
| Performance du serveur (7 contrôles) | 62 sur 100 (C) |
| Sécurité (14 contrôles) | 65 sur 100 (C) |

La note d'accessibilité porte sur 17 contrôles automatiques. Elle ne donne pas un taux de conformité au RGAA.

## Détail par page

L'outil compte les fichiers reçus jusqu'à la fin du chargement initial. Un navigateur en demande d'autres ensuite : recherche, icônes, mesure d'audience. Nous avons donc ajouté une seconde mesure, page parcourue jusqu'en bas et cache vide.

| Page | EcoIndex | Éléments (DOM) | Selon l'outil | Chargement complet |
|---|---|---|---|---|
| [Accueil](/) | 82 (A) | 232 | 6 requêtes, 40 Ko | 10 requêtes, 96 Ko |
| [Accueil en anglais](/en/) | 82 (A) | 232 | 6 requêtes, 40 Ko | 10 requêtes, 93 Ko |
| [Critères de la V1](/v1/) | 68 (B) | 564 | 6 requêtes, 45 Ko | 10 requêtes, 73 Ko |
| [Critères de la V2](/v2/) | 60 (C) | 813 | 6 requêtes, 47 Ko | 10 requêtes, 75 Ko |
| [Fiche STR-1.01 de la V1](/v1/str-1-01/) | 79 (A) | 294 | 6 requêtes, 38 Ko | 9 requêtes, 66 Ko |
| [Fiche STR-1.04 de la V2](/v2/str-1-04/) | 74 (B) | 429 | 6 requêtes, 40 Ko | 10 requêtes, 96 Ko |
| [Méthode](/methode/) | 69 (B) | 543 | 6 requêtes, 44 Ko | 9 requêtes, 72 Ko |
| [Glossaire](/glossaire/) | 73 (B) | 437 | 6 requêtes, 40 Ko | 9 requêtes, 67 Ko |
| [Questions fréquentes](/faq/) | 79 (A) | 293 | 6 requêtes, 39 Ko | 9 requêtes, 67 Ko |
| [Contribuer](/contribuer/) | 79 (A) | 298 | 6 requêtes, 38 Ko | 9 requêtes, 66 Ko |

Notre budget est de 100 Ko et 10 requêtes par page. Les dix pages le respectent, mais trois d'entre elles dépassent 90 Ko.

## Corrections

L'outil a relevé trois défauts que nous avons corrigés dans le code après la mesure :

- **Mode sombre** : les pages déclarent leurs modes clair et sombre au navigateur.
- **Animations** : le site coupe les transitions si votre système demande moins d'animations.
- **Cache** : la configuration du serveur demande des ETags et garde les pages dix minutes. Votre navigateur évite ainsi de retélécharger un fichier inchangé.

L'outil valide les deux premières sur une copie locale du site. La troisième dépend de l'hébergeur : seule une nouvelle mesure en ligne la confirmera. Les notes ci-dessus datent d'avant ces corrections.

## Points restants

- **Liste des critères de la V2** : 813 éléments, au-dessus du seuil de 800 que recommande l'outil. C'est la page la moins bien notée à l'EcoIndex.
- **Scripts et styles dans les pages** : une partie vient du thème Starlight, une partie de notre mesure d'audience. L'outil préfère des fichiers séparés et minifiés.
- **Compression** : le serveur envoie du gzip. Brotli réduirait encore le poids, si l'hébergeur le propose.
- **Logos sans `srcset`** : nous gardons ce choix, car une image SVG s'adapte à toutes les tailles.

## Limites

- Dix pages ne représentent pas tout le site.
- L'outil simule un ordinateur en connexion filaire. Nous n'avons pas mesuré l'affichage sur téléphone.
- Le poids du chargement complet exclut la réponse du serveur de mesure d'audience. Le nombre de requêtes la compte.
- L'outil estime chaque visite à 1,5 g de CO₂e. Ce chiffre vient presque en entier d'un forfait par visite, identique pour toutes les pages : il ne permet pas de juger ce site.
- Une mesure automatique ne remplace pas un audit complet. Ce rapport n'est pas une déclaration de conformité au RGESN.

## Refaire la mesure

Installez l'outil d'après [son guide](https://github.com/Institut-du-Numerique-Responsable/nr-analysis-cli/blob/main/docs/guide.md). Écrivez les adresses des pages dans `urls.txt`, une par ligne, puis lancez :

```sh
nr analyse urls.txt
```

## Citer l'outil

Institut du Numérique Responsable et contributeurs, *nr-analysis-cli*, version 2.2.0, 28 décembre 2026, licence AGPL-3.0, <https://github.com/Institut-du-Numerique-Responsable/nr-analysis-cli>.
