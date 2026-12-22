import type { FAMILLES } from './vocabulaire.ts';

const FAMILLES_V1: Record<string, (typeof FAMILLES)[number]> = {
  STRATEGIE: 'strategie',
  CADRAGE_PROJET: 'cadrage',
  EXPERIENCE_UTILISATEUR: 'experience',
  INTERFACE_UTILISATEUR: 'interface',
  SOCLE_TECHNOLOGIQUE: 'socle',
};

/** Adresse actuelle d'un lien de l'ancien site (`?id=`, `?famille=&reco=`), ou rien si le lien est inconnu. */
export function nouvelleAdresse(p: URLSearchParams, fiches: readonly string[]): string | undefined {
  const base = p.get('lang') === 'EN' ? '/en/v1/' : '/v1/';
  const id = p.get('id')?.trim().toLowerCase().replace(/[._]/g, '-');
  if (id && fiches.includes(id)) return `${base}${id}/`;
  const reco = p.get('reco')?.trim().toLowerCase();
  if (reco && fiches.some((f) => f.startsWith(`${reco}-`))) return `${base}#${reco}`;
  const famille = FAMILLES_V1[p.get('famille')?.trim().toUpperCase().replace(/ /g, '_') ?? ''];
  return famille && `${base}?famille=${famille}`;
}
