---
title: Mentions légales
description: "Éditeur, directeur de la publication, hébergeur, données personnelles, droits de réutilisation et accessibilité du site RIA31."
editUrl: false
tableOfContents: false
---

## Éditeur

Institut du Numérique Responsable (INR), association régie par la loi du 1er juillet 1901.

- RNA : W173009044
- SIREN : 848 096 111
- SIRET du siège : 848 096 111 00010
- Siège social : Université de La Rochelle, 23 avenue Albert Einstein, 17000 La Rochelle
- Courriel : [contact@institutnr.org](mailto:contact@institutnr.org)

## Directeur de la publication

Richard Bury, président de l'association et représentant légal.

## Hébergeur

OVH SAS, 2 rue Kellermann, 59100 Roubaix, France.

- RCS Lille Métropole : 424 761 419 00045
- Téléphone : +33 9 72 10 10 07

## Données personnelles

Ce site n'a ni compte, ni formulaire d'envoi. Il ne dépose aucun cookie.

- **Votre navigateur** garde votre choix d'affichage clair ou sombre. Cette information ne quitte pas votre appareil.
- **L'hébergeur** enregistre des journaux techniques de connexion, qui contiennent votre adresse IP, pour assurer le fonctionnement et la sécurité du service.
- **La mesure d'audience** passe par le Matomo de l'INR. À chaque page vue, votre navigateur lui envoie l'adresse et le titre de la page, l'adresse de la page précédente et, comme pour toute connexion, votre adresse IP et le type de navigateur. Il lui signale aussi les filtres que vous cochez, les boutons, les liens vers d'autres sites et les résultats de recherche que vous ouvrez, votre arrivée en bas d'une page et la campagne qui vous a amené sur le site. Il n'envoie jamais les mots que vous recherchez. Matomo masque la fin de l'adresse IP et supprime ces données au bout de 395 jours. L'INR s'en sert seulement pour savoir ce qui est lu et utilisé, et améliorer le référentiel.
- **Si vous écrivez au groupe de travail**, l'INR utilise votre adresse et votre message pour vous répondre.

<p><button type="button" id="mesure" hidden></button> <span id="mesure-etat" role="status"></span></p>
<script>
(function () {
  var b = document.getElementById('mesure'), e = document.getElementById('mesure-etat');
  function refus() { return localStorage.getItem('ria-mesure') === 'non'; }
  function afficher() { b.textContent = refus() ? "Accepter la mesure d'audience" : "Refuser la mesure d'audience"; }
  try { afficher(); } catch (x) { return; }
  b.hidden = false;
  b.addEventListener('click', function () {
    if (refus()) localStorage.removeItem('ria-mesure'); else localStorage.setItem('ria-mesure', 'non');
    afficher();
    e.textContent = refus() ? "C'est noté : ce navigateur n'envoie plus de mesure." : "C'est noté : ce navigateur envoie de nouveau la mesure.";
  });
})();
</script>

Le site n'envoie rien non plus si votre navigateur demande à ne pas être suivi (Do Not Track ou Global Privacy Control).

Vous pouvez demander l'accès à vos données, leur rectification ou leur effacement au délégué à la protection des données de l'INR : [dpo@institutnr.org](mailto:dpo@institutnr.org). Vous pouvez aussi adresser une réclamation à la [CNIL](https://www.cnil.fr/fr/plaintes).

L'INR détaille ses autres traitements dans [ses mentions légales](https://institutnr.org/mentions-legales).

## Réutilisation

Les textes du référentiel sont sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr) : citez l'INR et partagez vos adaptations sous la même licence. Les logos de l'INR et de l'ISIT et les icônes des Nations Unies n'en font pas partie.

Le code du site est sous [licence publique de l'Union européenne (EUPL) 1.2](https://github.com/Institut-du-Numerique-Responsable/ria31/blob/main/LICENSE.fr.txt).

## Accessibilité

Personne n'a encore réalisé d'audit RGAA de ce site. Si une page vous pose une difficulté, écrivez à [contact@institutnr.org](mailto:contact@institutnr.org).
