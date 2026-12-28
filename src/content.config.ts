import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { KNOWN_METRIC_IDS } from './lib/metrics';

const RETIRED_DOMAIN_PATTERN = /(?:^|\.)abosaleh\.site(?:$|[/:])/i;

const httpsUrlSchema = z
  .url()
  .refine((url) => url.startsWith('https://'), 'URL must use https://')
  .refine((url) => !RETIRED_DOMAIN_PATTERN.test(url), 'Retired domain abosaleh.site is forbidden');

const nonEmptyString = z.string().trim().min(1);

const systems = defineCollection({
  loader: glob({
    pattern: '**/*.mdx',
    base: './src/content/systems',
  }),
  schema: z
    .object({
      title: nonEmptyString,
      docId: z.string().regex(/^SDD-\d{2}$/, 'docId must match SDD-00'),
      status: z.enum(['Production', 'Academic MVP', 'Infrastructure']),
      date: z.string().regex(/^\d{4}-\d{2}(?:-\d{2})?$/, 'date must be YYYY-MM or YYYY-MM-DD'),
      role: nonEmptyString,
      stack: z.array(z.string().trim().min(1)).min(1),
      summary: nonEmptyString,
      liveUrl: httpsUrlSchema.optional(),
      repoUrl: httpsUrlSchema.optional(),
      metricIds: z.array(z.enum(KNOWN_METRIC_IDS)).default([]),
      featured: z.boolean().default(false),
      order: z.number().int().positive(),
    })
    .strict(),
});

export const collections = { systems };
