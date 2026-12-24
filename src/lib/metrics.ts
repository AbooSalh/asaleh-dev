import rawMetrics from '../data/metrics.json';
import {
  formatMetricValue,
  metricsRegistrySchema,
  type MetricEntry,
  type MetricKind,
} from './schemas/metrics';

export const KNOWN_METRIC_IDS = [
  'pst-users',
  'pst-countries',
  'pst-page-views',
  'pst-funnel-events',
  'pst-search-impressions',
  'pst-indexed-pages',
  'pst-homepage-rank',
  'k6-soak-220-vus',
  'pst-lighthouse-perf',
  'pst-lighthouse-a11y',
  'pst-lighthouse-bp',
  'pst-fcp',
  'pst-cls',
  'gcts-astar-speedup',
  'gcts-astar-node-reduction',
  'gcts-knapsack-gain',
  'gcts-transit-demand',
  'gcts-cache-latency',
  'gcts-algo-latency',
  'ecom-modules',
  'icpc-community-members',
] as const;

export type MetricId = (typeof KNOWN_METRIC_IDS)[number];

const parsedMetrics = metricsRegistrySchema.safeParse(rawMetrics);

if (!parsedMetrics.success) {
  const details = parsedMetrics.error.issues
    .map((issue) => `${issue.path.join('.') || 'metrics'}: ${issue.message}`)
    .join('\n  - ');
  throw new Error(`Invalid src/data/metrics.json:\n  - ${details}`);
}

export const metrics: readonly Readonly<MetricEntry>[] = Object.freeze(
  parsedMetrics.data.map((entry) => Object.freeze({ ...entry })),
);

const metricsMap = new Map<string, Readonly<MetricEntry>>(metrics.map((entry) => [entry.id, entry]));

// Keep the compile-time MetricId union in lockstep with src/data/metrics.json.
const knownSet = new Set<string>(KNOWN_METRIC_IDS);
for (const entry of metrics) {
  if (!knownSet.has(entry.id)) {
    throw new Error(
      `Metric "${entry.id}" exists in src/data/metrics.json but is missing from KNOWN_METRIC_IDS in src/lib/metrics.ts`,
    );
  }
}
for (const id of KNOWN_METRIC_IDS) {
  if (!metricsMap.has(id)) {
    throw new Error(
      `Metric "${id}" is declared in KNOWN_METRIC_IDS in src/lib/metrics.ts but missing from src/data/metrics.json`,
    );
  }
}

export function getAllMetrics(): readonly Readonly<MetricEntry>[] {
  return metrics;
}

export function getMetric(id: MetricId): Readonly<MetricEntry> {
  const metric = metricsMap.get(id);
  if (!metric) {
    throw new Error(`Unknown metric id "${String(id)}" — add it to src/data/metrics.json first.`);
  }
  return metric;
}

export function getMetrics(ids: readonly MetricId[]): readonly Readonly<MetricEntry>[] {
  return ids.map((id) => getMetric(id));
}

export function getMetricsByKind(kind: MetricKind): readonly Readonly<MetricEntry>[] {
  return metrics.filter((entry) => entry.kind === kind);
}

export function getMetricsBySourceSlug(sourceSlug: string): readonly Readonly<MetricEntry>[] {
  return metrics.filter((entry) => entry.sourceSlug === sourceSlug);
}

export { formatMetricValue };
export type { MetricComparator, MetricEntry, MetricKind, MetricSuffix } from './schemas/metrics';
