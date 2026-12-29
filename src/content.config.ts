import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { ACTEURS, DIFFICULTES, FAMILLES, IMPACTS, RECURRENCES, STATUTS, THEMES } from './lib/vocabulaire.ts';

const critereSchema = z.strictObject({
  code: z.string().regex(/^(STR|CAD|UX|FRT|BCK)-\d+\.\d{2}([.-]\d+)?$/),
  version: z.enum(['v1', 'v2']),
  famille: z.enum(FAMILLES),
  recommandation: z.string().regex(/^[A-Z]+-\d+$/),
  statut: z.enum(STATUTS),
  themes: z.array(z.enum(THEMES)),
  difficulte: z.enum(DIFFICULTES).optional(),
  recurrence: z.enum(RECURRENCES).optional(),
  acteurs: z.array(z.enum(ACTEURS)),
  odd: z.array(z.number().int().min(1).max(17)),
  impacts: z.array(z.enum(IMPACTS)),
  ia_act: z.boolean().optional(),
  afnor_spec: z.string().optional(),
  /** Fiches de la V1 dont ce critère reprend tout ou partie. */
  issu_de_v1: z.array(z.string()).optional(),
  revue: z.coerce.date().optional(),
});

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema({ extend: z.object({ traduction: z.enum(['a-relire', 'validee']).optional() }) }) }),
  criteres: defineCollection({ loader: glob({ pattern: '**/*.yaml', base: './src/content/criteres' }), schema: critereSchema }),
};
