import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import type { AstroIntegration } from 'astro';

/** Retire du plan du site les pages « noindex » et les redirections : un moteur ne doit pas recevoir deux consignes contraires. Ajoute la date de mise à jour de chaque page. */
export function planDuSite(): AstroIntegration {
  return {
    name: 'plan-du-site',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const plan = new URL('sitemap-0.xml', dir);
        const html = (url: string) => {
          const page = new URL(`.${new URL(url).pathname}index.html`, dir);
          return existsSync(page) ? readFileSync(page, 'utf8') : '';
        };
        const visible = (url: string) => { const h = html(url); return h !== '' && !/<meta name="robots" content="noindex/.test(h); };
        // La date vient des données structurées de la page, elles-mêmes tirées du dernier commit.
        const date = (url: string) => html(url).match(/"dateModified":"([^"]+)"/)?.[1];
        const xml = readFileSync(plan, 'utf8')
          .replace(/<url><loc>(.*?)<\/loc>.*?<\/url>/gs, (bloc, url) => (visible(url) ? bloc.replace('</loc>', date(url) ? `</loc><lastmod>${date(url)}</lastmod>` : '</loc>') : ''))
          .replace(/<xhtml:link [^>]*href="([^"]*)"\/>/g, (lien, url) => (visible(url) ? lien : ''));
        writeFileSync(plan, xml);
      },
    },
  };
}
