---
title: Méthode
description: "Mode d'emploi du RIA31 : structure du référentiel, lecture d'un critère, calcul du score de conformité."
editUrl: false
tableOfContents: false
head:
  - tag: title
    content: "Méthode d'évaluation d'une IA responsable | RIA31"
---

:::note
Texte du groupe de travail, version 1.21 de juin 2024. Les nombres et les renvois datent de cette version. Le référentiel publié compte aujourd'hui 41 critères.
:::

## Introduction

L’Institut du Numérique Responsable – INR / ISIT (Institute for Sustainable IT), a développé un référentiel de Conception Responsable de Services Numériques (Guide de référence “GR491” en Français / Handbook “HB491” en Anglais) destiné aux organisations (entreprises, administrations, collectivités territoriales, associations, …) de toutes tailles afin de permettre la prise en compte des enjeux du Numérique Responsable (NR/SIT – Sustainable IT) dès les premières étapes de réalisation, de refonte ou d’évolution d’un service numérique, jusqu’à la gestion de fin de vie.

Le Numérique Responsable se décline sur 3 dimensions : PLANET, PEOPLE, PROSPERITY. Chacune de ces dimensions doit être adressée dans toutes les étapes d’un projet, et être prise en compte durant l’ensemble du cycle de vie d’un service numérique.

Le référentiel GR491/HB491 disponible en français et anglais identifie les recommandations à suivre pour que la conception, le développement, les phases de maintenance d’un service numérique soient conformes aux enjeux du Numérique Responsable.

Afin de compléter la démarche Numérique Responsable vers de nouveaux sujets, le référentiel Intelligence Artificielle Ethique et Responsable apporte des éléments spécifiques aux sujet d’IA. L’objet de ce document est de proposer une méthodologie pour mettre en oeuvre le référentiel IA Ethique et Responsable dans les organisations de tous types et toutes tailles.

L’IA utilisant des ressources IT classiques, tous les enjeux Numérique Responsable transmis par le GR491/HB491 restent applicables, ils ne sont donc pas répétés dans le Référentiel IA Ethique et Responsable.

Cette méthodologie peut être soit pilotée en interne ou à l’aide de ressources externes apportant leurs expertises sur ce domaine.

L’INR/ISIT reste le garant de la validité et de la cohérence à la fois du référentiel et de la méthodologie proposée.

L’INR/ISIT pourra à la demande fournir ou trouver les ressources appropriées pour accompagner les organisations dans leurs démarches de conformité IA Ethique et Responsable telles qu’elles sont exposées dans le référentiel IA Ethique et Responsable.

## Cadre méthodologique

L’objectif de la méthodologie est de permettre à une organisation de déployer les processus permettant de prendre en compte les recommandations exposées dans le référentiel IA Ethique et Responsable en conformité avec son niveau de maturité, ses objectifs stratégiques, sur l’ensemble des étapes de réalisation et de suivi d’un service numérique.

Dans ce processus, le référentiel est le socle de la connaissance qui ne doit pas être considéré comme un acquis permanent mais en perpétuelle évolution, en effet les technologies, les pratiques évoluent et la méthodologie permet de suivre cette évolution permanente.

L’efficacité des processus reposent sur des acteurs identifiés et accrédités au sein des organisations pour créer, déployer et maintenir ces processus au plus haut niveau d’exigence visé par l’organisation.

La démarche IA Ethique et Responsable de l’organisation doit être cohérente par rapport à son niveau de culture et de compréhension des enjeux du NR/SIT mais aussi par rapport à la stratégie globale de l’organisation pour que les aspects stratégiques et IA Ethique et Responsable, convergent avec un maximum d’efficacité.

Les éléments précédents donnent le cadre du document de méthodologie qui proposera une grille de lecture du référentiel pour faciliter son appréhension, identifiera les acteurs qui auront la charge de la mise en œuvre du NR/SIT dans l’organisation et enfin permettre la sélection des éléments ainsi que les processus qui permettront à l’organisation de remplir ses objectifs stratégiques pour ses services numériques responsables.

## Le référentiel IA Ethique et Responsable

Le site web : <https://ref-ia.isit-europe.org/> expose le contenu du référentiel IA Ethique et Responsable dans les 2 langues (FR/EN).

