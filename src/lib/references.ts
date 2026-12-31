/** Documents de référence cités dans les critères. Chaque adresse a été ouverte le 22 décembre 2026, sauf mention contraire. `en` : version anglaise officielle, si elle existe. */
interface Reference { nom: readonly [string, string]; url: string; en?: string; motif: RegExp }

export const REFERENCES: Reference[] = [
  { nom: ["Règlement européen sur l'IA (IA Act)", 'EU AI Act'], url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj/fra', en: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng', motif: /\b(IA|AI)[ -]Act\b/i },
  { nom: ['Lignes directrices européennes pour une IA digne de confiance (2019)', 'EU ethics guidelines for trustworthy AI (2019)'], url: 'https://digital-strategy.ec.europa.eu/fr/library/ethics-guidelines-trustworthy-ai', en: 'https://digital-strategy.ec.europa.eu/en/library/ethics-guidelines-trustworthy-ai', motif: /7 éléments essentiels|IA de confiance/i },
  { nom: ['RGPD', 'GDPR'], url: 'https://www.cnil.fr/fr/reglement-europeen-protection-donnees', motif: /\bRGPD\b/ },
  { nom: ["Droits des personnes et IA (CNIL)", 'Data subject rights and AI (CNIL)'], url: 'https://www.cnil.fr/fr/ia-respecter-lexercice-des-droits-des-personnes', motif: /droit à l'oubli/i },
  { nom: ['IA agentique et données personnelles (CNIL et CIANum, 2026)', 'Agentic AI and personal data (CNIL and CIANum, 2026)'], url: 'https://www.cnil.fr/sites/default/files/2026-07/ia-cianum-cnil.pdf', motif: /CIANum/ },
  { nom: ['Règlement européen sur les données (Data Act)', 'EU Data Act'], url: 'https://eur-lex.europa.eu/eli/reg/2023/2854/oj/fra', en: 'https://eur-lex.europa.eu/eli/reg/2023/2854/oj/eng', motif: /\bData Act\b/i },
  { nom: ['Directive CSRD', 'CSRD directive'], url: 'https://eur-lex.europa.eu/eli/dir/2022/2464/oj/fra', en: 'https://eur-lex.europa.eu/eli/dir/2022/2464/oj/eng', motif: /\bCSRD\b/ },
  { nom: ["Directive européenne sur l'accessibilité", 'European Accessibility Act'], url: 'https://eur-lex.europa.eu/eli/dir/2019/882/oj/fra', en: 'https://eur-lex.europa.eu/eli/dir/2019/882/oj/eng', motif: /directive européenne sur l'accessibilité/i },
  // Cinq adresses ouvertes le 31 décembre 2026.
  { nom: ['European Accessibility Act (Commission européenne, en anglais)', 'European Accessibility Act (European Commission)'], url: 'https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/european-accessibility-act-eaa_en', motif: /directive européenne sur l'accessibilité/i },
  { nom: ['Résumé de la directive 2019/882 (Parlement européen)', 'Summary of Directive (EU) 2019/882 (European Parliament)'], url: 'https://oeil.europarl.europa.eu/oeil/fr/document-summary?id=1584985', en: 'https://oeil.europarl.europa.eu/oeil/en/document-summary?id=1584985', motif: /directive européenne sur l'accessibilité/i },
  { nom: ['Web Accessibility Directive, secteur public (Commission européenne, en anglais)', 'Web Accessibility Directive, public sector (European Commission)'], url: 'https://digital-strategy.ec.europa.eu/en/policies/web-accessibility', motif: /directive européenne sur l'accessibilité/i },
  { nom: ['Directive 2016/2102, sites et applications du secteur public', 'Directive (EU) 2016/2102, public sector websites and apps'], url: 'https://eur-lex.europa.eu/eli/dir/2016/2102/oj/fra', en: 'https://eur-lex.europa.eu/eli/dir/2016/2102/oj/eng', motif: /directive européenne sur l'accessibilité/i },
  { nom: ['La directive européenne « Accessibilité » (DGCCRF)', 'The European accessibility directive (DGCCRF, in French)'], url: 'https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/la-nouvelle-directive-europeenne-accessibilite-pour-des-produits-et-des-services-accessibles-aux-personnes-en-situation', motif: /directive européenne sur l'accessibilité/i },
  { nom: ['RGESN 2024', 'RGESN 2024'], url: 'https://ecoresponsable.numerique.gouv.fr/publications/referentiel-general-ecoconception/', motif: /\bRGESN\b/ },
  { nom: ['AFNOR SPEC 2314, IA frugale', 'AFNOR SPEC 2314, frugal AI'], url: 'https://www.boutique.afnor.org/fr-fr/norme/afnor-spec-2314/referentiel-general-pour-lia-frugale-mesurer-et-reduire-limpact-environneme/fa208976/421140', motif: /AFNOR SPEC/i },
  { nom: ['RGAA', 'RGAA'], url: 'https://accessibilite.numerique.gouv.fr/', motif: /\bRGAA\b/ },
  { nom: ['WCAG 2.1', 'WCAG 2.1'], url: 'https://www.w3.org/Translations/WCAG21-fr/', en: 'https://www.w3.org/TR/WCAG21/', motif: /\bWCAG\b/ },
  { nom: ["Sécurité de l'IA générative (ANSSI, 2024)", 'Generative AI security (ANSSI, 2024)'], url: 'https://messervices.cyber.gouv.fr/documents-guides/Recommandations_de_s%C3%A9curit%C3%A9_pour_un_syst%C3%A8me_d_IA_g%C3%A9n%C3%A9rative.pdf', motif: /guide du 29 avril 2024/ },
  { nom: ['Sécurité des systèmes RAG (ANSSI, 2026)', 'RAG systems security (ANSSI, 2026)'], url: 'https://messervices.cyber.gouv.fr/documents-guides/Guide_Securisation_des_systemes_d_IA_generative_augmentee_par_recuperation.pdf', motif: /guide du 13 octobre 2026/ },
  { nom: ["Sécuriser un système IA agentique (ANSSI, 2026)", 'Securing an agentic AI system (ANSSI, 2026)'], url: 'https://messervices.cyber.gouv.fr/documents-guides/anssi_essentiels_ia-agentique_v1.0.pdf', motif: /fiche d'octobre 2026/ },
  { nom: ['SecNumCloud (ANSSI)', 'SecNumCloud (ANSSI)'], url: 'https://cyber.gouv.fr/enjeux-technologiques/cloud/', motif: /\bSecNumCloud\b/i },
  // Le site du CCNE ne répondait pas le 22 décembre 2026 : adresse trouvée par un moteur de recherche, contenu non relu.
  { nom: ['Avis n° 7 du CNPEN', 'CNPEN opinion no. 7'], url: 'https://www.ccne-ethique.fr/sites/default/files/2023-09/CNPEN_avis7_06_09_2023_web-rs2.pdf', en: 'https://ccne-ethique.fr/sites/default/files/2024-08/CNPEN%20Opinion%207.pdf', motif: /\bCNPEN\b/ },
  { nom: ["Objectifs de développement durable de l'ONU", 'UN Sustainable Development Goals'], url: 'https://www.un.org/sustainabledevelopment/fr/objectifs-de-developpement-durable/', motif: /\bODDs?\b/ },
  { nom: ['Adversarial Robustness Toolbox', 'Adversarial Robustness Toolbox'], url: 'https://github.com/Trusted-AI/adversarial-robustness-toolbox', motif: /\bART \(/ },
  { nom: ["Charte IA responsable de l'INR", 'INR responsible AI charter'], url: 'https://charter.isit-europe.org/', motif: /INR met à disposition.*charte/ },
  { nom: ["MOOC de l'INR", 'INR online courses'], url: 'https://www.academie-nr.org/', motif: /MOOC INR/ },
  // Quatre adresses ouvertes le 29 décembre 2026.
  { nom: ['Code du travail, article R. 4121-2 (mise à jour du document unique)', 'French Labour Code, article R. 4121-2 (updating the risk assessment document)'], url: 'https://code.travail.gouv.fr/code-du-travail/r4121-2', motif: /\bDUERP\b/ },
  { nom: ["Guide du déploiement de l'IA au travail (LaborIA, mars 2025)", 'Guide to deploying AI at work (LaborIA, March 2025)'], url: 'https://www.laboria.ai/wp-content/uploads/2025/03/LaborIA-Explorer-Guide-du-deploiement-de-l%CA%BCIA-au-travail_Mars-2025.pdf', motif: /\bDUERP\b/ },
  { nom: ["Évaluer les facteurs de risques psychosociaux : l'outil RPS-DU (INRS, ED 6403)", 'Assessing psychosocial risk factors: the RPS-DU tool (INRS, ED 6403)'], url: 'https://www.inrs.fr/media.html?refINRS=ED+6403', motif: /risques psychosociaux/i },
  { nom: ['Code du travail, article L. 2312-8 (consultation du comité social et économique)', 'French Labour Code, article L. 2312-8 (works council consultation)'], url: 'https://code.travail.gouv.fr/code-du-travail/l2312-8', motif: /comité social et économique/i },
];

export const referencesCitees = (texte: string) => REFERENCES.filter(({ motif }) => motif.test(texte));
