import { z } from 'zod';

export const METRIC_KINDS = ['benchmark', 'operational'] as const;
export const METRIC_COMPARATORS = ['<', '<=', '>', '>=', '~'] as const;
export const METRIC_SUFFIXES = ['+'] as const;

const KEBAB_CASE_ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const YEAR_MONTH_RE = /^(\d{4})-(0[1-9]|1[0-2])$/;

export const metricSchema = z
  .object({
    id: z
      .string()
      .regex(KEBAB_CASE_ID_RE, 'Metric id must be lowercase kebab-case (e.g., k6-soak-220-vus)'),
    value: z.number(),
    comparator: z.enum(METRIC_COMPARATORS).optional(),
    suffix: z.enum(METRIC_SUFFIXES).optional(),
    unit: z.string().trim().min(1),
    scope: z.string().trim().min(1),
    kind: z.enum(METRIC_KINDS),
    method: z.string().trim().min(1),
    asOf: z.string().regex(YEAR_MONTH_RE, 'asOf must be YYYY-MM with month 01-12'),
    sourceSlug: z
      .string()
      .regex(KEBAB_CASE_ID_RE, 'sourceSlug must be lowercase kebab-case')
      .optional(),
  })
  .strict();

export const metricsRegistrySchema = z
  .array(metricSchema)
  .min(1, 'Metrics registry must contain at least one verified metric')
  .superRefine((metrics, ctx) => {
    const seen = new Set<string>();
    metrics.forEach((metric, index) => {
      if (seen.has(metric.id)) {
        ctx.addIssue({
          code: 'custom',
          path: [index, 'id'],
          message: `Duplicate metric id "${metric.id}"`,
        });
      }
      seen.add(metric.id);
    });
  });

export type MetricKind = (typeof METRIC_KINDS)[number];
export type MetricComparator = (typeof METRIC_COMPARATORS)[number];
export type MetricSuffix = (typeof METRIC_SUFFIXES)[number];
export type MetricEntry = z.infer<typeof metricSchema>;

const NO_SPACE_UNITS = new Set(['%', 's', '/100']);
const NUMBER_FORMATTER = new Intl.NumberFormat('en-US', {
  maximumSignificantDigits: 21,
});

export function formatMetricValue(metric: Pick<MetricEntry, 'value' | 'comparator' | 'suffix' | 'unit'>): string {
  const prefix = metric.comparator ? `${metric.comparator} ` : '';
  const suffix = metric.suffix ?? '';
  const numeric = `${prefix}${NUMBER_FORMATTER.format(metric.value)}${suffix}`;
  if (NO_SPACE_UNITS.has(metric.unit)) {
    return `${numeric}${metric.unit}`;
  }
  return `${numeric} ${metric.unit}`;
}

/**
 * Returns the UTC Date representing the end of the given YYYY-MM month (last day 23:59:59.999 UTC).
 * Measuring operational freshness from end-of-month avoids false staleness inside the same month.
 */
export function parseAsOfEndOfMonthUtc(asOf: string): Date {
  const match = YEAR_MONTH_RE.exec(asOf);
  if (!match) {
    throw new Error(`Invalid asOf format "${asOf}"; expected YYYY-MM`);
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  // Use setUTCFullYear to avoid Date.UTC remapping years 0000-0099 to 1900-1999.
  // Day 0 of the following month is the last day of `month`.
  const date = new Date(0);
  date.setUTCFullYear(year, month, 0);
  date.setUTCHours(23, 59, 59, 999);
  return date;
}
