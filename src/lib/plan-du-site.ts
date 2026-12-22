import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import type { AstroIntegration } from 'astro';

/** Retire du plan du site les pages « noindex » et les redirections : un moteur ne doit pas recevoir deux consignes contraires. */
export function planDuSite(): AstroIntegration {
  return {
    name: 'plan-du-site',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const plan = new URL('sitemap-0.xml', dir);
        const visible = (url: string) => {
          const page = new URL(`.${new URL(url).pathname}index.html`, dir);
          return existsSync(page) && !/<meta name="robots" content="noindex/.test(readFileSync(page, 'utf8'));
        };
        const xml = readFileSync(plan, 'utf8')
          .replace(/<url><loc>(.*?)<\/loc>.*?<\/url>/gs, (bloc, url) => (visible(url) ? bloc : ''))
          .replace(/<xhtml:link [^>]*href="([^"]*)"\/>/g, (lien, url) => (visible(url) ? lien : ''));
        writeFileSync(plan, xml);
      },
    },
  };
}