L’utilisation du référentiel est en accès libre sous licence ouverte Creative Common : CC BY-SA 4.0 (<https://creativecommons.org/licenses/by-sa/4.0>).

**A noter :** La version Anglaise est une traduction, pas une “localisation”.

Cela signifie que les éléments spécifiquement liés au territoire FRANCE (par exemple une loi) ont été traduit avec des mots anglais mais pas remplacé par des éléments équivalent au niveau EUROPE (par exemple un règlement européen).

La structure du référentiel IA Ethique et Responsable suit les différentes étapes d’un projet de production et d’exploitation d’un service numérique.

5 étapes projet

- Stratégie
- Cadrage projet
- Expérience utilisateur
- Interface utilisateur
- Socle technologique

Un service d’IA, reste un service numérique et les 8 étapes projet décrites dans le GR491/HB491 restent applicables et complètent ce référentiel.

Chaque étape projet s’adresse directement aux professionnels qui pilotent cette étape avec un vocabulaire adapté à leurs pratiques métiers qui peut être moins compréhensible pour des profils plus néophytes.

Le ton de chaque recommandation est volontairement assez directif pour orienter les choix de manière non ambiguë.

Le référentiel adresse tous les types de services d’IA en proposant dans les recommandations des démarches plutôt que des recettes prêtes à l’emploi qui ne seraient pas rattachées à des contextes opérationnels des organisations.

## Les étapes projet dans le référentiel

Les 6 étapes projets :

- Stratégie projet
  - Phase amont du projet
- Cadrage projet
  - Cadrage et spécifications fonctionnelles en relation avec les métiers
- Expérience utilisateur
  - La définition orientée utilisateur du service, et les modes d’interactions avec les utilisateurs
- Interface utilisateur
  - Les développements et solutions techniques mises en œuvre sur les périphériques utilisateurs
- Socle technologique
  - Les développements et solutions techniques utilisées pour les couches métiers et la définition des structures de données

Les organisations ne suivent pas toujours ce modèle de segmentation et certaines étapes peuvent être agrégées ou absentes du mode de gestion projet choisi par la structure.

Dans ce cas, les intervenants pourront toujours se référer aux éléments du référentiel pour coller à leurs véritables besoins en consolidant les points utiles pour chacune de leurs opérations.

## Grille de lecture

La structure du référentiel IA Ethique et Responsable est une arborescence qui contient :

- Des FAMILLES : 5 familles
  - Des RECOMMANDATIONS : maximum 10 recommandations par famille. (13 recommandations au total)
    - Des CRITERES : plusieurs critères pour une même recommandation. 31 Critères exposés. C’est de là que vient le nom RIA31 : Référentiel IA et ses 31 critères

## Les Recommandations

Les RECOMMANDATIONS sont l’expression d’un objectif qui doit être adressé à cette étape projet, la formulation est présentée sous forme d’une phrase avec un verbe d’action.

Pour chaque étape projet / FAMILLE, le nombre maximum de RECOMMANDATIONS est limité à 10, pour certaines étapes projet, l’ensemble des thématiques peut être couvert avec un nombre de RECOMMANDATIONS plus réduit.

L’ordre d’apparition des RECOMMANDATIONS ne révèle pas un ordre de priorité ni d’importance.

## Les Critères

L’adhésion à la RECOMMANDATION est assortie de CRITERES qui font l’objet d’une évaluation exprimée au travers d’une question.

Pour une RECOMMANDATION donnée, l’ordre d’apparition des CRITERES n’introduit aucune notion de priorité.

### Les catégories de CRITERES

Les CRITERES sont présents pour questionner une RECOMMANDATION sous plusieurs “facettes”.

Certaines de ces questions appelle une réponse formelle et une mise en œuvre concrète.

### Liaisons avec les Objectifs de Développement Durable de l’ONU – ODD/SDG (UN Sustainable Development Goals)

Les sujets couverts par la RECOMMANDATION ou LE CRITERE peuvent être rattachés à un ou plusieurs des 17 ODD/SDG.

Pour chaque RECOMMANDATION/CRITERE si l’un des ODD / SDG est adressé, bien sûr très partiellement, l’ODD/SDG concerné est exposé.

Pour certaines organisations qui ont relié leur stratégie RSE/CSR aux ODD / SDG de l’ONU / UN, cette mise en relation des enjeux NR / SIT et des ODD / SDG pris en compte par la RSE/CSR peut être utile.

### Impact PLANET / PEOPLE / PROSPERITY

Afin de positionner les bénéfices de cet élément par rapport aux 3 dimensions du Numérique Responsable : Planet, People, Prosperity, l’évaluation de l’impact est présentée par « x » dans la colonne correspondante.

### Difficulté

Chaque critère est accompagné d’une évaluation de la difficulté de mise en œuvre : simple, moyen, Difficile.

### Récurrence

Cette information répond à la question “A quel moment prendre en compte cet élément ?”

- Certain CRITERES peuvent n’être adressé qu’une seule fois, le terme “Unitaire/Once” est utilisé.
- Certain CRITERES doivent être systématiquement pris en compte à chaque mise à jour de fonctionnalité du service : “Mise à jour/Update” identifie ces cas.
- Lorsque le contexte extérieur peut modifier les éléments pris en compte par le CRITERE, il est nécessaire de vérifier périodiquement ce CRITERE, le terme “Périodique/Periodic” est utilisé. La fréquence n’est pas précisée mais laissée au libre arbitre et au bon sens.

### Tests

Des tests sont ensuite proposés pour préciser les axes d’investigation à couvrir pour évaluer la conformité au critère.

### Argumentaire

Pour affirmer la nécessité de ces informations dans le référentiel, une information de précision est indiquée. Cet élément peut aider à comprendre pourquoi ce point est présent dans le référentiel et son importance dans la démarche.

### Use Case / Limites

Afin de vérifier le niveau de conformité avec ce CRITERE les éléments qui peuvent être utilisé sont présentés dans ce bloc ou les limites identifiées.

### Les métiers et acteurs

Le CRITERE est plutôt destiné à un public ciblé pour qu’il soit pris en compte.

Cette classification permet de ventiler les CRITERES vers les acteurs les plus à même de le traiter.

Les acteurs sont l’un ou plusieurs des profils suivants :

- Développeurs
- Designers
- Gestion de projet
- Product Owner / métier
- Encadrement / manager
- RSE / NR
- Ressources Humaines
- DSI
- Toute l’équipe projet
- Architectes d’entreprise
- Datascientists
- DataEngineer
- CISO
- Légal
- Ethique

### Évaluation

Chacun des CRITERE propose un calcul de “score de conformité”.

Ce “score de conformité” peut être suivi à chacune des étapes du projet par les différents acteurs qui prennent en charge le CRITERE ou servir à posteriori pour un audit d’un service existant.

Le principe est d’obtenir pour chaque CRITERE une évaluation sur 100.

Ce score sur 100 est soit un pourcentage, soit une valeur absolue.

Exemple de pourcentage : Les parties prenantes internes et externes sont-elles sensibilisées, voire formées/certifiées au NR ?

(Nombre de personnes de l’équipe sensibilisé au NR / Nombre de personnes total dans l’équipe projet) \* 100

Exemple de valeur absolue :

Oui / NON

Note 100 OUI

Note 0 NON

### Relations avec AI-ACT et Avis N°7 CNPEN

Lorsqu’un critère est présent dans l’AI-ACT ou l’Avis N°7 du CNPEN (voir annexes), le lien est signifié.

## Principe de “Work In Progress” permanent

Le référentiel IA Ethique et Responsable a un positionnement identique au GR491. Bien que le référentiel avant sa mise à disposition de la communauté NR ait été mis en œuvre par des “early adopter" il est indéniable que celui-ci devra évoluer dans le temps, ne serait-ce que pour suivre les avancées technologiques, réglementaires et l’augmentation de maturité des acteurs.

Le référentiel sera donc dans un mode permanent d’évolution grâce aux contributions des différents intervenants impliqués dans la communauté.

La plateforme permettant ce suivi d’évolution indispensable sera mise à disposition, au même endroit que le référentiel.

Dans l’intervalle toutes les propositions pour améliorer le référentiel IA Ethique et Responsable dans les 2 langues sont les bienvenues et peuvent être transmises par email : gtia (@) institutnr (.) org

**A noter :** Pour les contributions il est important de conserver à l’esprit que l’ensemble des éléments doivent être “équilibrés”. Proposer de nouveaux éléments d’analyse pour un critère par exemple n’est vraiment efficace que si cet aspect peut être généralisable pour tous les critères.

L’INR sera le modérateur des propositions d’évolutions dans un mode de modération à priori afin de garantir que les principes fondateurs restent présents.

## ANNEXES

### Références externes

Le site web : <https://gr491.isit-europe.org> expose le contenu du GR491/HB491 dans les 2 langues (FR/EN).

### ODD - ONU

<https://www.un.org/sustainabledevelopment/fr>

1. Pauvreté
2. Faim et alimentation
3. Santé
4. Éducation
5. Égalité des sexes
6. Eau et assainissement
7. Énergie
8. Croissance économique
9. Infrastructures
10. Réduction des inégalités au sein et entre pays
11. Villes
12. Consommation et production durables
13. Changements climatiques
14. Océans
15. Forêts, désertification et biodiversité
16. Paix et justice
17. Partenariats mondiaux

### AI-ACT

<https://artificialintelligenceact.eu/fr/ai-act-explorer/>

#### Résumé en quatre points

**La loi sur l'IA classe l'IA en fonction des risques qu'elle présente :**

- Les risques inacceptables sont interdits (par exemple, les systèmes de notation sociale et l'IA manipulatrice).
- La majeure partie du texte porte sur les systèmes d'IA à haut risque, qui sont réglementés.
- Une section plus petite traite des systèmes d'IA à risque limité, soumis à des obligations de transparence plus légères : les développeurs et les déployeurs doivent s'assurer que les utilisateurs finaux sont conscients qu'ils interagissent avec l'IA (chatbots et deepfakes).
- Le risque minimal n'est pas réglementé (y compris la majorité des applications d'IA actuellement disponibles sur le marché unique de l'UE, telles que les jeux vidéo et les filtres anti-spam activés par l'IA - au moins en 2021 ; cette situation est en train de changer avec l'IA générative).

La majorité des obligations incombent aux fournisseurs (développeurs) de systèmes d'IA à haut risque.

- Ceux qui ont l'intention de mettre sur le marché ou de mettre en service des systèmes d'IA à haut risque dans l'UE, qu'ils soient basés dans l'UE ou dans un pays tiers.
- Ainsi que les fournisseurs de pays tiers où les résultats du système d'IA à haut risque sont utilisés dans l'UE.

Les utilisateurs sont des personnes physiques ou morales qui déploient un système d'IA à titre professionnel, et non des utilisateurs finaux concernés.

- Les utilisateurs (déployeurs) de systèmes d'IA à haut risque ont certaines obligations, mais moins que les fournisseurs (développeurs).
- Cela s'applique aux utilisateurs situés dans l'UE et aux utilisateurs de pays tiers lorsque les résultats du système d'IA sont utilisés dans l'UE.

IA à usage général (GPAI) :

- Tous les fournisseurs de modèles GPAI doivent fournir une documentation technique, des instructions d'utilisation, se conformer à la directive sur les droits d'auteur et publier un résumé du contenu utilisé pour la formation.
- Les fournisseurs de modèles GPAI sous licence libre et gratuite doivent uniquement respecter les droits d'auteur et publier le résumé des données de formation, à moins qu'ils ne présentent un risque systémique.
- Tous les fournisseurs de modèles GPAI qui présentent un risque systémique - qu'ils soient ouverts ou fermés - doivent également procéder à des évaluations de modèles, à des tests contradictoires, suivre et signaler les incidents graves et assurer la protection de la cybersécurité.

### CNPEN (comité national pilote pour l’éthique du numérique)

<https://www.ccne-ethique.fr/fr/publications/avis-7-du-cnpen-systemes-dintelligence-artificielle-generative-enjeux-dethique>

Avis 7 du CNPEN Systèmes d’intelligence artificielle générative : enjeux d’éthique

Plus un jour sans un sujet sur l’intelligence artificielle (IA) dans les médias. Pour les entreprises, les scientifiques, les éducateurs, les élèves, les producteurs de contenu, les gouvernants… pour tous, l’heure est aux grandes interrogations, aux enthousiasmes, aux fantasmes, aux inquiétudes.

Dans la continuité de son Avis (n°3) sur les enjeux éthiques des agents conversationnels (« chatbots ») fin 2021, le comité national pilote pour l’éthique du numérique (CNPEN) publie un nouvel avis « Systèmes d’intelligence artificielle générative : enjeux d’éthique », en réponse à une saisine du ministre Jean-Noël Barrot, chargé de la Transition numérique et des Télécommunications.
