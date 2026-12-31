---
title: Journal des corrections de la V2
description: "Corrections apportées à la V2 du RIA31 : date, critère, texte avant et texte après."
editUrl: false
tableOfContents: false
---

Cette page liste les corrections de la V2 depuis leur reprise du classeur du groupe de travail. Le groupe de travail doit encore les valider. La V1 ne change pas.

## Statut des fiches

Le 22 décembre 2026, les 82 fiches passent de « Brouillon » à « Publié ». « Publié » signifie que la fiche est en ligne et peut encore changer. Le statut « Validé » reste réservé aux fiches que le groupe de travail a validées.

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

## STR-6.02 à STR-6.04 : compléments sur les effets de l'IA sur le travail

Le 29 décembre 2026. Une psychologue du travail a proposé des compléments pour trois fiches. Ils entrent dans les rubriques existantes : acteurs, comment tester, indicateurs et limites.

| Fiche | Ajouts |
|---|---|
| [STR-6.02](/v2/str-6-02/) | Acteurs, trois tests, deux indicateurs, une limite |
| [STR-6.03](/v2/str-6-03/) | Acteurs, quatre tests, trois indicateurs, deux limites |
| [STR-6.04](/v2/str-6-04/) | Acteurs, trois tests, deux indicateurs, une limite |

- **Correction** : la formulation complète de STR-6.03 finissait par deux points d'interrogation.
- **Sources** : code du travail, articles [R. 4121-2](https://code.travail.gouv.fr/code-du-travail/r4121-2) et [L. 2312-8](https://code.travail.gouv.fr/code-du-travail/l2312-8) ; INRS, [brochure ED 6403](https://www.inrs.fr/media.html?refINRS=ED+6403) ; LaborIA, [guide du déploiement de l'IA au travail](https://www.laboria.ai/wp-content/uploads/2025/03/LaborIA-Explorer-Guide-du-deploiement-de-l%CA%BCIA-au-travail_Mars-2025.pdf) (mars 2025), page 17.
- **À valider** : tout le texte ajouté est nouveau.
- **À compléter** : difficulté, fréquence de vérification, impacts et ODD. La liste des acteurs n'a pas de valeur pour les représentants du personnel ni pour le service de prévention et de santé au travail.

## Famille Stratégie en langage simple

Le 22 décembre 2026. Nous avons réécrit quinze fiches : question, pourquoi, exemple et, sauf pour STR-6.07 et STR-6.08, test. Nous avons aussi simplifié les questions par thème, les indicateurs et les limites de 31 fiches. Les exemples sont inventés.

| Fiche | Avant | Après |
|---|---|---|
| [STR-1.01](/v2/str-1-01/) | Les Objectifs de développement durable (ODD) couverts sont-ils identifiés, et le service est-il en accord avec eux ? | Sait-on à quels ODD le service contribue, et vérifie-t-on qu'il n'en contredit aucun ? |
| [STR-1.03.4](/v2/str-1-03-4/) | Lorsque le besoin d'IA est avéré, est-ce qu'une alternative à l'IA Generative est envisagée ? | A-t-on étudié une autre solution avant de choisir l'IA générative ? |
| [STR-1.04](/v2/str-1-04/) | Une équipe pluridisciplinaire, multiculturelle et inclusive est-elle constituée ? | L'équipe du projet réunit-elle des métiers et des profils variés ? |
| [STR-1.06](/v2/str-1-06/) | A t'on mis en place une red team (testeurs d'intrusion) pour étudier les comportements émergents et les effets inconnus des modèles ? | Des testeurs ont-ils cherché à faire déraper le modèle avant sa mise en service (« red team ») ? |
| [STR-1.07](/v2/str-1-07/) | Une partie prenante externe impartiale est-elle mise à contribution pour évaluer la conformité à ce référentiel ? | Une personne extérieure et impartiale vérifie-t-elle que le projet respecte ce référentiel ? |
| [STR-3.01](/v2/str-3-01/) | Les critères d'évaluation de la sensibilité sont-ils définis ? | A-t-on écrit ce qui rend une donnée ou un usage sensible ? |
| [STR-3.02](/v2/str-3-02/) | Les critères d'évaluation de la sécurité sont-ils définis ? | A-t-on écrit les critères qui permettent de juger la sécurité du système d'IA ? |
| [STR-6.01](/v2/str-6-01/) | La jurisprudence sur le droit du travail et l'IA évolue rapidement, suivez-vous avec une veille réglementaire dédié, ces évolutions ? | Suit-on les décisions de justice et les règles sur le travail et l'IA ? |
| [STR-6.02](/v2/str-6-02/) | Les impacts sociotechniques internes de l'IA sont-ils pris en compte avec l'ensemble des parties prenantes ? | Étudie-t-on avec toutes les personnes concernées ce que l'IA change dans le travail ? |
| [STR-6.03](/v2/str-6-03/) | Les RPS (Risques Psycho-Socio) liés à la mise en place du SIA ont été évalués au préalable du déploiement? ? | A-t-on évalué les risques psychosociaux avant de mettre l'IA en service ? |
| [STR-6.04](/v2/str-6-04/) | Le déplacement / reclassement des activités prises en charge par le SIA est-il anticipé vers des activités plus valorisante pour les travailleurs ? | A-t-on prévu un travail intéressant pour les personnes dont l'IA reprend les tâches ? |
| [STR-6.05](/v2/str-6-05/) | Les utilisateurs disposent-ils d'un système d'alerte anonyme et sécurisé en cas d'atteinte aux droits fondamentaux ? | Peut-on signaler, de façon anonyme et sûre, une IA qui porte atteinte aux droits fondamentaux ? |
| [STR-6.06](/v2/str-6-06/) | Avez vous communiqué et mis à jour le GPEC suite à l'impact de la mise en place de l'IA ? | A-t-on mis à jour la gestion des emplois et des compétences (GPEC) après l'arrivée de l'IA ? |
| [STR-6.07](/v2/str-6-07/) | Avez-vous des formations adaptées à chaque profil type " manager augmenté" ? | Chaque profil a-t-il une formation à l'IA adaptée à son travail ? |
| [STR-6.08](/v2/str-6-08/) | Vous assurez vous que la gestion des risques est assuré en conformité avec les résultats de la veille réglementaire de l'IA tout au long du projet? | Met-on à jour les risques du projet quand la réglementation sur l'IA change ? |

**Lignes retirées**, car copiées d'une autre fiche sans rapport avec la question : les limites de [STR-1.03.2](/v2/str-1-03-2/), [STR-1.03.3](/v2/str-1-03-3/), [STR-5.02](/v2/str-5-02/) et [STR-5.03](/v2/str-5-03/), et l'indicateur de [STR-5.03](/v2/str-5-03/).

<details>
<summary>Textes d'origine de la famille Stratégie</summary>

### STR-1.01

- **Pourquoi** : Nécessité de développer des services IA utiles et non futiles La légitimité de la mise en place d'un système d'IA doit pouvoir être remise en cause si la valeur métier est trop faible vs les risques
- **Comment tester** : Justifier l'ODD / SDG mis en oeuvre par l'IA. Est-ce que l'objet du service IA ne va pas à l'encontre des ODD ? Combien cette IA couvrent elle d'ODD sur les 17 ?
- **Questions par thème** : **Utilité :** Le besoin adressé par le projet est-il au moins aligné avec un ODD, sans contrevenir à aucun ? **Green IT :** L'impact environnemental du SIA a t il été évalué ( bilan carbone , Analyse de Cycle de Vie...) et Répond-t-il notamment à l'ODD n° 13
- **Indicateurs** : Liste du/des ODD mis en œuvre / les 17 ODDs
- **Limites** : Pas de pondérations entre ODD. Conserver l'équilibre entre les 3 P

### STR-1.02.1

- **Questions par thème** : **Sécurité :** Le niveau de prévention des risques n'accelère t-il pas la mise en obsolence trop rapide du service ? **Green IT :** Avez vous anticpé la manière dont vous alliez gérer la fin de vie de cette solution et des équipements IT/ Infrastructures nécessaires associés ? **Green IT :** Pourriez vous communiquer en toute transparence sur la durabilité de votre solution ( le cas échéant) ?
- **Indicateurs** : OUI/NON
- **Limites** : Ce critère est évolutif, évolution de la mesure de dette technique, obsolescence des équipements utilisés

### STR-1.02.2

- **Questions par thème** : **Sécurité :** Les garanties de pouvoir récupérer les données à tout moment sont établies, ainsi que la capacité à changer de fournisseur (réversibilité) **Sécurité :** Les risques de transférabilité des développements ont-ils été analysés ? **Explicabilité :** Les développements sont-ils documentés pour permettre l'explicabilité des applications dans lesquels ils seront transférés ?

### STR-1.03.1

