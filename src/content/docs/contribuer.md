---
title: Proposer ou modifier un critère
description: "Guide pour corriger un critère du RIA31, en proposer un nouveau ou traduire une fiche, avec ou sans compte GitHub."
editUrl: false
tableOfContents: false
---

Tout le monde peut proposer un changement sur la V2. Le groupe de travail IA de l'INR lit chaque proposition et décide. La V1 est figée : signalez ses erreurs, le groupe de travail en tiendra compte dans la V2.

## Sans compte

Écrivez à gtia (@) institutnr (.) org avec :

- le code du critère, par exemple `STR-1.04` ;
- le texte actuel et votre proposition ;
- la raison du changement, et votre source si vous citez un chiffre ou une loi.

## Corriger une fiche avec GitHub

Vous avez besoin d'un compte GitHub gratuit.

1. Ouvrez la fiche sur ce site, puis choisissez **Modifier cette page** en bas de page.
2. GitHub vous propose de créer votre copie du projet (*fork*). Acceptez.
3. Corrigez le texte, puis choisissez **Commit changes**.
4. Expliquez votre changement en une phrase, puis envoyez la *pull request*.

Des contrôles automatiques vérifient votre proposition en une minute environ. Un membre du groupe de travail la relit ensuite. Le site se met à jour après son accord.

## Proposer un nouveau critère

[Ouvrez une proposition sur GitHub](https://github.com/Institut-du-Numerique-Responsable/ria31/issues/new?template=proposition.yml) ou écrivez au groupe de travail. Indiquez :

| Élément | Ce qu'il contient |
|---|---|
| Question | Une seule question, en mots simples, de 150 caractères au plus, à laquelle on répond par oui ou par non |
| Pourquoi | Le risque ou le bénéfice, avec une source |
| Exemple | Une situation concrète, avec une personne et ce que l'IA fait ou ne doit pas faire |
| Comment tester | La vérification à faire, propre à cette question |
| Indicateurs | La mesure à suivre |
| Limites | Les cas où le critère ne s'applique pas |

Le groupe de travail attribue le code du critère. Un numéro publié dans la V1 garde son sens : un nouveau critère reçoit un numéro libre.

## Changer les données d'une fiche

Chaque critère a deux fichiers du même nom :

- le texte, dans `src/content/docs/v2/`, par exemple `str-1-04.md` ;
- la difficulté, les acteurs, les thèmes et les ODD, dans `src/content/criteres/v2/`, par exemple `str-1-04.yaml`.

Ajoutez une ligne au [journal des corrections](/journal-v2/), dans `src/content/docs/journal-v2.md` et sa version anglaise `src/content/docs/en/journal-v2.md` : la date, le critère, le texte avant et le texte après.

Laissez vide un champ que vous ne connaissez pas. Ne changez pas le statut : le groupe de travail s'en charge.

## Citer un document de référence

Votre texte cite une loi, une norme ou un guide ? Ajoutez le document à `src/lib/references.ts` : son nom en français et en anglais, son adresse, et le mot qui le désigne dans les fiches. Chaque fiche qui emploie ce mot affiche alors le lien.

Ouvrez l'adresse avant de l'ajouter. Ne citez pas un document que vous n'avez pas lu.

## Traduire une fiche

Tout le site existe en français et en anglais. Les textes anglais sont dans `src/content/docs/en/`, sous le même nom que le fichier français. Le français reste la référence.

Chaque traduction porte un champ `traduction` :

- `a-relire` : personne n'a encore relu le texte. La page anglaise l'indique dans un bandeau.
- `validee` : une personne dont l'anglais est la langue a relu le texte. Elle seule change ce champ.

Vous corrigez un texte français ? Corrigez aussi sa traduction, ou signalez-la dans votre proposition. Une page sans traduction s'affiche en français avec un avertissement.

## Vos droits

Vous publiez vos textes sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr) et votre code sous [licence publique de l'Union européenne (EUPL) 1.2](https://github.com/Institut-du-Numerique-Responsable/ria31/blob/main/LICENSE.fr.txt). GitHub affiche publiquement votre pseudo et l'adresse e-mail de vos commits, sauf si vous la masquez dans vos réglages.

Vous pouvez demander à figurer sur la [page des contributeurs](/contributeurs/).
