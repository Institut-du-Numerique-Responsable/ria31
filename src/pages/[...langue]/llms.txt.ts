import { getCollection } from 'astro:content';
import { FAMILLES, libelle, type Langue } from '../../lib/vocabulaire.ts';

/** `/llms.txt` en français, `/en/llms.txt` en anglais. */
export const getStaticPaths = () => [{ params: { langue: undefined } }, { params: { langue: 'en' } }];

/** Sommaire de la V2 en texte brut (convention llms.txt). */
export async function GET({ site, params }: { site: URL; params: { langue?: string } }) {
  const langue: Langue = params.langue === 'en' ? 'en' : 'fr';
  const en = langue === 'en';
  const titres = new Map((await getCollection('docs')).map((d) => [d.id, d.data.title]));
  const v2 = (await getCollection('criteres', (c) => c.data.version === 'v2')).sort((a, b) => a.id.localeCompare(b.id, 'fr', { numeric: true }));
  const lien = (chemin: string) => new URL(chemin, site).href;
  const entete = en ? `# RIA31, ethical and responsible AI framework

> ${v2.length} criteria to check that an AI service is ethical and responsible, published by the AI working group of the Institut du Numérique Responsable (INR).

- Licence of the texts: CC BY-SA 4.0
- Contact: gtia (@) institutnr (.) org
- This summary lists V2. It is still changing: the working group has not approved it yet.
- Draft translation: a native English speaker has not reviewed it yet. The French text is the reference: ${lien('/llms.txt')}
- V1 (41 criteria, in French) stays online for the record: ${lien('/v1/')}

## Pages

- [List of criteria](${lien('/en/v2/')})
- [Method (in French)](${lien('/methode/')})
- [Glossary (in French)](${lien('/glossaire/')})
- [FAQ (in French)](${lien('/faq/')})
- [Contribution guide (in French)](${lien('/contribuer/')})
- [V2 change log (in French)](${lien('/journal-v2/')})` : `# RIA31, référentiel IA éthique et responsable

> ${v2.length} critères pour vérifier qu'un service d'IA est éthique et responsable, publiés par le groupe de travail IA de l'Institut du Numérique Responsable (INR).

- Licence des textes : CC BY-SA 4.0
- Contact : gtia (@) institutnr (.) org
- Ce sommaire liste la V2. Elle évolue encore : le groupe de travail ne l'a pas encore validée.
- Les fiches de la V2 existent en anglais, en traduction à relire : ${lien('/en/llms.txt')}
- La V1 (41 critères) reste en ligne pour l'historique : ${lien('/v1/')}

## Pages

- [Liste des critères](${lien('/v2/')})
- [Méthode](${lien('/methode/')})
- [Glossaire](${lien('/glossaire/')})
- [Questions fréquentes](${lien('/faq/')})
- [Guide de contribution](${lien('/contribuer/')})
- [Journal des corrections de la V2](${lien('/journal-v2/')})`;
  const texte = `${entete}
${FAMILLES.map((f) => `
## ${libelle('familles', f, langue)}

${v2.filter((c) => c.data.famille === f).map((c) => `- [${c.data.code}](${lien(`${en ? '/en' : ''}/${c.id}/`)})${en ? ':' : ' :'} ${titres.get(`${en ? 'en/' : ''}${c.id}`)}`).join('\n')}
`).join('')}`;
  return new Response(texte, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