- **Questions par thème** : **Utilité :** L'utilité du projet a t il été validé par une commission ou la Direction générale et un panel représentatif d'utilisateurs potentiels ?
- **Indicateurs** : OUI/NON
- **Limites** : certaines IA futiles répondent à un besoin client / marché

### STR-1.03.2

- **Questions par thème** : **Utilité :** Peut-on traiter le sujet avec une méthode alternative à l'IA ?
- **Indicateurs** : OUI/NON
- **Limites** : certaines IA futiles répondent à un besoin client / marché

### STR-1.03.3

- **Questions par thème** : **Utilité :** Est ce que le besoin peut être adressé par des choix techniques (modèles...) les plus frugaux possibles ? **Green IT :** Un benchmark a été réalisé pour identifier la solution la moins énérgivore / qui répond le plus aux exigences du RGESN ?
- **Indicateurs** : OUI/NON
- **Limites** : certaines IA futiles répondent à un besoin client / marché

### STR-1.03.4

- **Pourquoi** : N'y a t'il pas d'autres alternatives qui répondent au besoin client ( statistiques? ) moins énergivores ?
- **Comment tester** : Grille d'alternatives pour chaque besoin et argumentaire
- **Questions par thème** : **Utilité :** Une étude a t elle été réalisée pour valider que l'IA Générative est la seule solution pour répondre au besoin ? **Green IT :** Une étude a été réalisée identifier la solution IA non générative moins consomatrice et necessitant moins de ressources physiques ?
- **Indicateurs** : OUI/NON
- **Limites** : Les métiers peuvent avoir l'IA generative comme objectif sans connaître les autres alternatives disponibles

### STR-1.04

- **Pourquoi** : Une équipe inclusive et multidisciplinaire est-elle en place pour participer à atténuer les biais dans le développement du modèle, notamment les biais inconscients, les réglementations, les bonnes pratiques et prendre en compte des enjeux multiples ?
- **Comment tester** : Un noyau de profils incontournables est présent : Juriste, RSE/NR, Data scientist.
- **Questions par thème** : **Socio-éthique :** avez-vous mis en place un comité pluridisciplinaire (incluant par exemple des experts en éthique, en sociologie, en droit, ou en environnement) pour accompagner les réflexions sur les impacts socio-éthiques de l’IA ?
- **Indicateurs** : Nombre de profils affectés / Nombre de profils identifiés
- **Limites** : Difficulté d'identification des profils, portée des décisions de l'équipe (légitimité)

### STR-1.05.1

- **Questions par thème** : **Utilité :** Le comité éthique et environnemental qui suit le projet sur toute sa durée de vie est-il doté d'un pouvoir d'alerte ? **Conformité réglementaire :** Est-ce que toute communication mettant en valeur les impacts environnementaux positifs du projet est conforme à la directive européenne "Green Claim"?

### STR-1.05.2

- **Questions par thème** : **Utilité :** Est ce qu 'un suivi de la solution est mis en place afin de s'assurer que l'évolution des besoins dans le temps reste aligné avec les principes éthiques et déontologiques ? **Socio-éthique :** Les pratiques suivies garantissent-elles que l’IA respecte les principes de justice, d’équité, d’inclusion et de non-discrimination ?

### STR-1.05.3

- **Questions par thème** : **Conformité réglementaire :** Les référents sont-ils impliqués dans le suivi de la conformité aux régulations (RGPD, IA Act, normes sectorielles) et à la législation applicable ? **Socio-éthique :** La gouvernance RSE, avec ces référents, assure-t-elle la prise en compte des impacts sociaux et éthiques des projets IA (équité, inclusion, non-discrimination) ?

### STR-1.06

- **Pourquoi** : Les modèles IA peuvent produire des sorties potentiellement dangereuses prenant différentes formes, par exemple des discours de haine. Avant la diffusion d’un modèle dd'entrainement d'une IA, ses concepteurs doivent mener des études et des recherches sur ses comportements émergents, éventuellement en faisant appel à une équipe indépendante pour mener des tests arbitraires (« Red team »). Les résultats de ces tests doivent être rendus publics en même temps que la diffusion du modèle
- **Comment tester** : Constitution de la red team et mandat
- **Questions par thème** : **Sécurité :** Existe-t-il un dispositif de cybersécurité permettant de détecter les dérives potentielles du modèle ? **Socio-éthique :** Existe-il un dispositif de vigilence permettant d'informer les utilisateurs des potentielles dérives du modèle ?
- **Indicateurs** : Nombre de profils affectés / Nombre de profils identifiés
- **Limites** : Difficulté d'identification des profils, portée des décisions de l'équipe (légitimité)

### STR-1.07

- **Pourquoi** : Est-ce que les membres du projet sont les plus à même de jauger les conformités ?
- **Comment tester** : Quelle personne est en charge de l'évaluation
- **Questions par thème** : **Green IT :** Le projet bénéficie-t-il d’une expertise externe pour évaluer les risques environnementaux du projet ? **Socio-éthique :** Le projet bénéficie-t-il d’une expertise externe pour évaluer les enjeux socio-éthiques du projet ?
- **Indicateurs** : OUI/NON

### STR-2.01.1

- **Questions par thème** : **Conformité réglementaire :** Toutes les obligations demandées par le DATA ACT (UE) 2023/2854 sont elles entièrement mises en place ?
- **Indicateurs** : OUI/NON
- **Limites** : Difficulté d'appréhension du cycle de vie complet, espace de souveraineté

### STR-2.01.2

- **Questions par thème** : **Socio-éthique :** les utilisateurs sont-ils informés des risques de sécurité relatifs au traitement de données ?
- **Indicateurs** : OUI/NON
- **Limites** : Difficulté d'appréhension du cycle de vie complet, espace de souveraineté

### STR-3.01

- **Questions par thème** : **Utilité :** Les critères d'évaluation de la sensibilité définis sont-ils adaptés à la nature du service rendu par le système d'IA et opérationnellement utilisables par les équipes projet ? **Conformité réglementaire :** Les critères d'évaluation de la sensibilité définis sont-ils alignés avec les catégories réglementaires de données sensibles du RGPD et les niveaux de risque de l'IA Act, et cette qualification est-elle documentée ?

### STR-3.02

- **Questions par thème** : **Sécurité :** Les critères d'évaluation de la sécurité couvrent-ils explicitement la confidentialité, l'intégrité et la disponibilité des données, des modèles et des résultats produits par le système d'IA ?

### STR-4.01

- **Questions par thème** : **Utilité :** La gouvernance IA multi-parties est-elle systématiquement sollicitée dès les phases d'expérimentation de tout système d'IA, produisant des décisions documentées qui orientent effectivement les choix du projet ? **Explicabilité :** Les décisions et avis rendus par la gouvernance IA multi-parties sont-ils documentés, tracés et restitués de manière compréhensible aux équipes projet dès les phases d'expérimentation ? **Socio-éthique :** La gouvernance IA multi-parties inclut-elle des représentants des utilisateurs finaux et des parties prenantes extérieures aux équipes techniques, garantissant la diversité des perspectives et la légitimité sociale des décisions prises dès les phases d'expérimentation ?
- **Indicateurs** : Disponibilité de la charte et règles
- **Limites** : Basé sur une démarche volontaire des acteurs de souscrire à la proposition

### STR-4.02

- **Questions par thème** : **Sécurité :** Le processus de contrôle et de surveillance du Shadow AI permet-il de détecter les usages d'IA non encadrés présentant des risques pour la sécurité des données et des systèmes de l'organisation, et de déclencher des mesures correctives adaptées ? **Explicabilité :** Le processus de contrôle du Shadow AI produit-il une cartographie lisible et maintenue à jour de l'ensemble des systèmes d'IA utilisés dans l'organisation, permettant d'identifier clairement les usages non encadrés ?
- **Indicateurs** : Disponibilité de la charte et règles
- **Limites** : Basé sur une démarche volontaire des acteurs de souscrire à la proposition

### STR-4.03

- **Questions par thème** : **Conformité réglementaire :** La gouvernance IA garantit-elle la conformité des usages de l'IA aux réglementations en vigueur, notamment l'IA Act et le RGPD, en intégrant une veille réglementaire active permettant de mettre à jour le cadre d'encadrement en fonction des évolutions législatives ?
- **Indicateurs** : Disponibilité de la charte et règles
- **Limites** : Basé sur une démarche volontaire des acteurs de souscrire à la proposition

### STR-5.01

- **Questions par thème** : **Explicabilité :** La charte IA est-elle rédigée dans un langage clair et non ambigu, accessible à l'ensemble des collaborateurs concernés, avec une justification compréhensible des restrictions et du cadre d'usage définis ? **Apprentissage :** La charte IA définit-elle un cadre et des restrictions spécifiques aux phases d'apprentissage et d'expérimentation, notamment concernant les données utilisables pour l'entraînement des modèles et le périmètre des expérimentations autorisées ? **Socio-éthique :** La charte IA a-t-elle été élaborée en concertation avec les représentants des collaborateurs et parties prenantes concernées, et est-elle diffusée de manière à garantir l'adhésion collective aux restrictions et au cadre d'usage définis ?
- **Indicateurs** : Tracabilité des sollicitations, nombre d'inférence
- **Limites** : Limiter les cas d'IA à certains usages peut être perçu comme clivant si certains collaborateurs sont exclus de l'usage massif des systèmes d'IA

