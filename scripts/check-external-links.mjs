#!/usr/bin/env node
/**
 * Advisory external URL and live-demo check for outbound links in dist/.
 *
 * Extracts absolute http(s) anchors from built HTML, skips links back to the
 * site's own origin, and verifies each unique URL answers with HTTP 2xx.
 * Uses HEAD first, then falls back to GET for servers that reject HEAD.
 *
 * This script is intentionally run on a schedule / workflow_dispatch (not as
 * a required PR check) so third-party downtime never blocks unrelated PRs.
 *
 * Usage: node scripts/check-external-links.mjs [--dist dist] [--origin https://asaleh.dev]
 */
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { decodeHtmlEntities, scanHtml } from './lib/html-tags.mjs';

const USER_AGENT = 'asaleh-dev-link-check/1.0 (+https://asaleh.dev)';
const TIMEOUT_MS = 15_000;
const CONCURRENCY = 4;

const options = { dist: 'dist', origin: 'https://asaleh.dev' };
const args = process.argv.slice(2);
for (let index = 0; index < args.length; index += 1) {
  const arg = args[index];
  if (arg === '--dist' && args[index + 1]) {
    options.dist = args[(index += 1)];
  } else if (arg.startsWith('--dist=')) {
    options.dist = arg.slice('--dist='.length);
  } else if (arg === '--origin' && args[index + 1]) {
    options.origin = args[(index += 1)];
  } else if (arg.startsWith('--origin=')) {
    options.origin = arg.slice('--origin='.length);
  }
}

const distDir = path.resolve(options.dist);
const cwd = process.cwd();
const siteOrigin = new URL(options.origin).origin;

async function walk(dir, extension) {
  const files = [];
  const entries = await readdir(dir, { withFileTypes: true });
  entries.sort((a, b) => a.name.localeCompare(b.name));

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(fullPath, extension)));
    } else if (entry.isFile() && fullPath.endsWith(extension)) {
      files.push(fullPath);
    }
  }
  return files;
}

async function collectExternalLinks(htmlFiles) {
  const links = new Map();

  for (const file of htmlFiles) {
    const html = await readFile(file, 'utf8');
    for (const token of scanHtml(html)) {
      if (token.type !== 'startTag' || token.tagName !== 'a') continue;

      // HTML ignores later duplicate attributes, so only the first href counts.
      const hrefAttr = token.attrs.find((attr) => attr.name === 'href');
      if (!hrefAttr) continue;

      const raw = decodeHtmlEntities(hrefAttr.value).trim();
      if (!/^https?:\/\//i.test(raw)) continue;

      let url;
      try {
        url = new URL(raw);
      } catch {
        continue;
      }
      if (url.origin === siteOrigin) continue;

      // HTTP requests never send the fragment, so dedupe on the URL without it.
      url.hash = '';
      const key = url.toString();
      if (!links.has(key)) links.set(key, new Set());
      links.get(key).add(path.relative(cwd, file) || file);
    }
  }

  return links;
}

async function request(url, method) {
  const response = await fetch(url, {
    method,
    redirect: 'follow',
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: {
      'user-agent': USER_AGENT,
      accept: 'text/html,application/xhtml+xml,application/json,*/*;q=0.8',
    },
  });

  if (method === 'GET') {
    try {
      await response.body?.cancel();
    } catch {
      // Ignore body cancellation errors; the status code is what matters.
    }
  }

  return {
    status: response.status,
    ok: response.ok,
    finalUrl: response.url,
  };
}

function describeError(error) {
  if (error?.name === 'TimeoutError') return `timed out after ${TIMEOUT_MS / 1000}s`;
  const code = error?.cause?.code ?? error?.code;
  return code ? `${code}: ${error.message}` : String(error?.message ?? error);
}

async function probe(url) {
  let headResult = null;
  let headError = null;

  try {
    headResult = await request(url, 'HEAD');
  } catch (error) {
    headError = error;
  }

  if (headResult?.ok) {
    return { ok: true, method: 'HEAD', ...headResult };
  }

  // Servers often reject HEAD (403/405/501 or a dropped connection) while
  // answering GET normally, so fall back to a GET before reporting failure.
  const shouldTryGet =
    headError !== null ||
    [401, 403, 405, 406, 501].includes(headResult.status);

  if (!shouldTryGet) {
    return { ok: false, method: 'HEAD', ...headResult };
  }

  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      const getResult = await request(url, 'GET');
      if (getResult.ok || getResult.status < 500) {
        return { ok: getResult.ok, method: 'GET', ...getResult };
      }
      if (attempt === 2) {
        return { ok: false, method: 'GET', ...getResult };
      }
    } catch (error) {
      if (attempt === 2) {
        return {
          ok: false,
          method: 'GET',
          status: null,
          error: describeError(error),
        };
      }
    }
  }

  return { ok: false, method: 'GET', status: null, error: 'unknown failure' };
}

async function main() {
  try {
    if (!(await stat(distDir)).isDirectory()) throw new Error('not a directory');
  } catch {
    console.error(`External link check failed: build directory not found at ${distDir}`);
    console.error('Run `pnpm build` first.');
    process.exit(1);
  }

  const htmlFiles = await walk(distDir, '.html');
  const links = await collectExternalLinks(htmlFiles);
  const entries = [...links.entries()];

  if (entries.length === 0) {
    console.log(
      `External link check: no outbound HTTP(S) anchor links found in ${htmlFiles.length} HTML file(s); nothing to check.`,
    );
    return;
  }

  const results = new Array(entries.length);
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < entries.length) {
      const index = nextIndex;
      nextIndex += 1;
      const [url, sources] = entries[index];
      results[index] = { url, sources: [...sources], ...(await probe(url)) };
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(CONCURRENCY, entries.length) }, () => worker()),
  );

  const failures = results.filter((result) => !result.ok);

  for (const result of results) {
    const status = result.status ?? 'ERR';
    const label = result.ok ? 'OK  ' : 'FAIL';
    const detail = result.error ? ` (${result.error})` : '';
    const redirect = result.finalUrl && result.finalUrl !== result.url ? ` -> ${result.finalUrl}` : '';
    console.log(`${label} ${String(status).padEnd(3)} ${result.method} ${result.url}${redirect}${detail}`);
  }

  if (failures.length > 0) {
    console.error(
      `\nExternal link check failed: ${failures.length} of ${results.length} outbound URL(s) did not return HTTP 2xx.`,
    );
    for (const failure of failures) {
      console.error(`  - ${failure.url} (linked from ${failure.sources.join(', ')})`);
    }
    process.exit(1);
  }

  console.log(
    `\nExternal link check passed: ${results.length} outbound URL(s) returned HTTP 2xx.`,
  );
}

await main();
