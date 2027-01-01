import { getCollection, type CollectionEntry } from 'astro:content';
import { BLOG_TAGS, type BlogTag } from './schemas/blog';

export { BLOG_TAGS, type BlogTag };
export type BlogEntry = CollectionEntry<'blog'>;

interface BlogSlugCandidate {
  readonly id: string;
  readonly data: {
    readonly slug?: string;
  };
}

export function getBlogSlug(entry: BlogSlugCandidate): string {
  return entry.data.slug ?? entry.id;
}

export function assertUniqueBlogPosts(entries: readonly BlogSlugCandidate[]): void {
  const slugs = new Map<string, number>();

  entries.forEach((entry, index) => {
    const slug = getBlogSlug(entry);
    if (slugs.has(slug)) {
      throw new Error(
        `Duplicate blog slug "${slug}" at entries ${slugs.get(slug)! + 1} and ${index + 1}`,
      );
    }
    slugs.set(slug, index);
  });
}

export function computeReadingTime(body: string | undefined): {
  minutes: number;
  label: string;
} {
  if (!body) {
    return { minutes: 1, label: '1 min read' };
  }

  const cleaned = body
    // Remove fenced code blocks' fence markers while keeping readable tokens
    .replace(/^```.*$/gm, ' ')
    // Remove ESM import/export lines in MDX
    .replace(/^\s*(?:import|export)\s+.*$/gm, ' ')
    // Remove JSX/HTML tags
    .replace(/<[^>]+>/g, ' ')
    // Replace markdown links [text](url) with text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    // Remove punctuation/markdown symbols
    .replace(/[#>*_`~|[\]{}()]/g, ' ');

  const words = cleaned.match(/\S+/g)?.length ?? 0;
  const minutes = Math.max(1, Math.ceil(words / 220));
  return {
    minutes,
    label: `${minutes} min read`,
  };
}

export async function getPublishedBlogPosts(): Promise<BlogEntry[]> {
  const entries = await getCollection('blog');
  const published = entries.filter((entry) => !entry.data.draft);
  assertUniqueBlogPosts(published);

  return published.sort((a, b) => {
    if (b.data.publishedAt !== a.data.publishedAt) {
      return b.data.publishedAt.localeCompare(a.data.publishedAt);
    }
    return getBlogSlug(a).localeCompare(getBlogSlug(b));
  });
}
