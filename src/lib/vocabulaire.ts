export type Langue = 'fr' | 'en';

const LIBELLES = {
  familles: {
    strategie: ['Stratégie', 'Strategy'],
    cadrage: ['Cadrage projet', 'Project scoping'],
    experience: ['Expérience utilisateur', 'User experience'],
    interface: ['Interface utilisateur', 'User interface'],
    socle: ['Socle technologique', 'Technical foundation'],
  },
  themes: {
    utilite: ['Utilité', 'Usefulness'],
    'green-it': ['Green IT', 'Green IT'],
    securite: ['Sécurité', 'Security'],
    explicabilite: ['Explicabilité', 'Explainability'],
    'socio-ethique': ['Socio-éthique', 'Social and ethical'],
    conformite: ['Conformité réglementaire', 'Regulatory compliance'],
    apprentissage: ['Apprentissage', 'Model training'],
  },
  acteurs: {
    dev: ['Développeur', 'Developer'],
    designer: ['Designer', 'Designer'],
    'chef-projet': ['Chef de projet', 'Project manager'],
    'product-owner': ['Product owner', 'Product owner'],
    'product-manager': ['Product manager', 'Product manager'],
    manager: ['Manager', 'Manager'],
    'rse-nr': ['Responsable RSE ou NR', 'CSR or digital sustainability lead'],
    rh: ['Ressources humaines', 'Human resources'],
    dsi: ['DSI, responsable informatique', 'IT manager'],
    'equipe-projet': ['Équipe projet', 'Project team'],
    'data-scientist': ['Data scientist', 'Data scientist'],
    'data-engineer': ['Data engineer', 'Data engineer'],
    cdo: ['Responsable des données (CDO)', 'Chief data officer'],
    rssi: ['Responsable sécurité (RSSI)', 'Information security officer'],
    juridique: ['Juridique', 'Legal'],
    ethique: ['Référent éthique', 'Ethics lead'],
    metier: ['Métier', 'Business team'],
    'referent-ia': ['Référent IA', 'AI lead'],
    'referent-accessibilite': ['Référent accessibilité', 'Accessibility lead'],
  },
  difficultes: { simple: ['Simple', 'Easy'], moyen: ['Moyen', 'Medium'], difficile: ['Difficile', 'Hard'] },
  statuts: {
    brouillon: ['Brouillon', 'Draft'],
    'en-relecture': ['En relecture', 'Under review'],
    publie: ['Publié', 'Published'],
    valide: ['Validé', 'Approved'],
  },
  recurrences: {
    unitaire: ['Une fois', 'Once'],
    'mise-a-jour': ['À chaque mise à jour', 'At each update'],
    periodique: ['Périodique', 'Periodic'],
  },
  impacts: {
    prosperite: ['Prospérité', 'Prosperity'],
    personnes: ['Personnes', 'People'],
    planete: ['Planète', 'Planet'],
  },
  // Textes des icônes officielles de l'ONU.
  odd: {
    1: ["Pas de pauvreté", "No poverty"],
    2: ["Faim « zéro »", "Zero hunger"],
    3: ["Bonne santé et bien-être", "Good health and well-being"],
    4: ["Éducation de qualité", "Quality education"],
    5: ["Égalité entre les sexes", "Gender equality"],
    6: ["Eau propre et assainissement", "Clean water and sanitation"],
    7: ["Énergie propre et d'un coût abordable", "Affordable and clean energy"],
    8: ["Travail décent et croissance économique", "Decent work and economic growth"],
    9: ["Industrie, innovation et infrastructure", "Industry, innovation and infrastructure"],
    10: ["Inégalités réduites", "Reduced inequalities"],
    11: ["Villes et communautés durables", "Sustainable cities and communities"],
    12: ["Consommation et production responsables", "Responsible consumption and production"],
    13: ["Mesures relatives à la lutte contre les changements climatiques", "Climate action"],
    14: ["Vie aquatique", "Life below water"],
    15: ["Vie terrestre", "Life on land"],
    16: ["Paix, justice et institutions efficaces", "Peace, justice and strong institutions"],
    17: ["Partenariats pour la réalisation des objectifs", "Partnerships for the goals"],
  },
} as const;

type Groupe = keyof typeof LIBELLES;
type Cles<G extends Groupe> = [Extract<keyof (typeof LIBELLES)[G], string>, ...Extract<keyof (typeof LIBELLES)[G], string>[]];
const cles = <G extends Groupe>(g: G) => Object.keys(LIBELLES[g]) as Cles<G>;

export const FAMILLES = cles('familles');
export const THEMES = cles('themes');
export const ACTEURS = cles('acteurs');
export const DIFFICULTES = cles('difficultes');
export const STATUTS = cles('statuts');
export const RECURRENCES = cles('recurrences');
export const IMPACTS = cles('impacts');
export const ODD = Object.keys(LIBELLES.odd);

export function libelle(groupe: string, valeur: string, langue: Langue): string {
  const paire = (LIBELLES as unknown as Record<string, Record<string, readonly string[]>>)[groupe]?.[valeur];
  if (!paire) throw new Error(`Libellé inconnu : ${groupe}.${valeur}`);
  return paire[langue === 'en' ? 1 : 0];
}
