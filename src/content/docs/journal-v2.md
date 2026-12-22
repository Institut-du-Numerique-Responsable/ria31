---
title: Journal des corrections de la V2
description: "Corrections apportées aux brouillons de la V2 du RIA31 : date, critère, texte avant et texte après."
editUrl: false
tableOfContents: false
---

Cette page liste les corrections des brouillons de la V2 depuis leur reprise du classeur du groupe de travail. Ce sont des propositions : le groupe de travail doit encore les valider. La V1 ne change pas.

## Numéros des critères

Un numéro publié dans la V1 garde son sens dans la V2. Un nouveau critère reçoit un numéro libre. Quand une fiche de la V2 vient de la V1, elle indique le critère d'origine.

Le 22 décembre 2026, quatre brouillons ont échangé leur numéro pour respecter cette règle :

| Critère | Numéro avant | Numéro après | Raison |
|---|---|---|---|
| Moyens pour réduire les impacts | CAD-3.01.3 | [CAD-3.01.2](/v2/cad-3-01-2/) | C'est le CAD-3.01-2 de la V1 |
| Limites et risques de chaque étape | CAD-3.01.2 | [CAD-3.01.3](/v2/cad-3-01-3/) | Absent de la V1 |
| Suivi de l'éthique et de la déontologie | STR-1.05.3 | [STR-1.05.2](/v2/str-1-05-2/) | C'est le STR-1.05-2 de la V1 |
| Référents pluridisciplinaires | STR-1.05.2 | [STR-1.05.3](/v2/str-1-05-3/) | Partie du STR-1.05-1 de la V1 |

Trois critères de la V1 changent de numéro dans la V2, sans que l'ancien numéro serve à autre chose :

| V1 | V2 |
|---|---|
| [STR-1.03-1 bis](/v1/str-1-03-1-bis/) | [STR-1.03.4](/v2/str-1-03-4/) |
| [CAD-4.02](/v1/cad-4-02/) | [CAD-4.02.2](/v2/cad-4-02-2/) |
| [STR-2.01](/v1/str-2-01/) | [STR-2.01.1](/v2/str-2-01-1/) et [STR-2.01.2](/v2/str-2-01-2/) |

## CAD-6.01 : des biais, sans l'hébergement

Le 22 décembre 2026. La question portait sur l'hébergement. Le pourquoi, le test, l'indicateur et les limites portaient sur les biais. [CAD-6.01](/v2/cad-6-01/) traite maintenant des biais dans les données.

- **Question avant** : Les recommandations des référentiels traitant des hébergements (par exemple la famille HEBERGEMENT du RGESN) sont-elles appliquées aux stockages et manipulations de données du système d'IA ?
- **Question après** : Les jeux de données du système d'IA sont-ils contrôlés pour détecter les biais ?
- **Données retirées** : thèmes Green IT et Conformité réglementaire, ODD 7, 9 et 13, AFNOR SPEC BP5 et BP10.
- **Questions par thème retirées** : Green IT et Conformité réglementaire. [CAD-6.05](/v2/cad-6-05/) en reprend le fond. Textes d'origine :
  - Les recommandations de la famille HÉBERGEMENT du RGESN ou d'un référentiel équivalent sont-elles appliquées aux infrastructures de stockage et de manipulation des données du système d'IA afin de limiter leur impact environnemental, notamment via des indicateurs tels que le PUE ?
  - Les configurations d'hébergement et de stockage des données du système d'IA sont-elles conformes aux exigences réglementaires applicables, notamment le RGPD sur la localisation des données et les exigences de souveraineté numérique telles que SecNumCloud ?

## CAD-6.05 : nouveau critère sur l'hébergement

Le 22 décembre 2026. [CAD-6.05](/v2/cad-6-05/) reprend la question d'hébergement de l'ancien CAD-6.01. La V2 passe de 77 à 78 critères. CAD-6.02 demande de documenter les impacts de l'hébergement, CAD-6.05 demande d'appliquer les recommandations.

- **Repris de l'ancien CAD-6.01** : question raccourcie, questions par thème, ODD et AFNOR SPEC.
- **Repris de CAD-6.02** : pourquoi adapté, PUE, WUE et CUE, limites, impact Planète.
- **Nouveau** : le test et l'indicateur « Part des recommandations d'hébergement appliquées ».
- **Simplifié ensuite** : un exemple ajouté, la question Green IT retirée car elle répétait la question principale, et la question Conformité réglementaire raccourcie.
- **À compléter** : difficulté, fréquence de vérification et acteurs.

