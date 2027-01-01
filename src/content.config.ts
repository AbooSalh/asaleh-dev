import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { KNOWN_METRIC_IDS } from './lib/metrics';
import { BLOG_TAGS } from './lib/schemas/blog';
import { READING_KINDS, READING_STATUSES } from './lib/schemas/reading';

const httpsUrlSchema = z
  .url()
  .refine((url) => new URL(url).protocol === 'https:', 'URL must use https://')
  .refine((url) => {
    const host = new URL(url).hostname.toLowerCase().replace(/\.+$/, '');
    return host !== 'abosaleh.site' && !host.endsWith('.abosaleh.site');
  }, 'Retired domain abosaleh.site is forbidden');

const nonEmptyString = z.string().trim().min(1);
const slugSchema = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'slug must be lowercase kebab-case');

const validateCalendarDate = (date: string, ctx: z.RefinementCtx) => {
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
};

const isoDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'date must be YYYY-MM-DD')
  .superRefine(validateCalendarDate);

const dateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}(?:-\d{2})?$/, 'date must be YYYY-MM or YYYY-MM-DD')
  .superRefine(validateCalendarDate);

const systems = defineCollection({
  loader: glob({
    pattern: '*.mdx',
    base: './src/content/systems',
  }),
  schema: z
    .object({
      title: nonEmptyString,
      slug: slugSchema.optional(),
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

const blog = defineCollection({
  loader: glob({
    pattern: '*.mdx',
    base: './src/content/blog',
  }),
  schema: z
    .object({
      title: nonEmptyString,
      slug: slugSchema.optional(),
      description: nonEmptyString,
      publishedAt: isoDateSchema,
      updatedAt: isoDateSchema.optional(),
      tags: z
        .array(z.enum(BLOG_TAGS))
        .min(1)
        .refine((tags) => new Set(tags).size === tags.length, 'tags must be unique'),
      draft: z.boolean().default(false),
    })
    .strict()
    .refine(
      (data) => !data.updatedAt || data.updatedAt >= data.publishedAt,
      {
        message: 'updatedAt must be on or after publishedAt',
        path: ['updatedAt'],
      },
    ),
});

const reading = defineCollection({
  loader: glob({
    pattern: '*.mdx',
    base: './src/content/reading',
  }),
  schema: z
    .object({
      title: nonEmptyString,
      slug: slugSchema.optional(),
      author: nonEmptyString,
      kind: z.enum(READING_KINDS),
      year: z.number().int().min(1950).max(2030),
      status: z.enum(READING_STATUSES),
      topics: z
        .array(nonEmptyString)
        .min(1)
        .refine(
          (topics) => new Set(topics.map((t) => t.toLowerCase())).size === topics.length,
          'topics must be unique',
        ),
      oneLineTakeaway: nonEmptyString,
      sourceUrl: httpsUrlSchema.optional(),
      hasNotes: z.boolean().default(false),
      order: z.number().int().positive().optional(),
    })
    .strict(),
});

export const collections = { systems, blog, reading };
