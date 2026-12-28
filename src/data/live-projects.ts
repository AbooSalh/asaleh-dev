import type { MetricId } from '../lib/metrics';
import { getProfile, type ProfileProject } from '../lib/profile';

export type LiveProjectLinkKind = 'live' | 'docs' | 'repo';

export interface LiveProjectLink {
  readonly href: string;
  readonly label: string;
  readonly kind: LiveProjectLinkKind;
  readonly meta?: string;
}

export interface LiveProject {
  readonly id: string;
  readonly title: string;
  readonly status: string;
  readonly availabilityNote?: string;
  readonly stack: readonly string[];
  readonly summary: string;
  readonly link?: LiveProjectLink;
  readonly metricIds: readonly MetricId[];
}

const CAIRO_PROJECT_NAME = 'Cairo Transportation Network';
const ECOMMERCE_PROJECT_NAME = 'E-commerce API';

const CAIRO_METRIC_IDS: readonly MetricId[] = Object.freeze([
  'gcts-astar-speedup',
  'gcts-astar-node-reduction',
  'gcts-knapsack-gain',
  'gcts-transit-demand',
  'gcts-cache-latency',
  'gcts-algo-latency',
]);

const ECOMMERCE_METRIC_IDS: readonly MetricId[] = Object.freeze(['ecom-modules']);

function findProject(projects: readonly ProfileProject[], name: string): ProfileProject {
  const project = projects.find((candidate) => candidate.name === name);
  if (!project) {
    throw new Error(`Missing "${name}" project in src/data/profile.json`);
  }
  return project;
}

function githubRepoSlug(url: string): string {
  const parsed = new URL(url);
  if (parsed.protocol !== 'https:' || parsed.hostname.toLowerCase() !== 'github.com') {
    throw new Error(`Expected an https://github.com repository URL, received "${url}"`);
  }
  const segments = parsed.pathname.replace(/^\/+|\/+$/g, '').split('/');
  if (segments.length !== 2 || !segments.every(Boolean)) {
    throw new Error(
      `Expected a GitHub repository URL with owner and repo segments, received "${url}"`,
    );
  }
  return segments.join('/');
}

const profile = getProfile();
const cairoProject = findProject(profile.projects, CAIRO_PROJECT_NAME);
const ecommerceProject = findProject(profile.projects, ECOMMERCE_PROJECT_NAME);

// The Cairo profile URL points at a demo host that no longer resolves (verified
// offline on 2026-12-28), so the liveness rule keeps it out of the ledger link.
const liveProjects: readonly LiveProject[] = Object.freeze([
  Object.freeze({
    id: 'cairo-transportation-network',
    title: cairoProject.name,
    status: 'Academic MVP',
    availabilityNote: 'Demo offline',
    stack: Object.freeze([...cairoProject.tech]),
    summary:
      'Routing platform for a smart-city model of the Greater Cairo road graph. The ASP.NET Core API serves A* emergency routes from an IMemoryCache graph, and a 0/1 Knapsack DP optimizes road maintenance budgets. A Next.js front end calls the API, and automated CI/CD runs the build and tests.',
    metricIds: CAIRO_METRIC_IDS,
  }),
  Object.freeze({
    id: 'ecommerce-api',
    title: ecommerceProject.name,
    status: 'Backend API',
    stack: Object.freeze([...ecommerceProject.tech]),
    summary:
      'TypeScript REST API built on Express and split into domain modules. Shared BaseController CRUD handlers cut duplication, Stripe webhooks confirm payments, and JWT auth with MFA protects account deletion. Helmet, NoSQL-injection filtering, HPP, and rate limiting harden incoming requests.',
    link: Object.freeze({
      href: ecommerceProject.url,
      label: 'GitHub Repository',
      kind: 'repo' as const,
      meta: githubRepoSlug(ecommerceProject.url),
    }),
    metricIds: ECOMMERCE_METRIC_IDS,
  }),
]);

export function getLiveProjects(): readonly LiveProject[] {
  return liveProjects;
}
