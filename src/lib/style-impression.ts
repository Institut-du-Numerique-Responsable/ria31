import { globSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';

/** Place la feuille d'impression (3 Ko) dans la page : une requête de moins. */
export function styleImpression(): AstroIntegration {
  return {
    name: 'style-impression',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const racine = fileURLToPath(dir);
        for (const f of globSync('**/*.html', { cwd: racine })) {
          const page = readFileSync(racine + f, 'utf8');
          const sortie = page.replace(/<link rel="stylesheet" href="\/([^"]+)" media="print">/, (_, css) => `<style media="print">${readFileSync(racine + css, 'utf8')}</style>`);
          if (sortie !== page) writeFileSync(racine + f, sortie);
        }
      },
    },
  };
}
