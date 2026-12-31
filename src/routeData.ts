import { getCollection } from 'astro:content';
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { court, donneesStructurees } from './lib/seo.ts';
import { libelle } from './lib/vocabulaire.ts';

/** Fiche d'un critère : menu limité à sa famille, liens vers les critères voisins, pas de sommaire. */
export const onRequest = defineRouteMiddleware(async (context) => {
  const route = context.locals.starlightRoute;
  const en = route.locale === 'en';
  const id = route.id.replace(/^en\//, '');
  // Brouillons et pages non traduites : hors des moteurs de recherche.
  // La liste anglaise de la V1 affiche encore les questions en français.
  const brouillon = (await getCollection('criteres')).some((c) => c.id === id && c.data.statut === 'brouillon');
  const masquee = brouillon || route.isFallback || (en && id === 'v1');
  if (masquee) {
    route.head.push({ tag: 'meta', attrs: { name: 'robots', content: 'noindex, follow' }, content: '' });
  }
  const titres = new Map((await getCollection('docs')).map((d) => [d.id, d.data.title]));
  // Pas de lien hreflang vers une page anglaise qui affiche le texte français.
  const accueil = id === '' || id === 'index' || id === 'en';
  if (!accueil && (id === 'v1' || !titres.has(`en/${id}`))) route.head = route.head.filter(({ attrs }) => !attrs?.hreflang);
  // Copie : la balise vient de la configuration, commune à toutes les pages.
  if (en) route.head = route.head.map((b) => (b.attrs?.property === 'og:image:alt' ? { ...b, attrs: { ...b.attrs, content: 'RIA31, the ethical and responsible AI framework of the INR' } } : b));
  const decrire = (titre: string, description: string, critere?: { code: string; famille: string; version: string }) => {
    for (const { attrs } of route.head) {
      if (attrs?.name === 'description' || attrs?.property === 'og:description') attrs.content = court(description, 155);
    }
    if (!masquee) {
      const donnees = donneesStructurees({ chemin: context.url.pathname.replace(/\/?$/, '/'), titre, description, langue: en ? 'en' : 'fr', critere, faq: id === 'faq' ? route.entry.body : undefined, glossaire: id === 'glossaire' ? route.entry.body : undefined, modifie: route.lastUpdated });
      route.head.push({ tag: 'script', attrs: { type: 'application/ld+json' }, content: donnees });
    }
  };
  const version = id.match(/^(v[12])\/./)?.[1];
  if (!version) {
    const { title, description } = route.entry.data;
    if (id !== '404') decrire(title, description ?? title);
    return;
  }

  const tous = (await getCollection('criteres', (c) => c.data.version === version))
    .sort((a, b) => a.id.localeCompare(b.id, 'fr', { numeric: true }));
  const ordre = ['strategie', 'cadrage', 'experience', 'interface', 'socle'];
  tous.sort((a, b) => ordre.indexOf(a.data.famille) - ordre.indexOf(b.data.famille));
  const i = tous.findIndex((c) => c.id === id);
  if (i < 0) throw new Error(`Données manquantes pour ${id}`);
  const lien = (c: (typeof tous)[number], n = 52) => ({
    type: 'link' as const,
    label: `${c.data.code} ${court((en && titres.get(`en/${c.id}`)) || titres.get(c.id) || '', n)}`,
    href: `${en ? '/en' : ''}/${c.id}/`,
    isCurrent: c.id === id,
    badge: undefined,
    attrs: {},
  });
  // Description propre à chaque critère, pour les moteurs de recherche et les partages.
  const famille = libelle('familles', tous[i].data.famille, en ? 'en' : 'fr');
  const question = (en && titres.get(`en/${id}`)) || titres.get(id);
  const code = `${tous[i].data.code}${version === 'v2' ? ' (V2)' : ''}`;
  const description = `${en ? 'Criterion' : 'Critère'} ${code}, ${famille}${en ? ':' : ' :'} ${question}`;
  const titre = route.head.find(({ tag }) => tag === 'title');
  if (titre) titre.content = `${code}${en ? ':' : ' :'} ${court(question ?? '', version === 'v2' ? 36 : 42)} | RIA31`;
  decrire(question ?? '', description, { code: tous[i].data.code, famille, version });
  route.toc = undefined;
  route.pagination = { prev: tous[i - 1] && lien(tous[i - 1], 70), next: tous[i + 1] && lien(tous[i + 1], 70) };
  route.sidebar = [
    ...route.sidebar,
    {
      type: 'group',
      label: libelle('familles', tous[i].data.famille, en ? 'en' : 'fr'),
      entries: tous.filter((c) => c.data.famille === tous[i].data.famille).map((c) => lien(c)),
      collapsed: false,
      badge: undefined,
    },
  ];
});
