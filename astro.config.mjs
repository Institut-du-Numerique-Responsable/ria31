import { defineConfig, passthroughImageService } from 'astro/config';
import starlight from '@astrojs/starlight';
import { SITE_MATOMO, scriptMesure } from './src/lib/mesure.ts';
import { planDuSite } from './src/lib/plan-du-site.ts';
import { styleImpression } from './src/lib/style-impression.ts';

export default defineConfig({
  site: 'https://ref-ia.isit-europe.org',
  image: { service: passthroughImageService() },
  // Adresse du PDF de l'ancien site.
  redirects: { '/data/method_FR.pdf': '/methode/' },
  integrations: [
    starlight({
      title: 'RIA31',
      description: "Référentiel IA éthique et responsable de l'Institut du Numérique Responsable",
      defaultLocale: 'root',
      locales: {
        root: { label: 'Français', lang: 'fr' },
        en: { label: 'English', lang: 'en' },
      },
      editLink: { baseUrl: 'https://github.com/Institut-du-Numerique-Responsable/ria31/edit/main/' },
      head: [
        // Le thème a un mode clair et un mode sombre : le navigateur le sait avant de lire le CSS.
        { tag: 'meta', attrs: { name: 'color-scheme', content: 'light dark' } },
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://ref-ia.isit-europe.org/partage.png' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: "RIA31, référentiel IA éthique et responsable de l'INR" } },
        ...(SITE_MATOMO ? [{ tag: 'script', content: scriptMesure(SITE_MATOMO) }] : []),
      ],
      pagination: false,
      // Date du dernier commit de chaque page, affichée en pied de page et donnée aux moteurs.
      lastUpdated: true,
      customCss: ['./src/styles/ria.css'],
      routeMiddleware: './src/routeData.ts',
      components: {
        Footer: './src/components/Footer.astro',
        PageTitle: './src/components/PageTitle.astro',
        SiteTitle: './src/components/SiteTitle.astro',
      },
      sidebar: [
        { label: 'Accueil', translations: { en: 'Home' }, link: '/' },
        { label: 'Critères de la V2', translations: { en: 'V2 criteria' }, slug: 'v2' },
        { label: 'Journal de la V2', translations: { en: 'V2 change log' }, slug: 'journal-v2' },
        { label: 'Version 1 (historique)', translations: { en: 'Version 1 (history)' }, slug: 'v1' },
        { label: 'Méthode', translations: { en: 'Method' }, slug: 'methode' },
        { label: 'Glossaire', translations: { en: 'Glossary' }, slug: 'glossaire' },
        { label: 'Questions fréquentes', translations: { en: 'FAQ' }, slug: 'faq' },
        { label: 'Contribuer', translations: { en: 'Contribute' }, slug: 'contribuer' },
      ],
    }),
    planDuSite(),
    styleImpression(),
  ],
});