## BCK-5.02 : nouveau critère sur le droit à l'oubli des agents IA

Le 22 décembre 2026. [BCK-5.02](/v2/bck-5-02/) vérifie qu'un agent IA oublie vraiment une personne qui demande l'effacement de ses données. La V2 passe de 78 à 79 critères.

- **Sources** : RGPD, [fiche de la CNIL sur les droits des personnes](https://www.cnil.fr/fr/ia-respecter-lexercice-des-droits-des-personnes), [note de la CNIL et du CIANum sur l'IA agentique](https://www.cnil.fr/sites/default/files/2026-07/ia-cianum-cnil.pdf) (juillet 2026).
- **À valider** : tout le texte est nouveau.
- **À compléter** : difficulté, fréquence de vérification, acteurs et ODD.

## STR-3.03 à STR-3.07 : IA maîtrisée, d'après l'ANSSI

Le 22 décembre 2026. La V2 demandait de définir des critères de sécurité, sans dire lesquels. Cinq critères reformulent des recommandations de l'ANSSI. Nous avons gardé celles qui touchent au numérique responsable : protection des données des personnes, contrôle humain, transparence et continuité du service. La V2 passe de 79 à 84 critères.

| Fiche | Question | IA générative | RAG | IA agentique |
|---|---|---|---|---|
| [STR-3.03](/v2/str-3-03/) | L'IA montre-t-elle à chacun seulement les données qu'il a le droit de voir ? | R8, R10, R18 et R35 | R8 et R30 | principes 2 et 5 |
| [STR-3.04](/v2/str-3-04/) | Une personne valide-t-elle les actions importantes avant que l'IA les exécute ? | R9 et R27 | R3 et R3+ | principe 3 |
| [STR-3.05](/v2/str-3-05/) | Peut-on retrouver ce que l'IA a reçu, décidé et fait ? | R29 | R19 | principe 7 |
| [STR-3.06](/v2/str-3-06/) | Peut-on arrêter l'IA en urgence et continuer à travailler sans elle ? | R15 | - | principe 6 |
| [STR-3.07](/v2/str-3-07/) | Interdit-on de saisir des données sensibles dans les IA grand public ? | R34 | - | - |

- **Sources** : ANSSI, [IA générative](https://messervices.cyber.gouv.fr/documents-guides/Recommandations_de_s%C3%A9curit%C3%A9_pour_un_syst%C3%A8me_d_IA_g%C3%A9n%C3%A9rative.pdf) (29 avril 2024), [RAG](https://messervices.cyber.gouv.fr/documents-guides/Guide_Securisation_des_systemes_d_IA_generative_augmentee_par_recuperation.pdf) (13 octobre 2026), [IA agentique](https://messervices.cyber.gouv.fr/documents-guides/anssi_essentiels_ia-agentique_v1.0.pdf) (octobre 2026). Les deux guides sont sous Licence Ouverte 2.0.
- **À valider** : tout le texte est nouveau. L'ANSSI n'a pas relu ces critères.
- **À compléter** : difficulté, fréquence de vérification, impacts et ODD.

## Doublons retirés dans onze groupes

Le 22 décembre 2026. Dans le classeur, plusieurs fiches partageaient le même pourquoi, le même test ou le même cas d'usage. Chacune a maintenant les siens, avec un exemple. La V2 passe de 84 à 82 critères.

Nous avons inventé les exemples à partir de situations de travail courantes. Nous avons aussi réécrit ceux de STR-3.03 à STR-3.07, BCK-5.02 et CAD-6.05. Vous avez vécu un cas semblable ? [Proposez-le](/contribuer/), sans nom ni détail qui identifie quelqu'un.

**Deux fiches fusionnées**, car elles posaient la même question qu'une autre. Leur numéro ne resservira pas.

| Fiche retirée | Question | Fusionnée dans |
|---|---|---|
| STR-1.02.3 | Se lance-t-on dans un projet en étant conscient de sa durabilité ? | [STR-1.02.1](/v2/str-1-02-1/) |
| STR-1.02.4 | Est-ce que les développements sont transférables dans d'autres projets ? | [STR-1.02.2](/v2/str-1-02-2/) |

**Questions réécrites en langage simple.** La fiche garde le texte d'origine.

| Fiche | Avant | Après |
|---|---|---|
| [STR-1.02.2](/v2/str-1-02-2/) | Le projet est-il défini afin de maximiser la transférabilité et la durabilité de la solution ? | La solution peut-elle resservir dans d'autres projets ? |
| [STR-1.03.3](/v2/str-1-03-3/) | Une alternative au "tout algorithme" est-elle évaluée avec un scoring des résultats atteignables ? | A-t-on comparé plusieurs IA pour choisir la moins énergivore qui répond au besoin ? |
| [STR-1.02.1](/v2/str-1-02-1/) | La durabilité (vs obsolescence) de la solution est-elle évaluée ? | La solution est-elle faite pour durer ? |
| [STR-1.03.1](/v2/str-1-03-1/) | Le besoin est-il validé, utile et aligné avec l'un des ODD ? | A-t-on vraiment besoin de ce projet, et sert-il l'un des ODD ? |
| [STR-1.03.2](/v2/str-1-03-2/) | Une technique moins énergivore et plus déterministe que l'IA peut-elle répondre au besoin ? | Peut-on répondre au besoin sans IA, avec un outil plus simple ? |
| [STR-1.05.1](/v2/str-1-05-1/) | Un comité éthique & environnemental est-il mis en place ? | Un comité veille-t-il sur l'éthique et l'environnement ? |
| [STR-1.05.2](/v2/str-1-05-2/) | L'éthique, la déontologie, la tracabilité des sources et la finalité de l'IA sont-elles suivies ? | Vérifie-t-on que l'IA respecte toujours son but et ses règles, et d'où viennent ses sources ? |
| [STR-1.05.3](/v2/str-1-05-3/) | Les référents pluridisciplinaires sont-ils identifiés et intégrés dans une gouvernance RSE ? | Des référents de plusieurs métiers suivent-ils l'IA, en lien avec la démarche RSE ? |
| [STR-2.01.1](/v2/str-2-01-1/) | Une gouvernance des données est-elle mise en place ? | Sait-on qui est responsable des données et quelles règles s'appliquent ? |
| [STR-2.01.2](/v2/str-2-01-2/) | Les risques de sécurité, de confidentialité et d'éthique liés aux données sont-ils identifiés sur tout le cycle de vie ? | Connaît-on les risques liés aux données, de leur collecte à leur suppression ? |
| [STR-4.01](/v2/str-4-01/) | Une gouvernance de l'IA multipartite est-elle consultée pour tout système d'IA, dès l'expérimentation ? | Demande-t-on l'avis de la gouvernance IA avant chaque essai ? |
| [STR-4.02](/v2/str-4-02/) | Un processus de contrôle de la création et de l'usage d'IA évite-t-il le « Shadow AI » ? | Repère-t-on les IA utilisées sans autorisation (« Shadow AI ») ? |
| [STR-4.03](/v2/str-4-03/) | La gouvernance de l'IA encadre-t-elle les usages : sécurité, cohérence technique, réglementation, bonnes pratiques ? | La gouvernance IA contrôle-t-elle les outils déjà en service ? |
| [STR-5.01](/v2/str-5-01/) | La charte définit-elle le cadre et les restrictions éventuelles d'usages de systèmes d'IA ? | La charte dit-elle ce qu'on peut faire avec l'IA et ce qui est interdit ? |
| [STR-5.02](/v2/str-5-02/) | Les objectifs à atteindre par la mise en oeuvre d'un système d'IA sont-ils formalisés et partagés ? | Les objectifs du projet d'IA sont-ils écrits et connus de tous ? |
| [STR-5.03](/v2/str-5-03/) | Les risques et responsabilités liés à l'utilisation d'un système d'IA sont-ils clairement exprimés et diffusés ? | Les utilisateurs connaissent-ils les risques de l'IA et la personne à prévenir ? |
| [CAD-2.01.1](/v2/cad-2-01-1/) | Une matrice d'éligibilité aux 7 éléments essentiels d'une IA de confiance est-elle mise en place ? | Vérifie-t-on chaque projet avec une grille des 7 éléments essentiels d'une IA de confiance ? |
| [CAD-2.01.2](/v2/cad-2-01-2/) | La transparence, l'éthique, équitable, securité, explicabilité, robustesse, gouvernance de données et données privées sont-elles prises en compte ? | Le système est-il vraiment transparent, équitable, sûr, explicable et respectueux des données personnelles ? |
| [CAD-3.01.1](/v2/cad-3-01-1/) | Toutes les étapes du cycle de vie du projet, de la collecte des données à la fin de vie, sont-elles définies ? | A-t-on prévu toutes les étapes du projet, de la collecte des données à l'arrêt du service ? |
| [CAD-3.01.2](/v2/cad-3-01-2/) | Quels sont les moyens pour minimiser l'impact environnemental et sociétal de chaque processus unitaire ? | Agit-on à chaque étape pour réduire les impacts sur l'environnement et la société ? |
| [CAD-3.01.3](/v2/cad-3-01-3/) | Les limites environnementales et les risques éthiques/réglementaires de chaque étape.sont-ils définis ? | A-t-on fixé des limites à ne pas dépasser à chaque étape ? |
| [CAD-4.02.1](/v2/cad-4-02-1/) | Le catalogue des outils est-il constitué et mis à disposition ? | Existe-t-il une liste des outils que les équipes peuvent utiliser ? |
| [CAD-4.02.2](/v2/cad-4-02-2/) | Suit-on les outils pour bénéficier des dernières avancées méthodologiques et techniques ? | Vérifie-t-on régulièrement si de meilleurs outils existent ? |
| [CAD-6.05](/v2/cad-6-05/) | Applique-t-on les recommandations d'un référentiel d'hébergement, comme le RGESN, aux données du système d'IA ? | Suit-on des règles d'hébergement, comme celles du RGESN, pour les données de l'IA ? |
| [CAD-7.01](/v2/cad-7-01/) | La phase de POC prévoit-elle une revue critique du modèle choisi avant la décision de lancement en production ? | Réexamine-t-on le modèle après l'essai, avant de le lancer ? |
| [CAD-7.02](/v2/cad-7-02/) | L'usage réel du service montre-t-il qu'une technologie plus sobre que l'IA pourrait assurer une partie du traitement ? | Peut-on retirer l'IA de certaines tâches et les faire plus simplement ? |
| [CAD-8.02](/v2/cad-8-02/) | Les revues d'usage et les mises à jour réexaminent-elles la pertinence du modèle au regard de ses bénéfices et de ses impacts ? | À chaque mise à jour, vérifie-t-on que le modèle vaut toujours ce qu'il consomme ? |
| [BCK-3.01.1](/v2/bck-3-01-1/) | Partage-t-on en open source les modèles d'apprentissage, les données non sensibles et un jeu d'essai ? | Partage-t-on en open source le modèle, les données non sensibles et un jeu d'essai ? |
| [BCK-3.01.2](/v2/bck-3-01-2/) | L'empreinte énergétique et les valeurs éthiques/CGU... sont-elles documentées ? | La documentation indique-t-elle ce que le modèle consomme et ses règles d'usage ? |

**Fiches réécrites** : [STR-1.02.1](/v2/str-1-02-1/), [STR-1.02.2](/v2/str-1-02-2/), [STR-1.03.1](/v2/str-1-03-1/), [STR-1.03.2](/v2/str-1-03-2/), [STR-1.03.3](/v2/str-1-03-3/), [STR-1.05.1](/v2/str-1-05-1/), [STR-1.05.2](/v2/str-1-05-2/), [STR-1.05.3](/v2/str-1-05-3/), [STR-2.01.1](/v2/str-2-01-1/), [STR-2.01.2](/v2/str-2-01-2/), [STR-4.01](/v2/str-4-01/), [STR-4.02](/v2/str-4-02/), [STR-4.03](/v2/str-4-03/), [STR-5.01](/v2/str-5-01/), [STR-5.02](/v2/str-5-02/), [STR-5.03](/v2/str-5-03/), [CAD-2.01.1](/v2/cad-2-01-1/), [CAD-2.01.2](/v2/cad-2-01-2/), [CAD-3.01.1](/v2/cad-3-01-1/), [CAD-3.01.2](/v2/cad-3-01-2/), [CAD-3.01.3](/v2/cad-3-01-3/), [CAD-4.02.1](/v2/cad-4-02-1/), [CAD-4.02.2](/v2/cad-4-02-2/), [CAD-7.01](/v2/cad-7-01/), [CAD-7.02](/v2/cad-7-02/), [CAD-8.02](/v2/cad-8-02/), [BCK-3.01.1](/v2/bck-3-01-1/), [BCK-3.01.2](/v2/bck-3-01-2/).

La question Green IT « Le projet sera t il facilement transferrable ? » est retirée de [STR-1.02.2](/v2/str-1-02-2/) : elle répétait la question principale.

<details>
<summary>Textes d'origine des onze groupes</summary>

### STR-1.02.1 à STR-1.02.4

- **Pourquoi**, STR-1.02.1, STR-1.02.2, STR-1.02.3, STR-1.02.4 : A t'on maximiser la durabilité de la solution afin d'éviter des coûts supplémentaires (financier et environnementaux) à l'avenir et la transferabilité de la solution IA afin qu'il puisse être réutilisée pour d'autres cas d'applications ou sur d'autres projets
- **Comment tester**, STR-1.02.1, STR-1.02.2, STR-1.02.3, STR-1.02.4 : Chaque étape présente t-il un caractére durable et transférable ? Sinon ai je réutiliser des éléments existants durables et réutilisables dès leur conception?

### STR-1.03.1 à STR-1.03.3

- **Pourquoi**, STR-1.03.1 : N'y a t'il pas d'autres alternatives qui répondent au besoin client ( statistiques? ) moins énergivores ?
- **Comment tester**, STR-1.03.1, STR-1.03.2, STR-1.03.3 : Grille besoin versus options
- **Pourquoi**, STR-1.03.2 : Explication : peut-on traiter le sujet avec une méthode alternative à l'IA ?
- **Pourquoi**, STR-1.03.3 : Explication : Peut-on traiter le sujet avec des IA moins energivore ? N'y a t'il pas d'autres alternatives qui répondent au besoin client ( statistiques? ) moins énergivores ?

### STR-1.05.1 à STR-1.05.3

- **Pourquoi**, STR-1.05.1, STR-1.05.2, STR-1.05.3 : Disposer d'interlocuteurs facilement identifiables et mettre en place une équipe facilement identifiable , inclusive et multidisciplinaire. Ils auront le rôle de gérer les comportements émergents et de la maintenance de l'IA. Rôle équivalent à celui de chatbot master qui modére un bot 'classique'.
- **Comment tester**, STR-1.05.1, STR-1.05.2, STR-1.05.3 : Liste à minima non négociable : juriste / RSE ou numérique responsable

### STR-2.01.1 à STR-2.01.2

- **Pourquoi**, STR-2.01.1, STR-2.01.2 : La gouvernance des données sur l'ensemble du cycle de vie est-elle établie comme pré-requis ?
- **Comment tester**, STR-2.01.1, STR-2.01.2 : Existence d'une référence documentaire ?

### STR-4.01 à STR-4.03

- **Pourquoi**, STR-4.01, STR-4.02, STR-4.03 : Les utilisateurs et les métiers ont de plus en plus d'outils IA disponibles pour construire des éléments répondant à un besoin spécifique. Ces pratiques non encadrées par une gouvernance IA peuvent générer des failles de sécurité, des brèches dans le suivi réglementaire, une dette technique hors de controle, et enfin des duplications de fonctionnalités nécessitant des sur-investissements financiers et des impacts énergétiques / environnementaux exponentiels
- **Comment tester**, STR-4.01, STR-4.02, STR-4.03 : Une charte de bonnes pratiques de l'IA est diffusée, avec un processus d'approbation par la gouvernance IA des déploiements par et pour les métiers
- **Cas d'usage**, STR-4.01, STR-4.02, STR-4.03 : Encadrer le "VIBE CODING" Génération applicative par les métiers

### STR-5.01 à STR-5.03

- **Pourquoi**, STR-5.01, STR-5.02, STR-5.03 : Dans les différents cas d'usages identifiés il paraît important de faire apparaître une nuance sur la finalité et le mode de fourniture du système d’IA. Par exemple est-ce l'on implémente une IA généraliste qui va traiter des besoins utilisateurs « On - demand » (par exemple mettre à disposition un chat : CHATGPT, GEMINI, ... dans l'organisation) auquel cas les usages sont imprévisibles, difficiles à encadrer et pourraient se multiplier rapidement. Ou implémente-t-on un système d’IA destiné à répondre à un besoin métier ciblé (par exemple mise en oeuvre d'une IA de contrôle et prévisions de stocks) dans ce cas les usages sont sous contrôle. A ce titre L'INR met à disposition en accès libre une charte sur l"IA
- **Comment tester**, STR-5.01, STR-5.02, STR-5.03 : Les usages sont définis
- **Cas d'usage**, STR-5.01, STR-5.02, STR-5.03 : Déploiement de l'IA dans une organisation pour répondre à une demande de "try & learn"

### CAD-2.01.1 à CAD-2.01.2

- **Pourquoi**, CAD-2.01.1, CAD-2.01.2 : Applique-t-on le règlement européen sur l'IA (IA Act), en vigueur depuis août 2024 et applicable par étapes, aux systèmes d'IA à haut risque (biométrie, ...) ? La matrice d'éligibilité n'existe pas encore, mais des frameworks commencent à émerger, sont-ils suivis ?
- **Comment tester**, CAD-2.01.1, CAD-2.01.2 : La matrice est-elle appliquée à toutes les IA avec des modulations en fonction du risque ? Un indice de confiance est-il prévu et exposé ?
- **Cas d'usage**, CAD-2.01.1, CAD-2.01.2 : Identification du risque juridique pour évaluer le risque projet

### CAD-3.01.1 à CAD-3.01.3

- **Pourquoi**, CAD-3.01.1, CAD-3.01.2, CAD-3.01.3 : La frugalité de l'IA et les risques éthiques sont-ils pris en compte, au même titre que tous les traitements informatiques ?
- **Comment tester**, CAD-3.01.1, CAD-3.01.2, CAD-3.01.3 : La documentation est-elle disponible ? La grille d'instruction (bonnes pratiques) est-elle mise à disposition des projets ?

### CAD-4.02.1 à CAD-4.02.2

- **Pourquoi**, CAD-4.02.1, CAD-4.02.2 : Le catalogue des composants, procédures, outils présentant les enjeux NR est-il disponible et mis à jour ? Tracer les arguments retenus leur des choix.
- **Comment tester**, CAD-4.02.1, CAD-4.02.2 : Existe-t-il une référence documentaire, quelle est sa fréquence de revue ?
- **Cas d'usage**, CAD-4.02.1, CAD-4.02.2 : Proche des démarches d'architecture / urbanisation

### CAD-7.01 à CAD-8.02

- **Pourquoi**, CAD-7.01, CAD-7.02, CAD-8.02 : Le RGESN note qu'il faut revoir régulièrement la plus value de la phase d'entraînement en la rattachant au besoin
- **Comment tester**, CAD-7.01, CAD-7.02, CAD-8.02 : documenter le lien avec les fonctionnalités du service et les raisons expliquant la nécessité de l’inclusion d’une phase d’entraînement (critère 9.1)
- **Cas d'usage**, CAD-7.01, CAD-7.02 : Eviter les phases de réentrainement

### BCK-3.01.1 à BCK-3.01.2

- **Pourquoi**, BCK-3.01.1, BCK-3.01.2 : Prise de conscience par les concepteurs des risques & avantages de l'ouverture. Associer au partage open-source du modèle des informations permettant son utilisation à un moindre coût environnemental (mesure de la consommation du modèle dans d'autres cas d'utilisation, bonnes pratiques de son utilisation, etc.)
- **Comment tester**, BCK-3.01.1, BCK-3.01.2 : Est qu'une documentation numérique responsable est associée au modèle en open source ?

</details>

## Tests, indicateurs et définitions

Le 22 décembre 2026.

| Fiche | Élément | Avant | Après |
|---|---|---|---|
| [CAD-5.01](/v2/cad-5-01/) | Test | Rapport de détection de biais sur jeux de données et sorties de modèles. | Rapport de détection de biais sur les sorties du modèle. |
| [CAD-6.01](/v2/cad-6-01/) | Test | Rapport de détection de biais sur jeux de données et sorties de modèles. | Rapport de détection de biais sur les jeux de données. |
| [CAD-6.01](/v2/cad-6-01/) | Indicateur | % de projets IA ayant un audit biais / total projets IA | % de projets IA dont les jeux de données ont eu un audit de biais / total projets IA |
| [CAD-5.01](/v2/cad-5-01/) | Pourquoi | Le RGESN insiste sur la détection des biais dès les premières étapes du projet. | Phrase retirée : le RGESN 2024 ne parle pas des biais. À compléter. |
| [CAD-6.01](/v2/cad-6-01/) | Pourquoi | Le RGESN insiste sur la détection des biais dès les premières étapes du projet. | Phrase retirée : le RGESN 2024 ne parle pas des biais. À compléter. |
| [STR-6.07](/v2/str-6-07/) | Test | MAJ GPEC. MAJ Tableau de gestion des risques. MAJ doc unique | Chaque profil dispose-t-il d'une formation adaptée à son usage de l'IA ? Le suivi des formations est-il documenté pour chaque collaborateur concerné ? |
| [STR-6.07](/v2/str-6-07/) | Indicateur | gestion des risques : scoring criticité | Part des collaborateurs concernés qui ont suivi la formation prévue pour leur profil (en %) |
| [STR-6.08](/v2/str-6-08/) | Test | MAJ GPEC. MAJ Tableau de gestion des risques. MAJ doc unique | Le tableau de gestion des risques est-il mis à jour après chaque évolution réglementaire relevée par la veille ? Chaque mise à jour indique-t-elle sa date, le texte concerné et la décision prise ? |
| [UX-1.03.1](/v2/ux-1-03-1/) | Test | Ce code de bonnes conduites existe t il ? | L'utilisateur apprend-il, au plus tard au début de l'échange, qu'il interagit avec un système d'IA ? |
| [UX-1.03.2](/v2/ux-1-03-2/) | Test | Ce code de bonnes conduites existe t il ? | L'utilisateur trouve-t-il sans aide comment refuser le profilage, et le service applique-t-il ce refus ? |
| [UX-1.03.3](/v2/ux-1-03-3/) | Test | Ce code de bonnes conduites existe t il ? | L'utilisateur reçoit-il cette information avant toute analyse de ses émotions ? |
| [UX-1.03.4](/v2/ux-1-03-4/) | Test | Ce code de bonnes conduites existe t il ? | Les résultats produits par l'IA portent-ils une mention visible de leur origine artificielle ? |
| [BCK-2.03](/v2/bck-2-03/) | Indicateur | Indice de complexité | Part de chaque langue dans le corpus d'apprentissage (en %) |
| [CAD-2.01.1](/v2/cad-2-01-1/) | Pourquoi | Anticipe-t-on la réglementation européenne à venir pour les sytèmes d'IA à hauts risques (biométries, ...) ? | Applique-t-on le règlement européen sur l'IA (IA Act), en vigueur depuis août 2024 et applicable par étapes, aux systèmes d'IA à haut risque (biométrie, ...) ? |
| [CAD-2.01.2](/v2/cad-2-01-2/) | Pourquoi | Anticipe-t-on la réglementation européenne à venir pour les sytèmes d'IA à hauts risques (biométries, ...) ? | Applique-t-on le règlement européen sur l'IA (IA Act), en vigueur depuis août 2024 et applicable par étapes, aux systèmes d'IA à haut risque (biométrie, ...) ? |
| [Glossaire](/glossaire/) | NFR | No Functonial Requirement (exigences non fonctionnelles ) spécifient les normes et les qualités qu'un système doit respecter pour fonctionner efficacement | Non-Functional Requirement : une exigence non fonctionnelle spécifie les normes et les qualités qu'un système doit respecter pour fonctionner efficacement. |
| [Glossaire](/glossaire/) | PUE | Power Usage Effectiveness qui permet la perfomance d'un data center entre comparant l'electrique entrante et la consommation réelle des serveurs | Power Usage Effectiveness : rapport entre l'électricité totale consommée par un data center et celle consommée par ses seuls équipements informatiques. Plus il est proche de 1, plus le data center est efficace. |
| [Glossaire](/glossaire/) | Green Claim | Adresse de la page de la Commission, sans définition | Allégation environnementale : affirmation d'une entreprise sur l'effet d'un produit, d'un service ou de son activité sur l'environnement. La Commission européenne a présenté une [proposition de directive](https://environment.ec.europa.eu/topics/circular-economy-topics/green-claims_en) à ce sujet en mars 2023. |

## Questions raccourcies

Le 22 décembre 2026. Les questions font 150 caractères au plus. La fiche garde le texte d'origine sous « Formulation complète ».

| Fiche | Question après |
|---|---|
| [BCK-1.01](/v2/bck-1-01/) | Fournit-on aux développeurs des outils et méthodes pour évaluer la sécurité et la robustesse des applications d'IA face aux menaces ? |
| [BCK-1.02](/v2/bck-1-02/) | Privilégie-t-on les langages et frameworks qui limitent les impacts environnementaux ? |
| [BCK-2.01](/v2/bck-2-01/) | Allège-t-on les modèles autant que possible et utilise-t-on, si possible, des algorithmes pré-entraînés aux impacts vérifiés ? |
| [BCK-2.03](/v2/bck-2-03/) | Le corpus d'apprentissage respecte-t-il un équilibre entre les langues, pour un modèle multilingue et pluriculturel ? |
| [BCK-3.01.1](/v2/bck-3-01-1/) | Partage-t-on en open source les modèles d'apprentissage, les données non sensibles et un jeu d'essai ? |
| [BCK-4.01](/v2/bck-4-01/) | Toutes les sources utilisées pour construire l'IA sont-elles tracées, et les composants tiers vérifiés ? |
| [BCK-5.01](/v2/bck-5-01/) | Les données utiles sont-elles cartographiées et réduites au nécessaire sur l'ensemble du cycle de vie ? |
| [CAD-2.01.1](/v2/cad-2-01-1/) | Une matrice d'éligibilité aux 7 éléments essentiels d'une IA de confiance est-elle mise en place ? |
| [CAD-2.02](/v2/cad-2-02/) | A-t-on une documentation technique de conformité, à jour, pour les composants internes et ceux des fournisseurs ? |
| [CAD-3.01.1](/v2/cad-3-01-1/) | Toutes les étapes du cycle de vie du projet, de la collecte des données à la fin de vie, sont-elles définies ? |
| [CAD-4.01](/v2/cad-4-01/) | Des normes, la réglementation et des grilles de bonnes pratiques servent-elles de référence ? |
| [CAD-4.02.2](/v2/cad-4-02-2/) | Suit-on les outils pour bénéficier des dernières avancées méthodologiques et techniques ? |
| [CAD-4.04](/v2/cad-4-04/) | Pilote-t-on la performance environnementale et éthique du système d'IA tout au long de son cycle de vie ? |
| [CAD-6.02](/v2/cad-6-02/) | Les impacts environnementaux de l'hébergement et du stockage des données sont-ils documentés et suivis dans le temps ? |
| [CAD-6.03](/v2/cad-6-03/) | Les données obsolètes ou inutiles sont-elles tracées et supprimées ? |
| [CAD-6.04](/v2/cad-6-04/) | Utilisez-vous un jeu de données ciblé et adapté au besoin métier ? |
| [CAD-7.01](/v2/cad-7-01/) | La phase de POC prévoit-elle une revue critique du modèle choisi avant la décision de lancement en production ? |
| [CAD-7.02](/v2/cad-7-02/) | L'usage réel du service montre-t-il qu'une technologie plus sobre que l'IA pourrait assurer une partie du traitement ? |
| [CAD-8.01](/v2/cad-8-01/) | Le modèle évalué dans le POC est-il bien celui qui sera déployé en production ? |
| [CAD-8.02](/v2/cad-8-02/) | Les revues d'usage et les mises à jour réexaminent-elles la pertinence du modèle au regard de ses bénéfices et de ses impacts ? |
| [CAD-9.01](/v2/cad-9-01/) | Un référentiel des impacts environnementaux du projet d'IA est-il créé et maintenu ? |
| [CAD-9.02](/v2/cad-9-02/) | Les modèles complexes sont-ils décomposés en modules plus petits et indépendants ? |
| [STR-1.01](/v2/str-1-01/) | Les Objectifs de développement durable (ODD) couverts sont-ils identifiés, et le service est-il en accord avec eux ? |
| [STR-1.03.1](/v2/str-1-03-1/) | Le besoin est-il validé, utile et aligné avec l'un des ODD ? |
| [STR-1.03.2](/v2/str-1-03-2/) | Une technique moins énergivore et plus déterministe que l'IA peut-elle répondre au besoin ? |
| [STR-1.04](/v2/str-1-04/) | Une équipe pluridisciplinaire, multiculturelle et inclusive est-elle constituée ? |
| [STR-1.05.3](/v2/str-1-05-3/) | Les référents pluridisciplinaires sont-ils identifiés et intégrés dans une gouvernance RSE ? |
| [STR-2.01.2](/v2/str-2-01-2/) | Les risques de sécurité, de confidentialité et d'éthique liés aux données sont-ils identifiés sur tout le cycle de vie ? |
| [STR-4.01](/v2/str-4-01/) | Une gouvernance de l'IA multipartite est-elle consultée pour tout système d'IA, dès l'expérimentation ? |
| [STR-4.02](/v2/str-4-02/) | Un processus de contrôle de la création et de l'usage d'IA évite-t-il le « Shadow AI » ? |
| [STR-4.03](/v2/str-4-03/) | La gouvernance de l'IA encadre-t-elle les usages : sécurité, cohérence technique, réglementation, bonnes pratiques ? |
| [STR-6.02](/v2/str-6-02/) | Les impacts sociotechniques internes de l'IA sont-ils pris en compte avec l'ensemble des parties prenantes ? |
| [STR-6.05](/v2/str-6-05/) | Les utilisateurs disposent-ils d'un système d'alerte anonyme et sécurisé en cas d'atteinte aux droits fondamentaux ? |
| [UX-1.03.2](/v2/ux-1-03-2/) | Chacun peut-il choisir librement de ne pas être soumis au profilage ou à des pratiques qui modifient son comportement ? |

## Signaler une erreur

Une correction vous semble fausse ? Suivez le [guide de contribution](/contribuer/). La liste des [points encore ouverts](https://github.com/Institut-du-Numerique-Responsable/ria31/blob/main/docs/points-ouverts-v2.md) est sur GitHub.
