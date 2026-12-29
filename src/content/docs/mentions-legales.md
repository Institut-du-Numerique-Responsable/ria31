---
title: Mentions légales et données personnelles
description: "Éditeur, hébergeur, données personnelles, mesure d'audience, vos droits, réutilisation et accessibilité du site RIA31."
editUrl: false
tableOfContents: false
---

Dernière mise à jour : 22 décembre 2026.

## Éditeur

Institut du Numérique Responsable (INR), association régie par la loi du 1er juillet 1901.

- RNA : W173009044
- SIREN : 848 096 111
- SIRET du siège : 848 096 111 00010
- Siège social : Université de La Rochelle, 23 avenue Albert Einstein, 17000 La Rochelle
- Téléphone : 05 46 45 83 71
- Courriel : [contact@institutnr.org](mailto:contact@institutnr.org)

## Directeur de la publication

Richard Bury, président de l'association et représentant légal.

## Hébergeur

OVH SAS, 2 rue Kellermann, 59100 Roubaix, France.

- RCS Lille Métropole : 424 761 419 00045
- Téléphone : +33 9 72 10 10 07

## Données personnelles

L'INR est responsable des traitements décrits ici. Son délégué à la protection des données répond à [dpo@institutnr.org](mailto:dpo@institutnr.org), ou par courrier à l'adresse du siège.

Ce site n'a ni compte, ni formulaire d'envoi. Il ne dépose aucun cookie. L'INR ne vend pas vos données, ne les utilise pas pour de la publicité et ne prend aucune décision automatisée à partir d'elles.

### Connexion au site

- **Données** : adresse IP, date, page demandée, type de navigateur.
- **But** : faire fonctionner le site et le protéger.
- **Base légale** : intérêt légitime de l'INR à assurer la sécurité du site (article 6.1.f du RGPD).
- **Destinataires** : l'INR et OVH, son hébergeur, en France.
- **Durée** : un an.

### Mesure d'audience

- **Données** : adresse et titre de la page, page précédente, campagne qui vous a amené sur le site, type de navigateur, langue, lieu approximatif déduit de l'adresse IP masquée. Le site signale aussi les filtres que vous cochez, les boutons, les liens vers d'autres sites et les résultats de recherche que vous ouvrez, et votre arrivée en bas d'une page. Il n'envoie jamais les mots que vous recherchez.
- **But** : savoir ce qui est lu et utilisé, pour améliorer le référentiel.
- **Base légale** : intérêt légitime de l'INR à connaître l'usage de son site (article 6.1.f du RGPD). La mesure ne dépose aucun traceur sur votre appareil, donc le site n'affiche pas de bandeau de consentement.
- **Destinataires** : l'INR, avec son propre Matomo, sur un serveur OVH en France.
- **Durée** : 395 jours dans Matomo, qui masque la moitié de l'adresse IP. Le journal technique de ce serveur garde l'adresse IP complète 14 jours, pour la sécurité. L'INR conserve ensuite des statistiques qui n'identifient personne.

Vous pouvez refuser cette mesure :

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

### Messages au groupe de travail ou à l'INR

- **Données** : votre adresse de courriel, votre nom s'il y figure et le contenu du message. Vous choisissez ce que vous écrivez ; sans adresse valide, l'INR ne peut pas vous répondre.
- **But** : vous répondre et étudier votre proposition.
- **Base légale** : intérêt légitime de l'INR à traiter les demandes qu'il reçoit (article 6.1.f du RGPD).
- **Destinataires** : l'INR, les membres du groupe de travail IA et Microsoft, qui fournit la messagerie de l'INR. La maison mère de Microsoft est aux États-Unis : un accès depuis ce pays reste possible. Le cadre de protection des données entre l'Union européenne et les États-Unis (*Data Privacy Framework*) et les clauses types de la Commission européenne l'encadrent.
- **Durée** : trois ans après le dernier échange.

### Page des contributeurs

