#!/usr/bin/env node
/**
 * Sync sanitized public profile data from personal-os into src/data/profile.json.
 *
 * Resolution order for source file:
 *   1. --source <path>
 *   2. PERSONAL_OS_PATH env var (either personal-os repo root or direct JSON path)
 *   3. ../personal-os/exports/public-data.json
 *
 * Strips disallowed/unknown PII keys via strict allowlisting, validates against
 * the shared Zod profile schema (including phone/private-email/domain checks),
 * and writes deterministic 2-space JSON.
 *
 * Usage:
 *   node scripts/sync-from-personal-os.mjs [--source <path>] [--out <path>] [--check]
 */
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import {
  DISALLOWED_PII_KEYS,
  findDisallowedPiiIssues,
  profileSchema,
} from '../src/lib/schemas/profile.ts';

function parseArgs(argv) {
  const options = {
    source: null,
    out: path.resolve(process.cwd(), 'src/data/profile.json'),
    check: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--check') {
      options.check = true;
    } else if (arg === '--source') {
      const value = argv[i + 1];
      if (!value) {
        throw new Error('Missing value for --source');
      }
      options.source = value;
      i += 1;
    } else if (arg === '--out') {
      const value = argv[i + 1];
      if (!value) {
        throw new Error('Missing value for --out');
      }
      options.out = path.resolve(process.cwd(), value);
      i += 1;
    } else if (arg === '--help' || arg === '-h') {
      console.log(
        'Usage: node scripts/sync-from-personal-os.mjs [--source <path>] [--out <path>] [--check]',
      );
      process.exit(0);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  return options;
}

async function resolveSourcePath(explicitSource) {
  const rawCandidate =
    explicitSource ??
    process.env.PERSONAL_OS_PATH ??
    path.resolve(process.cwd(), '../personal-os/exports/public-data.json');

  const resolved = path.resolve(process.cwd(), rawCandidate);
  let info;
  try {
    info = await stat(resolved);
  } catch {
    throw new Error(
      `Could not find personal-os export at "${resolved}". Set PERSONAL_OS_PATH or pass --source <path>.`,
    );
  }

  if (info.isDirectory()) {
    const nested = path.join(resolved, 'exports', 'public-data.json');
    try {
      await stat(nested);
    } catch {
      throw new Error(`Directory "${resolved}" does not contain exports/public-data.json.`);
    }
    return nested;
  }

  return resolved;
}

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function pickAllowed(obj, allowedKeys, contextPath, stripped, omittedKeys = []) {
  if (!isPlainObject(obj)) return obj;
  const result = {};
  for (const key of Object.keys(obj)) {
    if (allowedKeys.includes(key)) {
      result[key] = obj[key];
    } else if (!omittedKeys.includes(key)) {
      const tag = DISALLOWED_PII_KEYS.has(key) ? ' (disallowed PII)' : ' (unknown)';
      stripped.push(`${contextPath}.${key}${tag}`);
    }
  }
  return result;
}

/**
 * Allowlist-sanitizes an upstream export so stray PII fields are stripped
 * deterministically before strict Zod validation runs.
 */
function sanitizeUpstreamData(raw) {
  const stripped = [];
  if (!isPlainObject(raw)) {
    return { sanitized: raw, stripped };
  }

  const root = pickAllowed(
    raw,
    [
      'schemaVersion',
      'generatedAt',
      'visibility',
      'basics',
      'education',
      'skills',
      'experience',
      'projects',
      'leadership',
      'certifications',
    ],
    'profile',
    stripped,
  );

  if (isPlainObject(root.basics)) {
    root.basics = pickAllowed(
      root.basics,
      ['name', 'headline', 'email', 'location', 'links'],
      'profile.basics',
      stripped,
    );
    if (isPlainObject(root.basics.links)) {
      root.basics.links = pickAllowed(
        root.basics.links,
        ['website', 'github', 'linkedin', 'leetcode'],
        'profile.basics.links',
        stripped,
      );
    }
  }

  if (isPlainObject(root.education)) {
    root.education = pickAllowed(
      root.education,
      ['institution', 'location', 'degree', 'expectedGraduation', 'accreditation', 'coursework'],
      'profile.education',
      stripped,
    );
  }

  if (isPlainObject(root.skills)) {
    const cleanSkills = {};
    for (const [category, items] of Object.entries(root.skills)) {
      if (DISALLOWED_PII_KEYS.has(category)) {
        stripped.push(`profile.skills.${category} (disallowed PII)`);
        continue;
      }
      if (findDisallowedPiiIssues(category).length > 0) {
        stripped.push('profile.skills.<redacted> (disallowed PII)');
        continue;
      }
      cleanSkills[category] = items;
    }
    root.skills = cleanSkills;
  }

  if (Array.isArray(root.experience)) {
    root.experience = root.experience.map((item, idx) =>
      pickAllowed(
        item,
        ['company', 'role', 'url', 'start', 'end'],
        `profile.experience[${idx}]`,
        stripped,
        ['highlights'],
      ),
    );
  }

  if (Array.isArray(root.projects)) {
    root.projects = root.projects.map((item, idx) =>
      pickAllowed(
        item,
        ['name', 'url', 'displayUrl', 'tech'],
        `profile.projects[${idx}]`,
        stripped,
        ['highlights'],
      ),
    );
  }

  if (Array.isArray(root.leadership)) {
    root.leadership = root.leadership.map((item, idx) =>
      pickAllowed(
        item,
        ['role', 'organization', 'start', 'end'],
        `profile.leadership[${idx}]`,
        stripped,
        ['highlights'],
      ),
    );
  }

  if (Array.isArray(root.certifications)) {
    root.certifications = root.certifications.map((item, idx) =>
      pickAllowed(item, ['name', 'issuer'], `profile.certifications[${idx}]`, stripped),
    );
  }

  return { sanitized: root, stripped };
}

async function checkResumePdfStatus() {
  const resumePath = path.resolve(process.cwd(), 'public/resume.pdf');
  try {
    const info = await stat(resumePath);
    if (info.isFile()) {
      console.log(`Resume check: public/resume.pdf present (${info.size} bytes).`);
      return;
    }
  } catch {
    // Missing resume.pdf is expected until a sanitized (no-phone) export is generated.
  }

  console.warn(
    'Notice: public/resume.pdf is not present. Do not copy a raw CV containing a phone number; see docs/ops/personal-os-sync.md for sanitized export steps.',
  );
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const sourcePath = await resolveSourcePath(options.source);
  const rawText = await readFile(sourcePath, 'utf8');

  let rawJson;
  try {
    rawJson = JSON.parse(rawText);
  } catch (error) {
    throw new Error(`Invalid JSON in "${sourcePath}": ${error.message}`, { cause: error });
  }

  const { sanitized, stripped } = sanitizeUpstreamData(rawJson);
  if (stripped.length > 0) {
    console.log(`Stripped ${stripped.length} non-public field(s):`);
    for (const item of stripped) {
      console.log(`  - ${item}`);
    }
  }

  const parsed = profileSchema.safeParse(sanitized);
  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join('.') || 'profile'}: ${issue.message}`)
      .join('\n  - ');
    throw new Error(`Schema validation failed for "${sourcePath}":\n  - ${details}`);
  }

  const formatted = `${JSON.stringify(parsed.data, null, 2)}\n`;

  if (options.check) {
    let existing = null;
    try {
      existing = await readFile(options.out, 'utf8');
    } catch {
      console.error(`Check failed: ${options.out} does not exist. Run pnpm sync:profile.`);
      process.exit(1);
    }
    if (existing !== formatted) {
      console.error(
        `Check failed: ${path.relative(process.cwd(), options.out)} is out of date with ${sourcePath}. Run pnpm sync:profile.`,
      );
      process.exit(1);
    }
    console.log(
      `OK: ${path.relative(process.cwd(), options.out)} is valid and matches ${sourcePath}.`,
    );
    await checkResumePdfStatus();
    return;
  }

  await mkdir(path.dirname(options.out), { recursive: true });
  await writeFile(options.out, formatted, 'utf8');
  console.log(
    `Synced ${path.relative(process.cwd(), options.out)} from ${sourcePath} (schemaVersion ${parsed.data.schemaVersion}).`,
  );
  await checkResumePdfStatus();
}

main().catch((error) => {
  console.error(`sync-from-personal-os failed: ${error.message}`);
  process.exit(1);
});
