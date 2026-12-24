#!/usr/bin/env node
/**
 * Validate src/data/metrics.json and warn if any operational metric is older than 120 days.
 *
 * Benchmark metrics (`kind: "benchmark"`) are dated point-in-time test results and
 * never trigger staleness warnings. Operational metrics (`kind: "operational"`)
 * represent live/snapshot counts and must be refreshed periodically.
 *
 * Usage:
 *   node scripts/check-metrics-freshness.mjs [metrics-path] [--max-age-days 120] [--now YYYY-MM-DD] [--strict]
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import {
  metricsRegistrySchema,
  parseAsOfEndOfMonthUtc,
} from '../src/lib/schemas/metrics.ts';

const DEFAULT_MAX_AGE_DAYS = 120;
const MS_PER_DAY = 86_400_000;

function parseArgs(argv) {
  const options = {
    metricsPath: path.resolve(process.cwd(), 'src/data/metrics.json'),
    maxAgeDays: DEFAULT_MAX_AGE_DAYS,
    now: new Date(),
    strict: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--strict') {
      options.strict = true;
    } else if (arg === '--max-age-days') {
      const value = Number(argv[i + 1]);
      if (!Number.isFinite(value) || value < 0) {
        throw new Error(`Invalid --max-age-days value: "${argv[i + 1]}"`);
      }
      options.maxAgeDays = value;
      i += 1;
    } else if (arg === '--now') {
      const raw = argv[i + 1];
      const parsedDate = new Date(`${raw}T00:00:00.000Z`);
      if (!raw || Number.isNaN(parsedDate.getTime())) {
        throw new Error(`Invalid --now date "${raw}"; expected YYYY-MM-DD`);
      }
      options.now = parsedDate;
      i += 1;
    } else if (arg === '--help' || arg === '-h') {
      console.log(
        'Usage: node scripts/check-metrics-freshness.mjs [metrics-path] [--max-age-days 120] [--now YYYY-MM-DD] [--strict]',
      );
      process.exit(0);
    } else if (!arg.startsWith('-')) {
      options.metricsPath = path.resolve(process.cwd(), arg);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  return options;
}

function emitWarning(relativePath, message) {
  if (process.env.GITHUB_ACTIONS === 'true') {
    console.log(`::warning file=${relativePath}::${message}`);
  } else {
    console.warn(`WARN [${relativePath}]: ${message}`);
  }
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const relativePath = path.relative(process.cwd(), options.metricsPath) || options.metricsPath;
  const rawText = await readFile(options.metricsPath, 'utf8');

  let rawJson;
  try {
    rawJson = JSON.parse(rawText);
  } catch (error) {
    throw new Error(`Invalid JSON in "${relativePath}": ${error.message}`, { cause: error });
  }

  const parsed = metricsRegistrySchema.safeParse(rawJson);
  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join('.') || 'metrics'}: ${issue.message}`)
      .join('\n  - ');
    throw new Error(`Metrics schema validation failed for "${relativePath}":\n  - ${details}`);
  }

  const metrics = parsed.data;
  const operational = metrics.filter((m) => m.kind === 'operational');
  const benchmarks = metrics.filter((m) => m.kind === 'benchmark');

  const stale = [];
  for (const metric of operational) {
    const asOfEnd = parseAsOfEndOfMonthUtc(metric.asOf);
    const ageDays = Math.floor((options.now.getTime() - asOfEnd.getTime()) / MS_PER_DAY);
    if (ageDays > options.maxAgeDays) {
      stale.push({ metric, ageDays });
      emitWarning(
        relativePath,
        `Operational metric "${metric.id}" (asOf ${metric.asOf}) is ${ageDays} days old (> ${options.maxAgeDays}d). Refresh from personal-os/exports/public-data.json.`,
      );
    }
  }

  console.log(
    `Metrics freshness check: ${metrics.length} total (${operational.length} operational, ${benchmarks.length} benchmark) — ${stale.length} stale operational metric(s) (threshold: ${options.maxAgeDays}d).`,
  );

  if (stale.length > 0 && options.strict) {
    process.exit(1);
  }
}

main().catch((error) => {
  console.error(`check-metrics-freshness failed: ${error.message}`);
  process.exit(1);
});
