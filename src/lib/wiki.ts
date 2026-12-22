/** Fiches du Wiki du numérique responsable de l'INR sur les sujets cités dans les critères. Les termes du glossaire ont leur lien dans le glossaire. */
interface Fiche { titre: string; motif: RegExp }

export const FICHES: Fiche[] = [
  { titre: 'Accessibilité Numérique', motif: /accessibilité numérique|\bRGAA\b/i },
  { titre: 'Agent intelligent', motif: /\bagents? (d['’])?IA\b/i },
  { titre: 'Biais algorithmique', motif: /\bbiais(?!\p{L})/iu },
  { titre: "Données d'entraînement", motif: /données d['’]entra[iî]nement/i },
  { titre: 'Dette technique', motif: /dette technique/i },
  { titre: 'Donnée personnelle', motif: /données personnelles/i },
  { titre: 'Ecoconception', motif: /éco-?conception/i },
  { titre: 'Explicabilité', motif: /explicabilité/i },
  { titre: 'IA générative', motif: /\bIA g[ée]n[ée]rative/i },
  { titre: 'Large Language Model', motif: /\bLLM\b/ },
  { titre: 'Obsolescence Programmée', motif: /obsolescence/i },
  { titre: 'Retrieval-Augmented Generation', motif: /\bRAG\b/ },
  { titre: 'Règlement Général sur la Protection des Données', motif: /\bRGPD\b/ },
  { titre: 'Réversibilité', motif: /réversibilité/i },
  { titre: 'Small Language Model', motif: /\bSLM\b|petits? modèles?/i },
  { titre: 'Souveraineté numérique', motif: /souveraineté/i },
  { titre: 'Transparence', motif: /transparence/i },
];

export const adresseWiki = (titre: string) => `https://fr.wiki.isit-europe.org/nr/${encodeURIComponent(titre.replaceAll(' ', '_'))}`;
export const fichesCitees = (texte: string) => FICHES.filter(({ motif }) => motif.test(texte));
