/** Documents de référence cités dans les critères. Chaque adresse a été ouverte le 22 décembre 2026, sauf mention contraire. */
interface Reference { nom: readonly [string, string]; url: string; motif: RegExp }

export const REFERENCES: Reference[] = [
  { nom: ["Règlement européen sur l'IA (IA Act)", 'EU AI Act'], url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj/fra', motif: /\b(IA|AI)[ -]Act\b/i },
  { nom: ['Lignes directrices européennes pour une IA digne de confiance (2019)', 'EU ethics guidelines for trustworthy AI (2019)'], url: 'https://digital-strategy.ec.europa.eu/fr/library/ethics-guidelines-trustworthy-ai', motif: /7 éléments essentiels|IA de confiance/i },
  { nom: ['RGPD', 'GDPR'], url: 'https://www.cnil.fr/fr/reglement-europeen-protection-donnees', motif: /\bRGPD\b/ },
  { nom: ["Droits des personnes et IA (CNIL)", 'Data subject rights and AI (CNIL)'], url: 'https://www.cnil.fr/fr/ia-respecter-lexercice-des-droits-des-personnes', motif: /droit à l'oubli/i },
  { nom: ['IA agentique et données personnelles (CNIL et CIANum, 2026)', 'Agentic AI and personal data (CNIL and CIANum, 2026)'], url: 'https://www.cnil.fr/sites/default/files/2026-07/ia-cianum-cnil.pdf', motif: /CIANum/ },
  { nom: ['Règlement européen sur les données (Data Act)', 'EU Data Act'], url: 'https://eur-lex.europa.eu/eli/reg/2023/2854/oj/fra', motif: /\bData Act\b/i },
  { nom: ['Directive CSRD', 'CSRD directive'], url: 'https://eur-lex.europa.eu/eli/dir/2022/2464/oj/fra', motif: /\bCSRD\b/ },
  { nom: ["Directive européenne sur l'accessibilité", 'European Accessibility Act'], url: 'https://eur-lex.europa.eu/eli/dir/2019/882/oj/fra', motif: /directive européenne sur l'accessibilité/i },
  { nom: ['RGESN 2024', 'RGESN 2024'], url: 'https://ecoresponsable.numerique.gouv.fr/publications/referentiel-general-ecoconception/', motif: /\bRGESN\b/ },
  { nom: ['AFNOR SPEC 2314, IA frugale', 'AFNOR SPEC 2314, frugal AI'], url: 'https://www.boutique.afnor.org/fr-fr/norme/afnor-spec-2314/referentiel-general-pour-lia-frugale-mesurer-et-reduire-limpact-environneme/fa208976/421140', motif: /AFNOR SPEC/i },
  { nom: ['RGAA', 'RGAA'], url: 'https://accessibilite.numerique.gouv.fr/', motif: /\bRGAA\b/ },
  { nom: ['WCAG 2.1', 'WCAG 2.1'], url: 'https://www.w3.org/Translations/WCAG21-fr/', motif: /\bWCAG\b/ },
  { nom: ['SecNumCloud (ANSSI)', 'SecNumCloud (ANSSI)'], url: 'https://cyber.gouv.fr/enjeux-technologiques/cloud/', motif: /\bSecNumCloud\b/i },
  // Le site du CCNE ne répondait pas le 22 décembre 2026 : adresse trouvée par un moteur de recherche, contenu non relu.
  { nom: ['Avis n° 7 du CNPEN', 'CNPEN opinion no. 7'], url: 'https://www.ccne-ethique.fr/sites/default/files/2023-09/CNPEN_avis7_06_09_2023_web-rs2.pdf', motif: /\bCNPEN\b/ },
  { nom: ["Objectifs de développement durable de l'ONU", 'UN Sustainable Development Goals'], url: 'https://www.un.org/sustainabledevelopment/fr/objectifs-de-developpement-durable/', motif: /\bODDs?\b/ },
  { nom: ['Adversarial Robustness Toolbox', 'Adversarial Robustness Toolbox'], url: 'https://github.com/Trusted-AI/adversarial-robustness-toolbox', motif: /\bART \(/ },
  { nom: ["Charte IA responsable de l'INR", 'INR responsible AI charter'], url: 'https://charter.isit-europe.org/', motif: /INR met à disposition.*charte/ },
  { nom: ["MOOC de l'INR", 'INR online courses'], url: 'https://www.academie-nr.org/', motif: /MOOC INR/ },
];

export const referencesCitees = (texte: string) => REFERENCES.filter(({ motif }) => motif.test(texte));