### STR-5.02

- **Questions par thème** : **Utilité :** Les objectifs à atteindre par le système d'IA sont-ils formalisés sous forme d'indicateurs mesurables, partagés et compris par l'ensemble des parties prenantes métier et techniques du projet ? **Green IT :** Les objectifs formalisés du système d'IA intègrent-ils des cibles environnementales explicites, définissant un niveau d'empreinte écologique acceptable et équilibrant performance attendue et sobriété des ressources consommées ? **Conformité réglementaire :** Les objectifs formalisés du système d'IA sont-ils documentés et conformes aux finalités déclarées au regard du RGPD et aux exigences de documentation de l'IA Act, garantissant que le système ne sera pas utilisé à des fins non prévues ou non conformes ?
- **Indicateurs** : Tracabilité des sollicitations, nombre d'inférence
- **Limites** : Limiter les cas d'IA à certains usages peut être perçu comme clivant si certains collaborateurs sont exclus de l'usage massif des systèmes d'IA

### STR-5.03

- **Questions par thème** : **Sécurité :** Les risques sécuritaires résiduels du système d'IA et la chaîne de responsabilité en cas d'incident sont-ils clairement définis, documentés et portés à la connaissance de l'ensemble des acteurs concernés par son utilisation ? **Conformité réglementaire :** La documentation des risques et responsabilités liés au système d'IA satisfait-elle aux obligations de transparence et d'information imposées par l'IA Act et le RGPD, avec une traçabilité attestant que cette information a bien été diffusée aux parties concernées ?
- **Indicateurs** : Tracabilité des sollicitations, nombre d'inférence
- **Limites** : Limiter les cas d'IA à certains usages peut être perçu comme clivant si certains collaborateurs sont exclus de l'usage massif des systèmes d'IA

### STR-6.01

- **Questions par thème** : **Utilité :** Une veille réglementaire dédiée aux évolutions de la jurisprudence sur le droit du travail et l'IA est-elle en place et produit-elle des recommandations opérationnelles régulièrement intégrées dans les pratiques du projet ? **Socio-éthique :** Les évolutions jurisprudentielles identifiées par la veille réglementaire sont-elles partagées avec les représentants du personnel et les parties prenantes sociales, afin de garantir la protection effective des droits des travailleurs impactés par le système d'IA ?

### STR-6.02

- **Questions par thème** : **Utilité :** Les impacts socio-techniques de la mise en place du système d'IA ont-ils été analysés avec l'ensemble des parties prenantes concernées, produisant des actions concrètes visant à garantir l'adhésion collective et la réussite de la transformation organisationnelle ? **Socio-éthique :** Un dialogue social structuré a-t-il été instauré avec l'ensemble des parties prenantes, y compris les instances représentatives du personnel, pour identifier et traiter équitablement les impacts socio-techniques de la mise en place du système d'IA sur l'ensemble des catégories de travailleurs concernées ?

### STR-6.03

- **Questions par thème** : **Utilité :** Une évaluation des risques psycho-sociaux liés à la mise en place du système d'IA a-t-elle été réalisée préalablement au déploiement, produisant des mesures préventives concrètes et ciblées pour les situations et populations à risque identifiées ? **Conformité réglementaire :** L'évaluation des RPS liés au système d'IA a-t-elle été intégrée au Document Unique d'Évaluation des Risques Professionnels (DUERP), réalisée en conformité avec les obligations du Code du travail et documentée de manière traçable avant le déploiement ? **Socio-éthique :** Les travailleurs concernés et leurs représentants ont-ils été associés à l'évaluation des RPS liés au système d'IA, dans une démarche participative garantissant que l'ensemble des impacts sur la qualité de vie au travail sont identifiés et traités de manière équitable ?

### STR-6.04

- **Questions par thème** : **Socio-éthique :** Le plan de reclassement vers des activités plus valorisantes a-t-il été co-construit avec les travailleurs concernés et leurs représentants, en garantissant l'équité des transitions et la préservation de la dignité et de l'épanouissement professionnel de chaque personne impactée par le système d'IA ?

### STR-6.05

- **Questions par thème** : **Socio-éthique :** Le système de remontée d'alerte est-il conçu et promu de manière à être accessible à l'ensemble des profils d'utilisateurs, y compris les plus vulnérables, en instaurant une culture organisationnelle qui valorise l'alerte éthique comme acte de responsabilité collective ?

### STR-6.06

- **Pourquoi** : choix de l'organisation avec négociations syndicales d'utiliser l'IA ou pas Réallocation du temps gagné par l"utilisation des agents Risques sociaux de gouvernance Risques de conformité réglementaire
- **Comment tester** : MAJ GPEC MAJ Tableau de gestion des risques MAJ doc unique
- **Questions par thème** : **Socio-éthique :** La mise à jour et la communication de la GPEC ont-elles été conduites dans le cadre d'un dialogue social ouvert avec l'ensemble des parties prenantes, garantissant l'équité des transitions professionnelles induites par le système d'IA pour tous les profils de travailleurs concernés ?
- **Indicateurs** : gestion des risques : scoring criticité
- **Limites** : Dépend de la taille et Culture organisation

### STR-6.07

- **Pourquoi** : choix de l'organisation avec négociations syndicales d'utiliser l'IA ou pas Réallocation du temps gagné par l"utilisation des agents Risques sociaux de gouvernance Risques de conformité réglementaire
- **Questions par thème** : **Conformité réglementaire :** Les formations adaptées à chaque profil type satisfont-elles aux obligations de formation imposées par l'IA Act pour les utilisateurs de systèmes d'IA, et leur réalisation est-elle documentée et traçable pour chaque collaborateur concerné ? **Socio-éthique :** Les formations adaptées à chaque profil type sont-elles accessibles de manière équitable à l'ensemble des collaborateurs concernés, y compris les profils les moins à l'aise avec les outils numériques, afin de prévenir toute forme de fracture numérique interne liée au déploiement du système d'IA ?
- **Limites** : Dépend de la taille et Culture organisation

### STR-6.08

- **Pourquoi** : choix de l'organisation avec négociations syndicales d'utiliser l'IA ou pas Réallocation du temps gagné par l"utilisation des agents Risques sociaux de gouvernance Risques de conformité réglementaire
- **Questions par thème** : **Sécurité :** La gestion des risques sécuritaires du système d'IA est-elle ajustée en temps utile à chaque évolution réglementaire significative identifiée par la veille, avec une mise à jour documentée des mesures de sécurité et des seuils de risque acceptables ? **Green IT :** La veille réglementaire intègre-t-elle le suivi des évolutions des normes et exigences environnementales applicables au système d'IA, et la gestion des risques est-elle mise à jour en conséquence pour garantir la conformité écologique continue du projet ? **Conformité réglementaire :** La gestion des risques du projet IA fait-elle l'objet d'audits de conformité périodiques intégrant les dernières évolutions réglementaires identifiées par la veille, produisant une documentation traçable attestant de la conformité continue du projet aux exigences de l'IA Act et du RGPD ?
- **Indicateurs** : gestion des risques : scoring criticité
- **Limites** : Dépend de la taille et Culture organisation

</details>

## Famille Cadrage de projet en langage simple

Le 22 décembre 2026. Nous avons réécrit 14 fiches : question, pourquoi, exemple et test. Nous avons aussi simplifié les questions par thème, les indicateurs et les limites de la famille. Les exemples sont inventés.

