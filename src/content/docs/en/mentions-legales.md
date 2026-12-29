---
title: Legal notice and personal data
description: "Publisher, host, personal data, audience measurement, your rights, reuse and accessibility of the RIA31 website."
editUrl: false
tableOfContents: false
---

Last updated: 22 December 2026. If the two versions differ, the [French version](/mentions-legales/) prevails.

## Publisher

Institut du Numérique Responsable (INR), a non-profit association under the French law of 1 July 1901.

- RNA: W173009044
- SIREN: 848 096 111
- SIRET (head office): 848 096 111 00010
- Head office: Université de La Rochelle, 23 avenue Albert Einstein, 17000 La Rochelle, France
- Phone: +33 5 46 45 83 71
- Email: [contact@institutnr.org](mailto:contact@institutnr.org)

## Publication director

Richard Bury, president and legal representative of the association.

## Host

OVH SAS, 2 rue Kellermann, 59100 Roubaix, France.

- Lille Métropole trade register: 424 761 419 00045
- Phone: +33 9 72 10 10 07

## Personal data

The INR is the controller for the processing described here. Contact its data protection officer at [dpo@institutnr.org](mailto:dpo@institutnr.org), or by post at the head office.

This website has no accounts and no submission forms. It sets no cookies. The INR does not sell your data, does not use it for advertising and makes no automated decisions from it.

### Connecting to the website

- **Data**: IP address, date, requested page, browser type.
- **Purpose**: to run and protect the website.
- **Legal basis**: the INR's legitimate interest in keeping the website secure (Article 6(1)(f) GDPR).
- **Recipients**: the INR and OVH, its host, in France.
- **Retention**: one year.

### Audience measurement

- **Data**: page address and title, previous page, the campaign that brought you here, browser type, language, approximate location derived from the masked IP address. The website also reports the filters you tick, the buttons, external links and search results you open, and whether you reach the end of a page. It never sends the words you search for.
- **Purpose**: to learn what people read and use, and improve the framework.
- **Legal basis**: the INR's legitimate interest in understanding how its website is used (Article 6(1)(f) GDPR). The measurement places no tracker on your device, so the website shows no consent banner.
- **Recipients**: the INR, with its own Matomo, on an OVH server in France.
- **Retention**: 395 days in Matomo, which masks half of the IP address. The technical log of that server keeps the full IP address for 14 days, for security. The INR then keeps statistics that identify nobody.

You can refuse this measurement:

<p><button type="button" id="mesure" hidden></button> <span id="mesure-etat" role="status"></span></p>
<script>
(function () {
  var b = document.getElementById('mesure'), e = document.getElementById('mesure-etat');
  function refus() { return localStorage.getItem('ria-mesure') === 'non'; }
  function afficher() { b.textContent = refus() ? "Accept audience measurement" : "Refuse audience measurement"; }
  try { afficher(); } catch (x) { return; }
  b.hidden = false;
  b.addEventListener('click', function () {
    if (refus()) localStorage.removeItem('ria-mesure'); else localStorage.setItem('ria-mesure', 'non');
    afficher();
    e.textContent = refus() ? "Noted: this browser no longer sends measurements." : "Noted: this browser sends measurements again.";
  });
})();
</script>

The website also sends nothing if your browser asks not to be tracked (Do Not Track or Global Privacy Control).

### Messages to the working group or the INR

- **Data**: your email address, your name if it appears, and the content of the message. You choose what you write; without a valid address, the INR cannot reply.
- **Purpose**: to reply and review your proposal.
- **Legal basis**: the INR's legitimate interest in handling the requests it receives (Article 6(1)(f) GDPR).
- **Recipients**: the INR, members of the AI working group, and Microsoft, which provides the INR's email service. Microsoft's parent company is in the United States, so access from that country remains possible. The EU-US Data Privacy Framework and the European Commission's standard contractual clauses govern it.
- **Retention**: three years after the last exchange.

### Contributors page

- **Data**: the name or pseudonym you choose and, if you wish, a link.
- **Purpose**: to thank the people who take part.
- **Legal basis**: your consent (Article 6(1)(a) GDPR). You can withdraw it at any time by writing to gtia (@) institutnr (.) org.
- **Recipients**: the public. These names appear on the [website](/en/contributeurs/) and in the project's public history on GitHub.
- **Retention**: until you ask for removal. A former name may stay visible in the project history: mention it in your request.

### Contributions on GitHub

The "Edit this page" buttons open GitHub, a US service. GitHub processes your data under [its own privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) and shows your account and contributions publicly. To avoid this, [send your proposal by email](/en/contribuer/).

### What your browser keeps

Your browser remembers your light or dark display choice, the menus you opened and your refusal of audience measurement, if any. This information does not leave your device. You can delete it in your browser settings.

### Your rights

You can ask for access to your data, its correction, its erasure or the restriction of its processing. You can object to processing based on legitimate interest, withdraw your consent where processing relies on it, and leave instructions about your data after your death.

Write to [dpo@institutnr.org](mailto:dpo@institutnr.org). The INR replies within one month, which it may extend by two months for complex requests. Audience data contains no name or email address, so the INR cannot always find the data that concerns you.

You can also lodge a complaint with the French authority, the [CNIL](https://www.cnil.fr/en), 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07, France, or with the authority in your country.

The INR describes its other processing in [its legal notice (in French)](https://institutnr.org/mentions-legales).

## Reuse

The framework's text is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.en): credit the INR and share your adaptations under the same licence. The INR and ISIT logos and the United Nations icons are not included.

The website's code is under the [European Union Public Licence (EUPL) 1.2](https://github.com/Institut-du-Numerique-Responsable/ria31/blob/main/LICENSE.fr.txt).

## Liability

RIA31 is a voluntary framework. It does not replace legal advice and does not prove that a service complies with the law. The INR does not control the content of the websites it links to. To report an error, write to [contact@institutnr.org](mailto:contact@institutnr.org).

## Accessibility

The website aims for level AA of the RGAA, the French accessibility standard. Nobody has audited it yet, so the INR cannot state a compliance rate. If a page causes you difficulty, write to [contact@institutnr.org](mailto:contact@institutnr.org) to report it or to receive the content in another form.

## Ecodesign

The INR wants a light website: static pages, system fonts, and at most 100 KB and 10 requests per page.

We measure the website with [nr-analysis-cli](https://github.com/Institut-du-Numerique-Responsable/nr-analysis-cli), version 2.2.0. This free INR tool audits the ecodesign and accessibility of web pages, based on the RGESN, GR491 and the Web Sustainability Guidelines. On 29 December 2026, on seven pages of the live website, it gives:

- an ecodesign score of 82 out of 100 (B);
- an EcoIndex of 73 out of 100 (B);
- for a criterion page, 6 requests and 40 KB transferred.

An automatic measurement does not replace a full audit.
