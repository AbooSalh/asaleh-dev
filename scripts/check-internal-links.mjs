#!/usr/bin/env node
/**
 * Verify every internal link and local asset reference in the built site.
 *
 * Scans HTML start tags (href, src, srcset, poster, action, object data) and
 * CSS url()/@import references in stylesheets, style elements, and style
 * attributes under dist/, then checks that each local target resolves to a
 * built file. External URLs, fragments, and non-fetch schemes are skipped.
 *
 * Usage: node scripts/check-internal-links.mjs [dist-dir]
 */
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import {
  decodeHtmlEntities,
  parseSrcset,
  scanHtml,
} from './lib/html-tags.mjs';

const distDir = path.resolve(process.argv[2] ?? 'dist');
const cwd = process.cwd();

const CSS_URL_RE = /\burl\(\s*(?:"([^"]*)"|'([^']*)'|([^)'"\s]+))\s*\)/gi;
const CSS_IMPORT_RE = /@import\s+(?:"([^"]*)"|'([^']*)')/gi;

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

function isExternalOrSpecial(rawRef) {
  const ref = rawRef.trim();
  if (ref === '' || ref.startsWith('#')) return true;
  // Any URL scheme (http:, https:, mailto:, tel:, data:, javascript: ...) or
  // protocol-relative URL leaves the local static output.
  return /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(ref);
}

function stripQueryAndFragment(rawRef) {
  let ref = rawRef.split('#', 1)[0];
  ref = ref.split('?', 1)[0];
  return ref;
}

function toDistRelative(refPath, baseDirDistRelative) {
  let decoded = refPath;
  try {
    decoded = decodeURIComponent(refPath);
  } catch {
    // Keep malformed percent-encoding as-is so the existence check fails.
  }

  if (decoded.startsWith('/')) {
    return path.posix.normalize(decoded.slice(1));
  }
  if (decoded === '') return baseDirDistRelative;
  return path.posix.normalize(path.posix.join(baseDirDistRelative, decoded));
}

async function isFile(filePath) {
  try {
    return (await stat(filePath)).isFile();
  } catch {
    return false;
  }
}

async function targetExists(distRelative) {
  const normalized = path.posix.normalize(distRelative);
  if (normalized === '' || normalized === '.') {
    return isFile(path.join(distDir, 'index.html'));
  }
  if (normalized.startsWith('../') || normalized === '..') return false;

  const candidates = [];
  if (normalized.endsWith('/')) {
    candidates.push(path.join(distDir, normalized, 'index.html'));
  } else {
    candidates.push(path.join(distDir, normalized));
    // Static directory routes: /route -> dist/route/index.html
    candidates.push(path.join(distDir, normalized, 'index.html'));
    if (!normalized.endsWith('.html')) {
      candidates.push(path.join(distDir, `${normalized}.html`));
    }
  }

  for (const candidate of candidates) {
    const resolved = path.resolve(candidate);
    if (!resolved.startsWith(distDir + path.sep)) continue;
    if (await isFile(resolved)) return true;
  }
  return false;
}

async function checkReference({ sourceFile, rawRef, baseDirDistRelative, kind }) {
  const ref = rawRef.trim();
  if (isExternalOrSpecial(ref)) return { checked: false };

  const pathPart = stripQueryAndFragment(ref);
  if (pathPart === '') return { checked: false };

  const distRelative = toDistRelative(pathPart, baseDirDistRelative);
  const exists = await targetExists(distRelative);
  return {
    checked: true,
    exists,
    sourceFile,
    rawRef: ref,
    kind,
    resolved: distRelative,
  };
}

function stripCssComments(css) {
  let output = '';
  let quote = null;
  let i = 0;
  const length = css.length;

  while (i < length) {
    const ch = css[i];
    if (quote !== null) {
      output += ch;
      if (ch === '\\' && i + 1 < length) {
        output += css[i + 1];
        i += 2;
        continue;
      }
      if (ch === quote) quote = null;
      i += 1;
      continue;
    }

    if (ch === '"' || ch === "'") {
      quote = ch;
      output += ch;
      i += 1;
      continue;
    }

    if (ch === '/' && css[i + 1] === '*') {
      const end = css.indexOf('*/', i + 2);
      if (end === -1) break;
      output += ' ';
      i = end + 2;
      continue;
    }

    output += ch;
    i += 1;
  }

  return output;
}

