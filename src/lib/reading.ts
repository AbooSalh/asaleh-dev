import { getCollection, type CollectionEntry } from 'astro:content';
import {
  READING_KINDS,
  READING_STATUSES,
  type ReadingKind,
  type ReadingStatus,
} from './schemas/reading';

export { READING_KINDS, READING_STATUSES, type ReadingKind, type ReadingStatus };
export type ReadingEntry = CollectionEntry<'reading'>;

interface ReadingSlugCandidate {
  readonly id: string;
  readonly data: {
    readonly slug?: string;
  };
}

export function getReadingSlug(entry: ReadingSlugCandidate): string {
  return entry.data.slug ?? entry.id;
}

export function assertUniqueReadingItems(entries: readonly ReadingSlugCandidate[]): void {
  const slugs = new Map<string, number>();

  entries.forEach((entry, index) => {
    const slug = getReadingSlug(entry);
    if (slugs.has(slug)) {
      throw new Error(
        `Duplicate reading slug "${slug}" at entries ${slugs.get(slug)! + 1} and ${index + 1}`,
      );
    }
    slugs.set(slug, index);
  });
}

export function getReadingStatusMeta(status: ReadingStatus): {
  readonly symbol: string;
  readonly label: string;
  readonly tone: 'pass' | 'structure' | 'muted';
} {
  switch (status) {
    case 'Read':
      return { symbol: '✓', label: 'Read', tone: 'pass' };
    case 'Reading':
      return { symbol: '→', label: 'Reading', tone: 'structure' };
    case 'Notes':
      return { symbol: '§', label: 'Notes', tone: 'muted' };
  }
}

export async function getReadingItems(): Promise<ReadingEntry[]> {
  const entries = await getCollection('reading');
  assertUniqueReadingItems(entries);

  return entries.sort((a, b) => {
    const orderA = a.data.order ?? Number.POSITIVE_INFINITY;
    const orderB = b.data.order ?? Number.POSITIVE_INFINITY;
    if (orderA !== orderB) return orderA < orderB ? -1 : 1;
    if (b.data.year !== a.data.year) return b.data.year - a.data.year;
    return a.data.title.localeCompare(b.data.title);
  });
}
