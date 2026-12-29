import { getCollection } from 'astro:content';
import { FAMILLES, libelle } from '../lib/vocabulaire.ts';

/** Sommaire de la V2 en texte brut (convention llms.txt). */
export async function GET({ site }: { site: URL }) {
  const titres = new Map((await getCollection('docs')).map((d) => [d.id, d.data.title]));
  const v2 = (await getCollection('criteres', (c) => c.data.version === 'v2')).sort((a, b) => a.id.localeCompare(b.id, 'fr', { numeric: true }));
  const lien = (chemin: string) => new URL(chemin, site).href;
  const texte = `# RIA31, référentiel IA éthique et responsable

> ${v2.length} critères pour vérifier qu'un service d'IA est éthique et responsable, publiés par le groupe de travail IA de l'Institut du Numérique Responsable (INR).

- Licence des textes : CC BY-SA 4.0
- Contact : gtia (@) institutnr (.) org
- Ce sommaire liste la V2. Elle évolue encore : le groupe de travail ne l'a pas encore validée.
- Les fiches de la V2 existent en anglais, en traduction à relire : ${lien('/en/v2/')}
- La V1 (41 critères) reste en ligne pour l'historique : ${lien('/v1/')}

## Pages

- [Liste des critères](${lien('/v2/')})
- [Méthode](${lien('/methode/')})
- [Glossaire](${lien('/glossaire/')})
- [Questions fréquentes](${lien('/faq/')})
- [Guide de contribution](${lien('/contribuer/')})
- [Journal des corrections de la V2](${lien('/journal-v2/')})
${FAMILLES.map((f) => `
## ${libelle('familles', f, 'fr')}

${v2.filter((c) => c.data.famille === f).map((c) => `- [${c.data.code}](${lien(`/${c.id}/`)}) : ${titres.get(c.id)}`).join('\n')}
`).join('')}`;
  return new Response(texte, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