function extractCssReferences(css) {
  const cleaned = stripCssComments(css);
  const refs = [];
  for (const match of cleaned.matchAll(CSS_URL_RE)) {
    refs.push({ kind: 'css url()', value: match[1] ?? match[2] ?? match[3] ?? '' });
  }
  for (const match of cleaned.matchAll(CSS_IMPORT_RE)) {
    refs.push({ kind: 'css @import', value: match[1] ?? match[2] ?? '' });
  }
  return refs;
}

function extractHtmlReferences(html) {
  const refs = [];
  const pushCssRefs = (css, prefix) => {
    for (const ref of extractCssReferences(css)) {
      refs.push({ kind: `${prefix} ${ref.kind}`, value: ref.value });
    }
  };

  for (const token of scanHtml(html)) {
    if (token.type === 'styleText') {
      pushCssRefs(token.text, 'style element');
      continue;
    }

    const { tagName, attrs } = token;
    const seenAttributes = new Set();
    for (const { name, value } of attrs) {
      // HTML ignores duplicate attributes on the same tag; only the first counts.
      if (seenAttributes.has(name)) continue;
      seenAttributes.add(name);

      if (name === 'style') {
        pushCssRefs(decodeHtmlEntities(value), 'style attribute');
      } else if (name === 'srcset') {
        for (const url of parseSrcset(value)) {
          refs.push({ kind: 'srcset', value: url });
        }
      } else if (
        name === 'href' ||
        name === 'src' ||
        name === 'poster' ||
        name === 'action' ||
        (name === 'data' && tagName === 'object')
      ) {
        refs.push({
          kind: name === 'data' ? 'object data' : name,
          value: decodeHtmlEntities(value),
        });
      }
    }
  }
  return refs;
}

async function main() {
  try {
    if (!(await stat(distDir)).isDirectory()) throw new Error('not a directory');
  } catch {
    console.error(`Internal link check failed: build directory not found at ${distDir}`);
    console.error('Run `pnpm build` first.');
    process.exit(1);
  }

  const htmlFiles = await walk(distDir, '.html');
  const cssFiles = await walk(distDir, '.css');
  const failures = [];
  let checkedCount = 0;
  let skippedCount = 0;

  for (const file of htmlFiles) {
    const html = await readFile(file, 'utf8');
    const relDir = path
      .relative(distDir, path.dirname(file))
      .split(path.sep)
      .join('/');
    const baseDir = relDir === '' ? '' : `${relDir}/`;

    for (const ref of extractHtmlReferences(html)) {
      const result = await checkReference({
        sourceFile: file,
        rawRef: ref.value,
        baseDirDistRelative: baseDir,
        kind: ref.kind,
      });
      if (!result.checked) {
        skippedCount += 1;
        continue;
      }
      checkedCount += 1;
      if (!result.exists) failures.push(result);
    }
  }

  for (const file of cssFiles) {
    const css = await readFile(file, 'utf8');
    const relDir = path
      .relative(distDir, path.dirname(file))
      .split(path.sep)
      .join('/');
    const baseDir = relDir === '' ? '' : `${relDir}/`;

    for (const ref of extractCssReferences(css)) {
      const result = await checkReference({
        sourceFile: file,
        rawRef: ref.value,
        baseDirDistRelative: baseDir,
        kind: ref.kind,
      });
      if (!result.checked) {
        skippedCount += 1;
        continue;
      }
      checkedCount += 1;
      if (!result.exists) failures.push(result);
    }
  }

  const rel = (file) => path.relative(cwd, file) || file;

  if (failures.length > 0) {
    console.error(
      `Internal link check failed: ${failures.length} broken reference(s) out of ${checkedCount} checked.`,
    );
    for (const failure of failures) {
      console.error(
        `  - ${rel(failure.sourceFile)}: ${failure.kind}="${failure.rawRef}" -> missing dist/${failure.resolved}`,
      );
    }
    process.exit(1);
  }

  console.log(
    `Internal link check passed: ${checkedCount} local reference(s) checked across ${htmlFiles.length} HTML file(s) and ${cssFiles.length} CSS file(s); ${skippedCount} external/fragment reference(s) skipped.`,
  );
}

await main();
