import { getCollection } from 'astro:content';
import { FAMILLES, libelle } from '../lib/vocabulaire.ts';

/** Sommaire du référentiel publié en texte brut (convention llms.txt). */
export async function GET({ site }: { site: URL }) {
  const titres = new Map((await getCollection('docs')).map((d) => [d.id, d.data.title]));
  const v1 = (await getCollection('criteres', (c) => c.data.version === 'v1')).sort((a, b) => a.id.localeCompare(b.id, 'fr', { numeric: true }));
  const lien = (chemin: string) => new URL(chemin, site).href;
  const texte = `# RIA31, référentiel IA éthique et responsable

> ${v1.length} critères pour vérifier qu'un service d'IA est éthique et responsable, publiés par le groupe de travail IA de l'Institut du Numérique Responsable (INR).

- Licence des textes : CC BY-SA 4.0
- Contact : gtia (@) institutnr (.) org
- La V2 (82 critères) est publiée et évolue encore. Le groupe de travail ne l'a pas encore validée : ${lien('/v2/')}

## Pages

- [Liste des critères](${lien('/v1/')})
- [Méthode](${lien('/methode/')})
- [Glossaire](${lien('/glossaire/')})
- [Questions fréquentes](${lien('/faq/')})
- [Guide de contribution](${lien('/contribuer/')})
- [Journal des corrections de la V2](${lien('/journal-v2/')})
${FAMILLES.map((f) => `
## ${libelle('familles', f, 'fr')}

${v1.filter((c) => c.data.famille === f).map((c) => `- [${c.data.code}](${lien(`/${c.id}/`)}) : ${titres.get(c.id)}`).join('\n')}
`).join('')}`;
  return new Response(texte, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