- **Données** : le nom ou le pseudo que vous choisissez et, si vous le souhaitez, un lien.
- **But** : remercier les personnes qui participent.
- **Base légale** : votre accord (article 6.1.a du RGPD). Vous pouvez le retirer à tout moment en écrivant à gtia (@) institutnr (.) org.
- **Destinataires** : le public. Ces noms figurent sur le [site](/contributeurs/) et dans l'historique public du projet sur GitHub.
- **Durée** : jusqu'à votre demande de retrait. Un ancien nom peut rester visible dans l'historique du projet : signalez-le dans votre demande.

### Contributions sur GitHub

Les boutons « Modifier cette page » ouvrent GitHub, un service américain. GitHub traite vos données selon [sa propre déclaration de confidentialité](https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement) et affiche publiquement votre compte et vos contributions. Pour l'éviter, [envoyez votre proposition par courriel](/contribuer/).

### Ce que garde votre navigateur

Votre navigateur retient votre choix d'affichage clair ou sombre, les menus que vous avez ouverts et votre refus éventuel de la mesure d'audience. Ces informations ne quittent pas votre appareil. Vous pouvez les effacer dans les réglages du navigateur.

### Vos droits

Vous pouvez demander l'accès à vos données, leur rectification, leur effacement ou la limitation de leur traitement. Vous pouvez vous opposer à un traitement fondé sur l'intérêt légitime, retirer votre accord quand le traitement repose sur lui et donner des directives sur le sort de vos données après votre décès.

Écrivez à [dpo@institutnr.org](mailto:dpo@institutnr.org). L'INR répond dans un délai d'un mois, qu'il peut prolonger de deux mois si la demande est complexe. Les données de mesure d'audience ne contiennent ni nom ni adresse de courriel : l'INR ne peut pas toujours retrouver celles qui vous concernent.

Vous pouvez aussi adresser une réclamation à la [CNIL](https://www.cnil.fr/fr/plaintes), 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07, ou à l'autorité de votre pays.

L'INR détaille ses autres traitements dans [ses mentions légales](https://institutnr.org/mentions-legales).

## Réutilisation

Les textes du référentiel sont sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr) : citez l'INR et partagez vos adaptations sous la même licence. Les logos de l'INR et de l'ISIT et les icônes des Nations Unies n'en font pas partie.

Le code du site est sous [licence publique de l'Union européenne (EUPL) 1.2](https://github.com/Institut-du-Numerique-Responsable/ria31/blob/main/LICENSE.fr.txt).

## Responsabilité

Le RIA31 est un référentiel volontaire. Il ne remplace pas un avis juridique et ne prouve pas la conformité d'un service à la loi. L'INR ne contrôle pas le contenu des sites vers lesquels il renvoie. Pour signaler une erreur, écrivez à [contact@institutnr.org](mailto:contact@institutnr.org).

## Accessibilité

Le site vise le niveau AA du RGAA. Personne n'a encore réalisé d'audit : l'INR ne peut donc pas annoncer de taux de conformité. Si une page vous pose une difficulté, écrivez à [contact@institutnr.org](mailto:contact@institutnr.org) pour la signaler ou recevoir le contenu sous une autre forme.

## Écoconception

L'INR veut un site léger : des pages statiques, les polices du système, et au plus 100 Ko et 10 requêtes par page.

Nous mesurons le site avec [nr-analysis-cli](https://github.com/Institut-du-Numerique-Responsable/nr-analysis-cli), version 2.2.0. Cet outil libre de l'INR audite l'écoconception et l'accessibilité de pages web, d'après le RGESN, le GR491 et les Web Sustainability Guidelines. Le 29 décembre 2026, sur sept pages du site en ligne, il donne :

- une note d'écoconception de 86 sur 100 (B) ;
- un EcoIndex de 72 sur 100 (B) ;
- pour une fiche de critère, 6 requêtes et 40 Ko transférés.

Une mesure automatique ne remplace pas un audit complet.
