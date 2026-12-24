import { z } from 'zod';

export const CANONICAL_PUBLIC_EMAIL = 'a.saleh.dev@gmail.com';
export const CANONICAL_SITE_URL = 'https://asaleh.dev';

/**
 * Keys that must never enter the public repository even if present in an upstream export.
 */
export const DISALLOWED_PII_KEYS = new Set([
  'phone',
  'telephone',
  'mobile',
  'cell',
  'whatsapp',
  'privateEmail',
  'personalEmail',
  'address',
  'street',
  'postalCode',
  'nationalId',
  'ssn',
  'salary',
  'rate',
  'hourlyRate',
  'fees',
  'clientFees',
  'privateNotes',
  'notes',
]);

// Matches international (+20 100 123 4567, +1-555-123-4567), parenthesized/0-prefixed local
// ((555) 123-4567, 010-1234-5678), or unprefixed 9-10 digit grouped (555-123-4567) phone numbers.
const PHONE_CANDIDATE_PATTERN =
  /(?:\+\d{1,3}[\s.-]?(?:\(\d{1,4}\)[\s.-]?|\d{1,4}[\s.-]?){2,4}|\(\d{2,4}\)[\s.-]?\d{3,4}[\s.-]?\d{3,4}|\b0\d{2,3}[\s.-]?\d{3,4}[\s.-]?\d{3,4}|\b[1-9]\d{1,2}[\s.-]\d{3}[\s.-]\d{4})\b/g;
const EMAIL_PATTERN = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
const RETIRED_DOMAIN_PATTERN = /\babosaleh\.site\b/i;

function containsPhoneNumber(text: string): boolean {
  const matches = text.match(PHONE_CANDIDATE_PATTERN);
  if (!matches) return false;
  return matches.some((candidate) => candidate.replace(/\D/g, '').length >= 9);
}

function collectDisallowedStringIssues(value: unknown, path: string, issues: string[]): void {
  if (typeof value === 'string') {
    if (containsPhoneNumber(value)) {
      issues.push(`${path}: contains a phone-number-like sequence`);
    }
    if (RETIRED_DOMAIN_PATTERN.test(value)) {
      issues.push(`${path}: references retired domain abosaleh.site`);
    }
    const emails = value.match(EMAIL_PATTERN);
    if (emails) {
      for (const email of emails) {
        if (email.toLowerCase() !== CANONICAL_PUBLIC_EMAIL) {
          issues.push(`${path}: contains a non-canonical email address`);
        }
      }
    }
    return;
  }

  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      collectDisallowedStringIssues(item, `${path}[${index}]`, issues);
    });
    return;
  }

  if (value !== null && typeof value === 'object') {
    for (const [key, nested] of Object.entries(value)) {
      const nextPath = path ? `${path}.${key}` : key;
      if (DISALLOWED_PII_KEYS.has(key)) {
        issues.push(`${nextPath}: disallowed PII key`);
        continue;
      }
      // Scan dynamic object keys (such as skills category names) without echoing raw PII into paths.
      const redactedKeyPath = path ? `${path}.<redacted-key>` : '<redacted-key>';
      const keyIssues: string[] = [];
      collectDisallowedStringIssues(key, redactedKeyPath, keyIssues);
      if (keyIssues.length > 0) {
        issues.push(...keyIssues);
        collectDisallowedStringIssues(nested, redactedKeyPath, issues);
      } else {
        collectDisallowedStringIssues(nested, nextPath, issues);
      }
    }
  }
}

export function findDisallowedPiiIssues(data: unknown): string[] {
  const issues: string[] = [];
  collectDisallowedStringIssues(data, 'profile', issues);
  return issues;
}

const httpsUrlSchema = z
  .url()
  .refine((url) => url.startsWith('https://'), 'URL must use https://')
  .refine((url) => !RETIRED_DOMAIN_PATTERN.test(url), 'Retired domain abosaleh.site is forbidden');

const nonEmptyString = z.string().trim().min(1);

export const profileLinksSchema = z
  .object({
    website: httpsUrlSchema.refine(
      (url) => url.replace(/\/+$/, '') === CANONICAL_SITE_URL,
      `basics.links.website must be ${CANONICAL_SITE_URL}`,
    ),
    github: httpsUrlSchema,
    linkedin: httpsUrlSchema,
    leetcode: httpsUrlSchema,
  })
  .strict();

export const profileBasicsSchema = z
  .object({
    name: nonEmptyString,
    headline: nonEmptyString,
    email: z
      .email()
      .refine(
        (email) => email.toLowerCase() === CANONICAL_PUBLIC_EMAIL,
        `basics.email must be canonical public email (${CANONICAL_PUBLIC_EMAIL})`,
      ),
    location: nonEmptyString,
    links: profileLinksSchema,
  })
  .strict();

export const profileEducationSchema = z
  .object({
    institution: nonEmptyString,
    location: nonEmptyString,
    degree: nonEmptyString,
    expectedGraduation: nonEmptyString,
    accreditation: nonEmptyString,
    coursework: z.array(nonEmptyString).min(1),
  })
  .strict();

export const profileExperienceSchema = z
  .object({
    company: nonEmptyString,
    role: nonEmptyString,
    url: httpsUrlSchema.optional(),
    start: nonEmptyString,
    end: nonEmptyString,
    highlights: z.array(nonEmptyString).min(1),
  })
  .strict();

export const profileProjectSchema = z
  .object({
    name: nonEmptyString,
    url: httpsUrlSchema,
    displayUrl: nonEmptyString,
    tech: z.array(nonEmptyString).min(1),
    highlights: z.array(nonEmptyString).min(1),
  })
  .strict();

export const profileLeadershipSchema = z
  .object({
    role: nonEmptyString,
    organization: nonEmptyString,
    start: nonEmptyString,
    end: nonEmptyString,
    highlights: z.array(nonEmptyString).min(1),
  })
  .strict();

export const profileCertificationSchema = z
  .object({
    name: nonEmptyString,
    issuer: nonEmptyString,
  })
  .strict();

export const profileSchema = z
  .object({
    schemaVersion: z.string().regex(/^\d+\.\d+\.\d+$/, 'schemaVersion must be semver (x.y.z)'),
    generatedAt: z.iso.datetime({ offset: true }),
    visibility: z.literal('public'),
    basics: profileBasicsSchema,
    education: profileEducationSchema,
    skills: z.record(nonEmptyString, z.array(nonEmptyString).min(1)),
    experience: z.array(profileExperienceSchema).min(1),
    projects: z.array(profileProjectSchema).min(1),
    leadership: z.array(profileLeadershipSchema),
    certifications: z.array(profileCertificationSchema),
  })
  .strict()
  .superRefine((data, ctx) => {
    const piiIssues = findDisallowedPiiIssues(data);
    for (const issue of piiIssues) {
      ctx.addIssue({
        code: 'custom',
        message: `PII/privacy guardrail violation: ${issue}`,
      });
    }
  });

export type Profile = z.infer<typeof profileSchema>;
export type ProfileLinks = z.infer<typeof profileLinksSchema>;
export type ProfileExperience = z.infer<typeof profileExperienceSchema>;
export type ProfileProject = z.infer<typeof profileProjectSchema>;
export type ProfileLeadership = z.infer<typeof profileLeadershipSchema>;
export type ProfileCertification = z.infer<typeof profileCertificationSchema>;
