/** Coupe un texte entre deux mots. */
export const court = (s: string, n: number) => (s.length <= n ? s : `${s.slice(0, n).replace(/[\s,;:(]+\S*$/, '')}…`);

const SITE = 'https://ref-ia.isit-europe.org';
const LICENCE = 'https://creativecommons.org/licenses/by-sa/4.0/deed.';
const INR = { '@type': 'Organization', '@id': 'https://institutnr.org/#organisation', name: 'Institut du Numérique Responsable', alternateName: 'INR', url: 'https://institutnr.org/', logo: `${SITE}/logo-inr.svg`, sameAs: ['https://github.com/Institut-du-Numerique-Responsable'] };

/** Données schema.org : seulement des faits visibles sur le site. */
export function donneesStructurees(p: { chemin: string; titre: string; description: string; langue: 'fr' | 'en'; critere?: { code: string; famille: string; version: string }; faq?: string; glossaire?: string; modifie?: Date }) {
  const url = SITE + p.chemin;
  const en = p.langue === 'en';
  const site = { '@type': 'WebSite', '@id': `${SITE}/#site`, name: 'RIA31', alternateName: 'Référentiel IA éthique et responsable', url: `${SITE}/`, publisher: { '@id': INR['@id'] } };
  const page = {
    '@type': p.critere ? 'TechArticle' : 'WebPage', '@id': url, url, name: p.titre, description: p.description, inLanguage: p.langue,
    license: LICENCE + p.langue, isPartOf: { '@id': site['@id'] }, publisher: { '@id': INR['@id'] }, author: { '@id': INR['@id'] },
    ...(p.modifie && { dateModified: p.modifie.toISOString().slice(0, 10) }),
    ...(p.critere && { headline: court(p.titre, 110), identifier: p.critere.code, articleSection: p.critere.famille }),
  };
  const fil = p.critere && {
    '@type': 'BreadcrumbList',
    itemListElement: [['RIA31', en ? '/en/' : '/'], [en ? 'Criteria' : 'Critères', `${en ? '/en' : ''}/${p.critere.version}/`], [p.critere.code, p.chemin]].map(([name, c], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + c })),
  };
  // Questions et réponses, reprises du texte affiché.
  const faq = p.faq && {
    '@type': 'FAQPage', '@id': `${url}#faq`, inLanguage: p.langue,
    mainEntity: p.faq.split(/^## /m).slice(1).map((bloc) => {
      const [question, ...reponse] = bloc.trim().split('\n');
      return { '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: reponse.join('\n').trim().replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') } };
    }),
  };
  // Termes du glossaire : un titre de niveau 2, puis sa définition.
  const glossaire = p.glossaire && {
    '@type': 'DefinedTermSet', '@id': `${url}#glossaire`, name: p.titre, inLanguage: p.langue,
    hasDefinedTerm: p.glossaire.split(/^## /m).slice(1).map((bloc) => {
      const [terme, ...definition] = bloc.trim().split('\n');
      return { '@type': 'DefinedTerm', name: terme, description: (definition.find((l) => l.trim()) ?? '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') };
    }),
  };
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [INR, site, page, ...(fil ? [fil] : []), ...(faq ? [faq] : []), ...(glossaire ? [glossaire] : [])] }).replaceAll('<', '\\u003c');
}
