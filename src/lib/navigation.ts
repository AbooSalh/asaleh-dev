import { getProfile } from './profile';

export interface PrimaryNavItem {
  readonly label: string;
  readonly href: string;
  readonly available: boolean;
  readonly unavailableReason?: string;
}

export type FooterLinkKind = 'external' | 'internal' | 'email';

export interface FooterLinkItem {
  readonly label: string;
  readonly href: string;
  readonly kind: FooterLinkKind;
  readonly available: boolean;
  readonly unavailableReason?: string;
}

const PLANNED_ROUTE_REASON = 'Planned for upcoming milestone';

// Build-time discovery of routes currently present in src/pages/.
// Unpublished future-milestone routes render as accessible disabled items
// rather than broken links or placeholder pages, and activate automatically
// once their page files land.
const pageModules = import.meta.glob('/src/pages/**/*.{astro,md,mdx,ts}', {
  query: '?raw',
});

function filePathToRoute(filePath: string): string | null {
  const relative = filePath.replace(/^\/src\/pages\//, '');
  const segments = relative.split('/');

  // Ignore private files/folders (leading `_`) and dynamic route templates (`[slug]`).
  if (segments.some((segment) => segment.startsWith('_') || segment.includes('['))) {
    return null;
  }

  if (relative.endsWith('.ts')) {
    const endpoint = relative.slice(0, -'.ts'.length);
    if (endpoint === 'index') {
      return '/';
    }
    if (endpoint.endsWith('/index')) {
      return `/${endpoint.slice(0, -'/index'.length)}/`;
    }
    return `/${endpoint}`;
  }

  const withoutExt = relative.replace(/\.(astro|mdx?)$/, '');
  if (withoutExt === 'index') {
    return '/';
  }
  if (withoutExt.endsWith('/index')) {
    return `/${withoutExt.slice(0, -'/index'.length)}/`;
  }
  return `/${withoutExt}/`;
}

const publishedRoutes: ReadonlySet<string> = new Set(
  Object.keys(pageModules)
    .map(filePathToRoute)
    .filter((route): route is string => route !== null),
);

function normalizePath(path: string): string {
  const withoutHashOrQuery = path.split('#', 1)[0]?.split('?', 1)[0] ?? '/';
  const withLeadingSlash = withoutHashOrQuery.startsWith('/')
    ? withoutHashOrQuery
    : `/${withoutHashOrQuery}`;

  if (withLeadingSlash === '/') {
    return '/';
  }

  return withLeadingSlash.replace(/\/+$/, '');
}

export function isRoutePublished(href: string): boolean {
  if (href === '/') {
    return publishedRoutes.has('/');
  }
  if (publishedRoutes.has(href)) {
    return true;
  }
  const normalized = normalizePath(href);
  return publishedRoutes.has(normalized) || publishedRoutes.has(`${normalized}/`);
}

export function isRouteActive(currentPath: string, href: string): boolean {
  const current = normalizePath(currentPath);
  const target = normalizePath(href);

  if (target === '/') {
    return current === '/';
  }

  return current === target || current.startsWith(`${target}/`);
}

const CANONICAL_PRIMARY_NAV: ReadonlyArray<{ readonly label: string; readonly href: string }> = [
  { label: 'Systems', href: '/systems/' },
  { label: 'Writing', href: '/blog/' },
  { label: 'Reading', href: '/reading/' },
  { label: 'Services', href: '/services/' },
  { label: 'About', href: '/about/' },
];

export const primaryNavItems: readonly PrimaryNavItem[] = Object.freeze(
  CANONICAL_PRIMARY_NAV.map((item) => {
    const available = isRoutePublished(item.href);
    return Object.freeze({
      ...item,
      available,
      ...(available ? {} : { unavailableReason: PLANNED_ROUTE_REASON }),
    });
  }),
);

export function getPrimaryNavItems(): readonly PrimaryNavItem[] {
  return primaryNavItems;
}

export function getFooterLinks(): readonly FooterLinkItem[] {
  const { basics } = getProfile();
  const rssAvailable = isRoutePublished('/rss.xml');

  return Object.freeze([
    Object.freeze({
      label: 'GitHub',
      href: basics.links.github,
      kind: 'external' as const,
      available: true,
    }),
    Object.freeze({
      label: 'LinkedIn',
      href: basics.links.linkedin,
      kind: 'external' as const,
      available: true,
    }),
    Object.freeze({
      label: 'LeetCode',
      href: basics.links.leetcode,
      kind: 'external' as const,
      available: true,
    }),
    Object.freeze({
      label: 'RSS',
      href: '/rss.xml',
      kind: 'internal' as const,
      available: rssAvailable,
      ...(rssAvailable ? {} : { unavailableReason: PLANNED_ROUTE_REASON }),
    }),
    Object.freeze({
      label: 'Email',
      href: `mailto:${basics.email}`,
      kind: 'email' as const,
      available: true,
    }),
  ]);
}