| Fiche | Avant | Après |
|---|---|---|
| [CAD-1.01](/v2/cad-1-01/) | La sensibilisation et/ou formation des parties prenantes (y compris l'utilisateur) aux thématiques éthiques et environnementales est-elle déployée ? | Forme-t-on toutes les personnes concernées, utilisateurs compris, à l'éthique et à l'environnement ? |
| [CAD-2.02](/v2/cad-2-02/) | A-t-on une documentation technique de conformité, à jour, pour les composants internes et ceux des fournisseurs ? | A-t-on une documentation technique à jour, pour nos composants et ceux des fournisseurs ? |
| [CAD-2.03](/v2/cad-2-03/) | Les contrôles mis en oeuvre pour les modèles sont ils adaptés, pertinents et proportionnés aux risques pour éviter les excès de contrôle ? | Les limites imposées au modèle sont-elles à la mesure des risques ? |
| [CAD-4.01](/v2/cad-4-01/) | Des normes, la réglementation et des grilles de bonnes pratiques servent-elles de référence ? | Vérifie-t-on le projet avec les normes, la loi et les bonnes pratiques ? |
| [CAD-4.03](/v2/cad-4-03/) | Les exigences non fonctionnelles d'exploitabilité technique du service ont-elles été évaluées par rapport à l'objet du service ? | Les exigences techniques (disponibilité, temps de réponse, secours) correspondent-elles au besoin ? |
| [CAD-4.04](/v2/cad-4-04/) | Pilote-t-on la performance environnementale et éthique du système d'IA tout au long de son cycle de vie ? | Suit-on des chiffres sur l'environnement et l'éthique pendant toute la vie du système ? |
| [CAD-5.01](/v2/cad-5-01/) | Le modèle est-il susceptible de discriminer involontairement certains groupes ? | Vérifie-t-on que les réponses du modèle ne désavantagent pas certains groupes ? |
| [CAD-6.01](/v2/cad-6-01/) | Les jeux de données du système d'IA sont-ils contrôlés pour détecter les biais ? | Contrôle-t-on les jeux de données pour y repérer les biais ? |
| [CAD-6.02](/v2/cad-6-02/) | Les impacts environnementaux de l'hébergement et du stockage des données sont-ils documentés et suivis dans le temps ? | Suit-on dans le temps l'impact environnemental du stockage et de l'hébergement des données ? |
| [CAD-6.03](/v2/cad-6-03/) | Les données obsolètes ou inutiles sont-elles tracées et supprimées ? | Repère-t-on les données inutiles ou trop anciennes pour les supprimer ? |
| [CAD-6.04](/v2/cad-6-04/) | Utilisez-vous un jeu de données ciblé et adapté au besoin métier ? | Utilise-t-on seulement les données utiles au besoin du métier ? |
| [CAD-8.01](/v2/cad-8-01/) | Le modèle évalué dans le POC est-il bien celui qui sera déployé en production ? | Le modèle mis en production est-il bien celui qu'on a testé ? |
| [CAD-9.01](/v2/cad-9-01/) | Un référentiel des impacts environnementaux du projet d'IA est-il créé et maintenu ? | Un document unique rassemble-t-il les impacts environnementaux du projet ? |
| [CAD-9.02](/v2/cad-9-02/) | Les modèles complexes sont-ils décomposés en modules plus petits et indépendants ? | Découpe-t-on les modèles complexes en parties plus petites et indépendantes ? |

**Rubriques retirées**, car copiées d'une autre fiche, sans rapport avec la question ou remplacées par l'exemple : [CAD-2.02](/v2/cad-2-02/) (indicateurs), [CAD-2.02](/v2/cad-2-02/) (limites), [CAD-2.02](/v2/cad-2-02/) (cas d'usage), [CAD-6.02](/v2/cad-6-02/) (cas d'usage), [CAD-6.03](/v2/cad-6-03/) (indicateurs), [CAD-6.03](/v2/cad-6-03/) (limites), [CAD-6.03](/v2/cad-6-03/) (cas d'usage).

<details>
<summary>Textes d'origine de la famille Cadrage de projet</summary>

### CAD-1.01

- **Pourquoi** : Un plan de montée en compétence sur les sujets éthique et environnement est-il prévu et adapté pour chaque profil ?
- **Comment tester** : Nombre de personnes formées aux thématiques éthiques et environnementales de l'IA et respect des objectifs d'acquisition de compétences ?
- **Questions par thème** : **Green IT :** La sensibilisation ou la formation inclut-elle les impacts environnementaux des projets IA et des usages associés ? **Socio-éthique :** Ces actions contribuent-elles à renforcer l’éthique, l’équité, l’inclusion et la responsabilité sociale dans l’usage de l’IA ?
- **Indicateurs** : Nombre de parties prenantes formées / nombre total des PP
- **Limites** : Curseur de positionnement entre les besoins pour le projet et les connaissances réellement acquises
- **Cas d'usage** : Des formations certifiantes sur le NR sont-elles déployées ? Exemple MOOC INR et certifications

### CAD-2.01.1

- **Questions par thème** : **Green IT :** La matrice prend-elle en compte les impacts environnementaux des systèmes IA pour orienter leur éligibilité et conformité ? **Conformité réglementaire :** La matrice est-elle alignée avec les exigences réglementaires de l’IA Act (2026) et permet-elle de vérifier facilement la conformité des systèmes IA ?
- **Indicateurs** : Nombre de critères évalués et couverts / 7
- **Limites** : Risques de conflits, arbitrage avec d'autres thèmes déjà en place comme la sécurité

### CAD-2.01.2

- **Questions par thème** : **Sécurité :** Ces pratiques permettent-elles de protéger les systèmes IA contre les risques, les usages malveillants et les violations de données ? **Explicabilité :** Les décisions et processus de l’IA peuvent-ils être expliqués de manière compréhensible aux utilisateurs et parties prenantes grâce à ces mesures ? **Apprentissage :** Ces aspects sont-ils pris en compte dès les phases de conception et d’apprentissage des modèles pour garantir l’éthique, l’équité et la robustesse des systèmes ? **Socio-éthique :** Ces pratiques garantissent-elles le respect des valeurs sociales et éthiques fondamentales (inclusion, non-discrimination, équité, responsabilité) ?
- **Indicateurs** : Nombre de critères évalués et couverts / 7
- **Limites** : Risques de conflits, arbitrage avec d'autres thèmes déjà en place comme la sécurité

### CAD-2.02

- **Pourquoi** : Nécessité de transparence tout au long du cycle de vie
- **Comment tester** : La documentation techniques de conformité tout au long du cycle de vie est elle fourni et mis à jour par le fournisseur? Le degré d'exactitude et les critères de mesure de l'exactitude ont ils été communiqués aux utilisateurs? Un enregistrement automatique des événements (journaux) pendant le fonctionnement de ces systèmes est il en place ?
- **Questions par thème** : **Sécurité :** La documentation inclut-elle les mesures permettant d’identifier, de prévenir et de corriger les risques liés aux systèmes IA, qu’ils soient internes ou externes ? **Green IT :** La documentation prend-elle en compte les impacts environnementaux des données, des modèles et des composants utilisés dans le système IA ? **Explicabilité :** La documentation permet-elle de comprendre clairement les décisions, limites, capacités et processus des modèles IA aux parties prenantes internes et externes ? **Apprentissage :** La documentation couvre-t-elle les méthodes et validations utilisées lors de l’apprentissage des modèles pour assurer leur qualité, leur éthique et leur robustesse ?
- **Indicateurs** : Nombre de critères évalués et vérifiés / 7
- **Limites** : Risques de conflits, arbitrage avec d'autres thèmes déjà en place comme la sécurité
- **Cas d'usage** : Identification du risque technique pour évaluer le risque projet

### CAD-2.03

- **Pourquoi** : Les limitations des modèles mises en œuvre par les concepteurs doivent rester raisonnables et proportionnelles aux risques avérés dans le respect des finalités souhaitées et des fonctionnalités utiles des modèles. Les concepteurs doivent veiller à ne pas altérer le langage généré au-delà du nécessaire en particulier pour des raisons réglementaires ou idéologiques
- **Comment tester** : Y a t'il une évaluation des risques et des moyens de controle des risques mis en place ? Les controles mise en oeuvre pour les modèles sont ils raisonnables et proportionnés aux risques ?
- **Questions par thème** : **Sécurité :** Ces contrôles permettent-ils d’identifier et de prévenir les risques liés à la sécurité et aux usages des modèles IA de manière efficace ? **Explicabilité :** Les contrôles appliqués permettent-ils de clarifier les décisions, les limites et les résultats des modèles aux parties prenantes ? **Socio-éthique :** Les contrôles contribuent-ils à assurer que les modèles respectent les principes éthiques, l’équité et l’inclusion, tout en évitant des surcontrôles inutiles ?
- **Limites** : Risques de conflits, arbitrage avec d'autres thèmes déjà en place comme la sécurité

### CAD-3.01.1

- **Questions par thème** : **Sécurité :** Le cycle de vie inclut-il des mesures pour identifier et gérer les risques liés à la sécurité à chaque étape du projet ? **Green IT :** Les étapes du cycle de vie intègrent-elles l’évaluation et la réduction de l’impact environnemental des données, modèles et infrastructures ?
- **Limites** : Capacité à accompagner tous les projets, et la difficulté de mesure sur l'ensemble du cycle de vie des projets et la totalité des projets.

### CAD-3.01.2

- **Questions par thème** : **Green IT :** L’impact environnemental des processus unitaires est-il évalué et des actions concrètes sont-elles mises en œuvre pour le réduire ?
- **Limites** : Capacité à accompagner tous les projets, et la difficulté de mesure sur l'ensemble du cycle de vie des projets et la totalité des projets.

### CAD-3.01.3

- **Questions par thème** : **Green IT :** Les limites environnementales de chaque étape sont-elles clairement définies pour réduire l’impact écologique des données, modèles et infrastructures ? **Conformité réglementaire :** Les risques et limites prennent-ils en compte les exigences légales et réglementaires (RGPD, IA Act, normes sectorielles) à chaque étape du projet ? **Socio-éthique :** La définition des risques éthiques garantit-elle que les projets respectent les principes de justice, d’équité, d’inclusion et de responsabilité sociale ?
- **Limites** : Capacité à accompagner tous les projets, et la difficulté de mesure sur l'ensemble du cycle de vie des projets et la totalité des projets.

### CAD-4.01

- **Pourquoi** : L'IA déployée répond-t-elle à des référentiels normatifs ?
- **Comment tester** : Une checklist est-elle disponible pour couvrir l'ensemble des éléments normatifs pour une IA éthique et responsable ?
- **Questions par thème** : **Green IT :** L'environnement technique cible a t'il été conçu dans une démarche de réduction de son impact environnemental conformément à l'AFNOR Spec 2024 ? **Conformité réglementaire :** Le niveau de risque du SIA est-il qualifié au regard de l'AI Act ?
- **Indicateurs** : Nombre d'entrée de checklist validé / Nombre d'éléments de la checklist
- **Limites** : Pas de limite si la conformité est assurée by design. Sinon pas très applicable pour les prototypes et R&D avancés mais devraient être réintégrée dans la version déployée en production à destination des utilisateurs finaux.

### CAD-4.02.1

- **Questions par thème** : **Explicabilité :** Dispose t'on d'un document décrivant la fonctionnalité des outils du projet ? **Socio-éthique :** les outils cibles ont-ils été sélectionnés selon des critèrres NR/RSE notamment ?
- **Indicateurs** : OUI/NON

### CAD-4.02.2

- **Questions par thème** : **Green IT :** une veille NR permet-elle de challenger l' impact environnemental des outils en place ? **Explicabilité :** Dispose t'on des documents techniques à jour sur les outils du projet ?
- **Indicateurs** : OUI/NON

### CAD-4.03

- **Pourquoi** : Les exigences non fonctionnelles (connues sous l'acronyme NFR) sont des exigences qui ne concernent pas directement les fonctionnalités métier, Mais les caractéristiques globales du système. Elles peuvent impliquer des injonctions qui peuvent paraître contradictoires avec la sobriété d'où l'importance dès les adresser le plus en amont possible du projet dans une approche économie de la fonctionnalité. Disponibilité : garantir les niveaux de service requis. Fiabilité : robustesse et continuité des processus. Scalabilité : capacité à absorber des volumes actuels et futurs. Sécurité : mesures et contrôles pour réduire les risques Maintenabilité / Opérabilité : facilité de gestion et d'exploitation. Secours informatique : Notion de RTO et RPO (recovery time objective) et (Recovery point objective) Performance : temps de réponse, débit, volumétrie. Conformité : respect des normes (pris en compte dans un critère par ailleurs) \&lt;/SGU\>
- **Questions par thème** : **Green IT :** Les exigences non fonctionnelles du système d'IA ont-elles été évaluées pour limiter la consommation de ressources (calcul, mémoire, énergie) au strict nécessaire au regard de l'objet du service ? **Explicabilité :** Les exigences non fonctionnelles du système d'IA prévoient-elles des mécanismes d'observabilité et de traçabilité permettant d'expliquer son comportement technique aux équipes en charge de son exploitation ?

### CAD-4.04

- **Questions par thème** : **Green IT :** Des métriques environnementales quantifiées (consommation énergétique, empreinte carbone, ressources matérielles) sont-elles collectées et suivies sur l'ensemble du cycle de vie du système d'IA dans une logique d'amélioration continue ? **Socio-éthique :** Le dispositif de cadrage et de pilotage de la performance environnementale et éthique du système d'IA associe-t-il les parties prenantes internes et externes concernées, dans une logique de responsabilité collective et de transparence sociétale ?

### CAD-5.01

- **Comment tester** : Rapport de détection de biais sur les sorties du modèle.
- **Questions par thème** : **Explicabilité :** Le système d'IA est-il capable d'identifier et d'expliquer de manière transparente et compréhensible les sources de discrimination involontaire potentielle dans les résultats qu'il produit ? **Socio-éthique :** Des représentants des groupes susceptibles d'être involontairement discriminés par le modèle ont-ils été associés à sa conception et à son évaluation, afin d'anticiper et de réduire les impacts systémiques sur ces populations ?
- **Indicateurs** : % de projets IA ayant un audit biais / total projets IA
- **Limites** : Peut nécessiter des outils ou consultants externes pour certaines discriminations indirectes.

### CAD-6.01

- **Comment tester** : Rapport de détection de biais sur les jeux de données.
- **Indicateurs** : % de projets IA dont les jeux de données ont eu un audit de biais / total projets IA
- **Limites** : Peut nécessiter des outils ou consultants externes pour certaines discriminations indirectes.

### CAD-6.02

- **Pourquoi** : Le RGESN insiste sur le suivi des impacts liés à l'hébergement en mettant en avant des indicateurs clés (localisation géographique, PUE, WUE, CCDC,ISO) Compte tenu de la tendance à une forte consommation de ressources, appliquer au système d'IA les recommandations du RGESN concernant l'hébergement. En particulier, documenter les données environnementales des infrastructures employées dans le cadre du stockage de données."
- **Comment tester** : Présence d'une documentation reprenant les information environnementales clés
- **Questions par thème** : **Green IT :** Les impacts environnementaux des hébergements et stockages de données du système d'IA sont-ils documentés avec des métriques quantifiées et mis à jour de manière dynamique en fonction de l'évolution de la volumétrie des données au fil du temps ?
- **Indicateurs** : PUE, WUE, CUE , Localisation DC, certification
- **Limites** : Difficulté de la collecte des données auprès de tiers
- **Cas d'usage** : Définir avec transparence l'impact des infras dédiées au fonctionnement de l'IA

### CAD-6.03

- **Pourquoi** : Le RGESN insiste sur le suivi des impacts liés à l'hébergement en mettant en avant des indicateurs clés (localisation géographique, PUE, WUE, CCDC,ISO) Compte tenu de la tendance à une forte consommation de ressources, appliquer au système d'IA les recommandations du RGESN concernant l'hébergement. En particulier, documenter les données environnementales des infrastructures employées dans le cadre du stockage de données."
- **Comment tester** : Présence d'une documentation reprenant les informations environnementales clés
- **Questions par thème** : **Sécurité :** Les suppressions de données obsolètes ou inutiles du système d'IA sont-elles réalisées de manière sécurisée, tracée et journalisée, garantissant l'absence de données résiduelles accessibles après suppression ? **Green IT :** Un processus de purge régulière des données obsolètes ou inutiles du système d'IA est-il en place et documenté, permettant de réduire concrètement l'empreinte environnementale liée au stockage et au traitement de données superflues ?
- **Indicateurs** : PUE, WUE, CUE , Localisation DC, certification
- **Limites** : Difficulté de la collecte des données auprès de tiers
- **Cas d'usage** : Définir avec transparence l'impact des infras dédiées au fonctionnement de l'IA

### CAD-6.04

- **Questions par thème** : **Utilité :** Le jeu de données utilisé pour le système d'IA est-il explicitement sélectionné et validé pour sa pertinence par rapport au besoin métier, afin de maximiser la qualité des résultats produits ? **Explicabilité :** Les critères de sélection et la composition du jeu de données utilisé par le système d'IA sont-ils documentés et justifiés de manière à être compris et vérifiés par l'ensemble des parties prenantes du projet ? **Apprentissage :** Le jeu de données sélectionné pour l'entraînement du système d'IA a-t-il été validé pour sa représentativité et son adéquation avec l'objectif d'apprentissage, en vérifiant l'absence de biais de sélection susceptibles d'affecter la pertinence du modèle ?

### CAD-6.05

- **Limites** : Difficulté de la collecte des données auprès de tiers

### CAD-7.01

- **Questions par thème** : **Utilité :** La phase de POC inclut-elle une revue critique formalisée évaluant la pertinence et la performance effective du modèle choisi au regard du besoin métier, préalablement à toute décision de lancement en production ? **Green IT :** La revue critique réalisée en phase de POC intègre-t-elle une évaluation de l'empreinte environnementale du modèle choisi, incluant une comparaison avec des alternatives plus sobres avant la décision de lancement en production ?
- **Indicateurs** : Présence d'une étape réévaluation besoin dans le cadrage projet

### CAD-7.02

- **Questions par thème** : **Utilité :** L'observation des usages effectifs du service permet-elle d'identifier des traitements actuellement réalisés par le système d'IA qui pourraient être substitués par des approches algorithmiques plus sobres, sans dégradation de la valeur rendue aux utilisateurs ?
- **Indicateurs** : Présence d'une étape réévaluation besoin dans le cadrage projet

### CAD-8.01

- **Questions par thème** : **Explicabilité :** Les différences entre le modèle évalué en POC et le modèle final déployé en production sont-elles documentées et expliquées de manière compréhensible, permettant de justifier que les conclusions du POC restent valides pour la version de production ? **Apprentissage :** Le modèle partiel utilisé en POC a-t-il été conçu et entraîné de manière à ce que ses performances soient représentatives et extrapolables à celles du modèle complet, avec une validation formelle de cette continuité avant le déploiement en production ?

### CAD-8.02

- **Questions par thème** : **Green IT :** Les revues d'usage et mises à jour techniques du système d'IA font-elles l'objet d'un bilan environnemental quantifié, permettant de mesurer et de réduire l'impact des opérations de réentraînement et de mise à jour sur les consommations énergétiques et les ressources matérielles ? **Socio-éthique :** Les revues d'usage et mises à jour techniques du système d'IA associent-elles les utilisateurs et parties prenantes concernés afin d'évaluer les impacts sociaux des évolutions envisagées et de garantir le maintien de l'équité et de l'acceptabilité sociale du service ?

### CAD-9.01

- **Questions par thème** : **Green IT :** Le référentiel des impacts environnementaux couvre-t-il l'ensemble des dimensions de l'empreinte écologique du projet IA (énergie, carbone, eau, matériaux) avec des métriques quantifiées, mises à jour de manière dynamique à chaque étape du cycle de vie ? **Conformité réglementaire :** Le référentiel des impacts environnementaux du projet IA est-il conçu et maintenu de manière à satisfaire aux obligations de reporting environnemental applicables, notamment la directive CSRD et les recommandations du RGESN, et peut-il être produit lors d'un audit ?

### CAD-9.02

- **Questions par thème** : **Sécurité :** La décomposition en modules indépendants permet-elle d'isoler et de confiner les défaillances éventuelles, et les interactions entre modules ont-elles été évaluées pour s'assurer qu'elles n'introduisent pas de risques sécuritaires supplémentaires ? **Explicabilité :** La décomposition du modèle en modules indépendants améliore-t-elle la capacité à expliquer et à tracer la contribution de chaque module aux résultats produits par le système d'IA, rendant son fonctionnement plus transparent et interprétable pour les équipes et les utilisateurs ?

</details>

## Famille Expérience utilisateur en langage simple

Le 22 décembre 2026. Nous avons réécrit 6 fiches : question, pourquoi, exemple et test. Le test de UX-1.03.1, UX-1.03.2, UX-1.03.3, UX-1.03.4 ne change pas. Nous avons aussi simplifié les questions par thème, les indicateurs et les limites de la famille. Les exemples sont inventés.

| Fiche | Avant | Après |
|---|---|---|
| [UX-1.01](/v2/ux-1-01/) | Une déclaration d'engagement éthique et responsable est-elle rédigée ? | Publie-t-on une déclaration sur nos engagements éthiques et le fonctionnement de l'IA ? |
| [UX-1.02](/v2/ux-1-02/) | En fonction de la précision du résultat souhaité, l'utilisateur a t'il accès aux paramétrages de l'IA pour faciliter la prise en main ? | L'utilisateur peut-il régler l'IA selon la précision dont il a besoin ? |
| [UX-1.03.1](/v2/ux-1-03-1/) | A t'on informé qu'un système IA interagit avec des humains ? | Dit-on clairement à la personne qu'elle parle à une IA ? |
| [UX-1.03.2](/v2/ux-1-03-2/) | Chacun peut-il choisir librement de ne pas être soumis au profilage ou à des pratiques qui modifient son comportement ? | Peut-on refuser le profilage et les techniques qui influencent le comportement ? |
| [UX-1.03.3](/v2/ux-1-03-3/) | l'utilisateur est il informé de l'analyse émotionnelle ? | Prévient-on l'utilisateur quand l'IA analyse ses émotions ? |
| [UX-1.03.4](/v2/ux-1-03-4/) | y a t'il une déclaration ou un étiquetage des résultats produits par l'IA pour indiquer l'origine artificielle ? | Indique-t-on qu'un texte, une image ou un son a été produit par une IA ? |

<details>
<summary>Textes d'origine de la famille Expérience utilisateur</summary>

### UX-1.01

- **Pourquoi** : La déclaration est-elle accessible pour tous les utilisateurs ? Transparence sur le contexte, la taille des modèles, son contenu afin de faciliter la compréhension du système par l'utilisateur.
- **Comment tester** : Présence de la déclaration
- **Questions par thème** : **Explicabilité :** La déclaration est-elle claire et compréhensible pour toutes les parties prenantes, internes et externes ? **Conformité réglementaire :** La déclaration respecte-t-elle les obligations légales et réglementaires applicables (RGPD, IA Act, normes sectorielles) ? **Socio-éthique :** La déclaration contribue-t-elle à garantir l’équité, la transparence, la responsabilité et la protection des utilisateurs dans l’usage des systèmes IA ?
- **Indicateurs** : Oui/Non
- **Limites** : Pas de standard donc pas de validité formelle

### UX-1.02

- **Pourquoi** : L'utilisateur a-t'il un controle sur l'IA ?
- **Comment tester** : L'utilisateur a t'il,accès à des outils de paramétrage pour interagir avec l'IA et moduler la pertinence de la réponse
- **Questions par thème** : **Utilité :** L’accès aux paramétrages permet-il à l’utilisateur d’obtenir des résultats adaptés à ses besoins tout en améliorant l’expérience et l’efficacité du système IA ? **Apprentissage :** Les options de paramétrage sont-elles prises en compte dès la conception et l’apprentissage des modèles pour garantir des résultats fiables et adaptables ?
- **Indicateurs** : Oui/Non
- **Limites** : Réglages des paramètres vs le besoin de précision pas évident à calibrer ni par l'utilisateur ni par la conception

### UX-1.03.1

- **Pourquoi** : Nécessité de transparence. Interdiction de manipuler des personnes par des techniques subliminales agissant sur leur inconscient ou d’exploiter les vulnérabilités de groupes vulnérables. Interdiction de notation sociale fondée sur l’IA et l’utilisation d’identification biométriques à distance en temps réel dans des espaces accessibles au public à des fins répressives. Les références des sources ( droits d'auteur ) sont elles visibles ?
- **Questions par thème** : **Utilité :** L’information sur l’interaction avec un système IA apporte-t-elle une valeur en termes de transparence, confiance et compréhension pour les utilisateurs ? **Explicabilité :** Les utilisateurs peuvent-ils comprendre clairement qu’ils interagissent avec un système IA et quelles en sont les implications ? **Conformité réglementaire :** L’information fournie respecte-t-elle les exigences légales et réglementaires (RGPD, IA Act, droits des utilisateurs) ?
- **Indicateurs** : Oui/Non
- **Limites** : Pas de standard donc pas de validité formelle

### UX-1.03.2

- **Pourquoi** : Nécessité de transparence. Interdiction de manipuler des personnes par des techniques subliminales agissant sur leur inconscient ou d’exploiter les vulnérabilités de groupes vulnérables. Interdiction de notation sociale fondée sur l’IA et l’utilisation d’identification biométriques à distance en temps réel dans des espaces accessibles au public à des fins répressives. Les références des sources ( droits d'auteur ) sont elles visibles ?
- **Questions par thème** : **Utilité :** La possibilité de refuser le profilage ou d’autres pratiques contribue-t-elle à garantir un usage responsable et bénéfique des systèmes IA ? **Explicabilité :** Les individus peuvent-ils comprendre clairement leurs droits et les conséquences de leur choix concernant le profilage ou les pratiques influençant leur comportement ? **Conformité réglementaire :** Le mécanisme de consentement ou de refus respecte-t-il les exigences légales et réglementaires (RGPD, IA Act, normes sectorielles) ?
- **Indicateurs** : Oui/Non
- **Limites** : Pas de standard donc pas de validité formelle

### UX-1.03.3

- **Pourquoi** : Nécessité de transparence. Interdiction de manipuler des personnes par des techniques subliminales agissant sur leur inconscient ou d’exploiter les vulnérabilités de groupes vulnérables. Interdiction de notation sociale fondée sur l’IA et l’utilisation d’identification biométriques à distance en temps réel dans des espaces accessibles au public à des fins répressives. Les références des sources ( droits d'auteur ) sont elles visibles ?
- **Questions par thème** : **Explicabilité :** L’utilisateur peut-il comprendre de manière claire et compréhensible que ses émotions sont analysées et comment ces données sont utilisées ? **Conformité réglementaire :** L’information communiquée à l’utilisateur respecte-t-elle les obligations légales et réglementaires (RGPD, IA Act, normes sectorielles) sur le consentement et la protection des données ? **Socio-éthique :** L’information donnée garantit-elle le respect de l’éthique, de l’autonomie, de la dignité et de la protection des utilisateurs contre la manipulation émotionnelle ?
- **Indicateurs** : Oui/Non
- **Limites** : Pas de standard donc pas de validité formelle

### UX-1.03.4

- **Pourquoi** : Nécessité de transparence. Interdiction de manipuler des personnes par des techniques subliminales agissant sur leur inconscient ou d’exploiter les vulnérabilités de groupes vulnérables. Interdiction de notation sociale fondée sur l’IA et l’utilisation d’identification biométriques à distance en temps réel dans des espaces accessibles au public à des fins répressives. Les références des sources ( droits d'auteur ) sont elles visibles ?
- **Questions par thème** : **Green IT :** La mise en place de cet étiquetage prend-elle en compte les impacts environnementaux liés aux processus associés à la production et à la diffusion des résultats IA ? **Explicabilité :** L’utilisateur peut-il comprendre de manière claire et évidente que les résultats sont générés par un système IA ? **Conformité réglementaire :** La déclaration ou l’étiquetage respecte-t-il les obligations légales et réglementaires (RGPD, IA Act, normes sectorielles) concernant la transparence et l’information des utilisateurs ?
- **Indicateurs** : Oui/Non
- **Limites** : Pas de standard donc pas de validité formelle

</details>

## Famille Interface utilisateur en langage simple

Le 22 décembre 2026. Nous avons réécrit 5 fiches : question, pourquoi, exemple et test. Nous avons aussi simplifié les questions par thème, les indicateurs et les limites de la famille. Les exemples sont inventés.

| Fiche | Avant | Après |
|---|---|---|
| [FRT-1.01](/v2/frt-1-01/) | A-t-on analysé et controlé les résultats de l'IA, les biais et les variances ? | Contrôle-t-on les résultats de l'IA avant le lancement, puis régulièrement ? |
| [FRT-1.02](/v2/frt-1-02/) | Des process et guides d’explicabilité des résutats, l'automatisation de l'explicabilité dans des tableaux de bord sont-ils mis en place ? | Aide-t-on les utilisateurs à comprendre les résultats de l'IA, avec un guide ou un tableau de bord ? |
| [FRT-1.03](/v2/frt-1-03/) | La responsabilité légale et éthique du résultat de l'IA, et les nécessités d'intervention humaine pour exploiter ce résultat sont-elles identifiées ? | Sait-on qui est responsable d'un résultat de l'IA, et quand une personne doit intervenir ? |
| [FRT-1.04](/v2/frt-1-04/) | Des codes en filigrammes ( watermarks ) ont ils été introduits dans les résultats pour différencier une production humaine et IA ? | Ajoute-t-on un filigrane pour reconnaître les contenus produits par l'IA ? |
| [FRT-2.01](/v2/frt-2-01/) | L'interface est-elle utilisable par des personnes en situation de handicap variés ? | Les personnes en situation de handicap peuvent-elles utiliser l'interface ? |

**Rubriques retirées**, car copiées d'une autre fiche, sans rapport avec la question ou remplacées par l'exemple : [FRT-1.04](/v2/frt-1-04/) (limites).

<details>
<summary>Textes d'origine de la famille Interface utilisateur</summary>

### FRT-1.01

- **Pourquoi** : Quels critères de conformité sont pris en compte avant déploiement ? Les critères sont à intégrer dans le processus de maintien en condition opérationnelle du service IA et pas uniquement exécuté lors de la recette du modèle.
- **Comment tester** : L'évaluation de conformité par rapport à une grille de référence est-elle en place ?
- **Questions par thème** : **Explicabilité :** Les résultats, biais et variances sont-ils documentés et présentés de manière compréhensible pour les parties prenantes ? **Apprentissage :** Les biais et variances sont-ils identifiés et corrigés dès la phase d’apprentissage et d’entraînement des modèles pour garantir la qualité des résultats ?
- **Indicateurs** : Critères conformes / Critères disponibles
- **Limites** : L'évaluation doit être installée, budgétée très tôt dans la conduite projet et revue de manière périodique.

### FRT-1.02

- **Pourquoi** : Les dérives d'usage sont-elles anticipées ? L'explicabilité des résultats est-elle possible en continue et évolutive ?
- **Comment tester** : Accès aux ressources des process et guides d'explicabilité. Les mises à des jours et leurs fréquences des process et guides.
- **Questions par thème** : **Explicabilité :** Les process et guides permettent-ils de rendre les décisions et résultats des systèmes IA compréhensibles et transparents pour les parties prenantes ? **Apprentissage :** Les outils et process d’explicabilité sont-ils intégrés dès les phases de conception et d’apprentissage des modèles pour garantir une traçabilité et compréhension continues ?
- **Indicateurs** : Existence et fréquence de mise à jour des guides

### FRT-1.03

- **Pourquoi** : Quelle est la responsablité associée au niveau de risque (haut risque) tel que défini dans l'AI Act (EU) ou par rapport aux critères de l'IA de confiance ? Un RACI adapté à l'IA est-il mis en place ?
- **Comment tester** : Un document de responsabilité est-il disponible et maintenu à jour ?
- **Questions par thème** : **Explicabilité :** Les responsabilités légales et éthiques ainsi que les points d’intervention humaine sont-ils clairement expliqués et compréhensibles pour les utilisateurs et parties prenantes ? **Apprentissage :** Les besoins d’intervention humaine sont-ils pris en compte dès la conception et l’apprentissage des modèles pour garantir un usage responsable et sécurisé ? **Conformité réglementaire :** La définition des responsabilités et des interventions respecte-t-elle les obligations légales et réglementaires (RGPD, IA Act, normes sectorielles) ? **Socio-éthique :** L’identification de la responsabilité et du rôle humain contribue-t-elle à garantir l’éthique, la sécurité, l’équité et la protection des utilisateurs dans l’exploitation des résultats de l’IA ?
- **Limites** : L'usage détourné serait difficile à qualifier et la responsabilité peut-elle être engagée dans ce cas.

### FRT-1.04

- **Pourquoi** : Introduire systématiquement des codes en filigrane (watermarks) dans les résultats suffisamment longs et élaborées des LLM pour distinguer la production d’une machine à celle d’un auteur humain. Les recherches sur les codes en filigranes doivent être simplifiés
- **Comment tester** : Pour les images, voir aussi les techniques de steganographie
- **Questions par thème** : **Explicabilité :** Les parties prenantes peuvent-elles comprendre clairement que les résultats comportent des codes distinguant IA et production humaine ? 5 **Apprentissage :** Les watermarks sont-ils intégrés dès la conception et l’apprentissage des modèles pour garantir leur fiabilité et traçabilité ?
- **Limites** : L'usage détourné serait difficile à qualifier et la responsabilité peut-elle être engagée dans ce cas.

### FRT-2.01

- **Pourquoi** : Le RGESN promeut l'accessibilité numérique comme élément fondamental d’inclusion.
- **Comment tester** : Audit d’accessibilité (RGAA ou WCAG), tests utilisateurs en situation de handicap.
- **Questions par thème** : **Conformité réglementaire :** L'interface du système d'IA est-elle conforme aux standards réglementaires d'accessibilité numérique applicables, notamment le RGAA, les WCAG 2.1 et la directive européenne sur l'accessibilité des produits et services numériques ? **Socio-éthique :** Des personnes en situation de handicap ont-elles été associées à la conception et aux tests de l'interface du système d'IA afin de garantir une égalité réelle d'accès au service et l'absence de discrimination à leur égard ?
- **Limites** : Ressources et expertise nécessaires ; effort de maintien sur le long terme.

</details>

## Famille Socle technologique en langage simple

Le 22 décembre 2026. Nous avons réécrit 7 fiches : question, pourquoi, exemple et test. Nous avons aussi simplifié les questions par thème, les indicateurs et les limites de la famille. Les exemples sont inventés.

| Fiche | Avant | Après |
|---|---|---|
| [BCK-1.01](/v2/bck-1-01/) | Fournit-on aux développeurs des outils et méthodes pour évaluer la sécurité et la robustesse des applications d'IA face aux menaces ? | Donne-t-on aux développeurs des outils pour tester la sécurité et la solidité de l'IA ? |
| [BCK-1.02](/v2/bck-1-02/) | Privilégie-t-on les langages et frameworks qui limitent les impacts environnementaux ? | Choisit-on des langages et des outils de développement qui consomment moins ? |
| [BCK-2.01](/v2/bck-2-01/) | Allège-t-on les modèles autant que possible et utilise-t-on, si possible, des algorithmes pré-entraînés aux impacts vérifiés ? | Prend-on le modèle le plus léger possible, si possible déjà entraîné ? |
| [BCK-2.02](/v2/bck-2-02/) | A t'on validé la qualité du corpus d'apprentissage de l'IA, notamment pour les résultats provenant d'une autre IA ? | Vérifie-t-on la qualité des données d'entraînement, surtout celles produites par une autre IA ? |
| [BCK-2.03](/v2/bck-2-03/) | Le corpus d'apprentissage respecte-t-il un équilibre entre les langues, pour un modèle multilingue et pluriculturel ? | Les langues et les cultures des utilisateurs sont-elles assez présentes dans les données d'entraînement ? |
| [BCK-4.01](/v2/bck-4-01/) | Toutes les sources utilisées pour construire l'IA sont-elles tracées, et les composants tiers vérifiés ? | Garde-t-on la trace de toutes les sources de l'IA, et vérifie-t-on les composants extérieurs ? |
| [BCK-5.01](/v2/bck-5-01/) | Les données utiles sont-elles cartographiées et réduites au nécessaire sur l'ensemble du cycle de vie ? | Sait-on quelles données l'IA utilise, et les limite-t-on au nécessaire ? |

**Rubriques retirées**, car copiées d'une autre fiche, sans rapport avec la question ou remplacées par l'exemple : [BCK-3.01.2](/v2/bck-3-01-2/) (limites).

<details>
<summary>Textes d'origine de la famille Socle technologique</summary>

### BCK-1.01

- **Pourquoi** : L'algorithme est-il cohérent par rapport à son objectif, l'algorithme répond-il aux normes de sécurité pour limiter la manipulation des modèles ?
- **Comment tester** : Les outils d'évaluation disposant de notoriété reconnue sont mis à disposition et utilisés, les règles d'évaluation encadrées
- **Questions par thème** : **Sécurité :** Ces outils permettent-ils de détecter, prévenir et corriger efficacement les vulnérabilités et menaces potentielles sur les applications IA ? **Green IT :** L’usage de ces outils prend-il en compte l’impact environnemental des tests et évaluations (consommation énergétique, ressources) ?
- **Indicateurs** : Nombre d'outils mis à disposition pour la sécurité et nombre d'outils pour la robustesse
- **Limites** : La R&D pure sans objectif de production n'est pas concernée.

### BCK-1.02

- **Pourquoi** : La conception responsable est-elle adressée y compris dans le choix des solutions et entrainement des modèles disponibles ?
- **Comment tester** : La disponibilité d'une mesure fiable
- **Questions par thème** : **Sécurité :** Le choix technologique prend-il en compte la sécurité et la robustesse des systèmes tout en minimisant l’impact environnemental ? **Green IT :** Les langages et frameworks sélectionnés permettent-ils effectivement de réduire la consommation énergétique et l’empreinte carbone des systèmes IA ?
- **Indicateurs** : Cumul des impacts sur période, ressources consommées (CPU, GPU, ...)
- **Limites** : La maturité scientifique est en devenir

### BCK-2.01

- **Pourquoi** : La simplicité des modèles est-elle prioritaire, et si ce n'est pas possible les algorithmes sont-ils choisis en fonction de leurs impacts réduits ?
- **Comment tester** : Les données sont "proches" de leurs utilisations (Dév, entrainement), indice de complexité des modèles. Quelle taille de modèle répond le mieux au besoin. Les optimisations pour gagner le dernier milième de précission sont souvent les plus coûteuses.
- **Questions par thème** : **Utilité :** L’allègement des modèles améliore-t-il l’efficacité, la rapidité et l’accessibilité des systèmes IA sans dégrader la qualité des résultats ? **Green IT :** L’application de techniques d’allègement (pruning, distillation, TinyML…) contribue-t-elle à réduire l’empreinte énergétique et la consommation de ressources du système IA ? **Apprentissage :** Les méthodes de réduction et de transfert learning sont-elles intégrées dès la phase d’apprentissage pour optimiser la performance tout en contrôlant les biais et la qualité des données ?
- **Indicateurs** : Indice de complexité

### BCK-2.02

- **Pourquoi** : Les informations fausses ou imprécises produites par les systèmes d’IA pourraient être utilisées afin de nourrir les corpus d’apprentissage de nouveaux modèles de langage
- **Comment tester** : Les procédures de validations sont explicites et controlées ?
- **Questions par thème** : **Explicabilité :** Les critères et méthodes de validation de la qualité du corpus sont-ils documentés et compréhensibles pour les parties prenantes ? **Apprentissage :** Le corpus d’apprentissage, y compris les données issues d’autres IA, est-il soumis à une évaluation systématique de sa qualité avant l’entraînement du modèle ?

### BCK-2.03

- **Pourquoi** : Les données utilisées pour l’apprentissage des systèmes d’IA sont généralement multilingues. Mais les corpus d’apprentissage automatique pour le pré-entrainement des modèles de langage contiennent une proportion de données en anglais bien plus forte que celles des données d’une autre langue. Cela entraine des biais de représentation culturelles
- **Comment tester** : Y a t'il une distribution linguistique du corpus accessible à tous ?
- **Questions par thème** : **Utilité :** La prise en compte d’une proportionnalité de langues et d’un modèle pluriculturel apporte-t-elle une valeur ajoutée en améliorant la pertinence et l’équité des résultats produits par l’IA ? **Explicabilité :** Les choix linguistiques et culturels du corpus d’apprentissage sont-ils documentés et compréhensibles pour expliquer les limites ou les comportements du modèle ? **Apprentissage :** Le corpus d’apprentissage est-il construit avec une répartition équilibrée des langues et des contextes culturels dès la phase de conception et d’entraînement du modèle ?

### BCK-3.01.1

- **Questions par thème** : **Explicabilité :** Les modèles, données et corpus mis à disposition sont-ils suffisamment documentés pour permettre leur compréhension, leur réutilisation et leur évaluation par des tiers ? **Apprentissage :** Les modèles et jeux de données publiés ont-ils été vérifiés pour garantir la qualité, la représentativité et l’absence de biais dans les phases d’apprentissage ?
- **Indicateurs** : Oui/non
- **Limites** : Type de licence associé à l'open source qui peut être restrictif. Difficultés de récupérer les données. Restrictions commerciales

### BCK-3.01.2

- **Questions par thème** : **Green IT :** L’empreinte énergétique du système IA est-elle évaluée, suivie et documentée afin d’en réduire l’impact environnemental ? **Socio-éthique :** La documentation contribue-t-elle à garantir que le système IA respecte les valeurs éthiques, la durabilité, l’équité et la responsabilité sociétale ?
- **Indicateurs** : Oui/non
- **Limites** : Type de licence associé à l'open source qui peut être restrictif. Difficultés de récupérer les données. restrictions commerciales

### BCK-4.01

- **Pourquoi** : Les sources documentées des composants d'une IA, d'un point de vue éthique et responsable sont-elles disponibles et vérifiées / vérifiables ?
- **Comment tester** : Est-ce vérifiable et vérifié ?
- **Questions par thème** : **Sécurité :** Ces pratiques permettent-elles de prévenir les risques liés à l’intégration de composants malveillants, vulnérables ou non fiables dans les systèmes IA ? **Green IT :** a gestion des sources et composants tiers prend-elle en compte l’impact environnemental des dépendances et de leur utilisation dans le système IA ?
- **Limites** : Les restrictions d'accès aux codes sources sont fréquentes, cela devrait au moins être signalé

### BCK-5.01

- **Pourquoi** : Les volumétries et qualités des données sont-elles anticipées pour limiter l'empreinte des données (environnement et données personnelles) ?
- **Comment tester** : Calcul du ratio volume de data / Usages
- **Questions par thème** : **Sécurité :** Ces pratiques contribuent-elles à réduire les risques liés à la sécurité et à la confidentialité des données sur l’ensemble du cycle de vie ? **Green IT :** La minimisation et l’optimisation des données permettent-elles de réduire l’empreinte environnementale liée au stockage, transport et traitement des données ?
- **Indicateurs** : Ratio volume / usage
- **Limites** : Le seuil de volume de données est difficile à appréhender pour l'impact sur l'amélioration de la qualité du résultat.

</details>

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

## BCK-1.01 : nom d'un outil

Le 31 décembre 2026, dans la formulation complète de [BCK-1.01](/v2/bck-1-01/). La V1 garde la faute, car elle est figée.

- **Avant** : Adversial Robustness Toolbox
- **Après** : Adversarial Robustness Toolbox

## FRT-2.01 : numéro de la directive

Le 31 décembre 2026, dans les questions par thème de [FRT-2.01](/v2/frt-2-01/). Le texte d'origine visait « l'accessibilité des produits et services numériques », donc la directive 2019/882. Le numéro la distingue de la 2016/2102, qui porte sur les sites et applications du secteur public.

- **Avant** : la directive européenne sur l'accessibilité
- **Après** : la directive européenne sur l'accessibilité (2019/882)
- **Documents de référence ajoutés** : deux pages de la Commission européenne, un résumé du Parlement européen, la directive 2016/2102 et une fiche de la DGCCRF.

## Signaler une erreur

Une correction vous semble fausse ? Suivez le [guide de contribution](/contribuer/). La liste des [points encore ouverts](https://github.com/Institut-du-Numerique-Responsable/ria31/blob/main/docs/points-ouverts-v2.md) est sur GitHub.
