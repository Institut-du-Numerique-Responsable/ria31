import { ACTEURS, DIFFICULTES, FAMILLES, ODD, STATUTS, THEMES } from './vocabulaire.ts';

export const VALEURS = {
  famille: FAMILLES,
  theme: THEMES,
  acteur: ACTEURS,
  difficulte: DIFFICULTES,
  statut: STATUTS,
  odd: ODD,
} as const;
export type Cle = keyof typeof VALEURS;
export type Filtres = Partial<Record<Cle, string[]>>;
/** Valeurs d'un critère pour chaque filtre ; une liste vide signifie « non renseigné ». */
export type Critere = Record<Cle, string[]>;
export const CLES = Object.keys(VALEURS) as Cle[];

export function lireFiltres(adresse: URLSearchParams): Filtres {
  const f: Filtres = {};
  for (const cle of CLES) {
    const connues = adresse.getAll(cle).filter((v) => (VALEURS[cle] as readonly string[]).includes(v));
    if (connues.length) f[cle] = [...new Set(connues)];
  }
  return f;
}

export function ecrireFiltres(f: Filtres): URLSearchParams {
  const p = new URLSearchParams();
  for (const cle of CLES) for (const v of f[cle] ?? []) p.append(cle, v);
  return p;
}

export function correspond(c: Critere, f: Filtres): boolean {
  return CLES.every((cle) => !f[cle]?.length || f[cle].some((v) => c[cle].includes(v)));
}
