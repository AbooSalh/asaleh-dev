import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { KNOWN_METRIC_IDS } from './lib/metrics';

const httpsUrlSchema = z
  .url()
  .refine((url) => new URL(url).protocol === 'https:', 'URL must use https://')
  .refine((url) => {
    const host = new URL(url).hostname.toLowerCase().replace(/\.+$/, '');
    return host !== 'abosaleh.site' && !host.endsWith('.abosaleh.site');
  }, 'Retired domain abosaleh.site is forbidden');

const nonEmptyString = z.string().trim().min(1);
const dateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}(?:-\d{2})?$/, 'date must be YYYY-MM or YYYY-MM-DD')
  .superRefine((date, ctx) => {
    const month = Number(date.slice(5, 7));
    if (month < 1 || month > 12) {
      ctx.addIssue({
        code: 'custom',
        message: 'Month must be between 01 and 12',
        path: [],
      });
      return;
    }

    if (date.length === 10) {
      const parsed = new Date(`${date}T00:00:00Z`);
      if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) {
        ctx.addIssue({
          code: 'custom',
          message: 'Date must be a valid calendar date',
          path: [],
        });
      }
    }
  });

const systems = defineCollection({
  loader: glob({
    pattern: '*.mdx',
    base: './src/content/systems',
  }),
  schema: z
    .object({
      title: nonEmptyString,
      slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'slug must be lowercase kebab-case').optional(),
      docId: z.string().regex(/^SDD-\d{2}$/, 'docId must match SDD-00'),
      status: z.enum(['Production', 'Academic MVP', 'Infrastructure']),
      date: dateSchema,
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
