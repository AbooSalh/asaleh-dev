import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { getBlogSlug, getPublishedBlogPosts } from '../lib/blog';
import { assertUniqueSystems, getSystemSlug } from '../lib/systems';

function toUtcDate(dateStr: string): Date {
  const iso = dateStr.length === 7 ? `${dateStr}-01T00:00:00Z` : `${dateStr}T00:00:00Z`;
  return new Date(iso);
}

export async function GET(context: APIContext) {
  const site = context.site ?? new URL('https://asaleh.dev');

  const [posts, systems] = await Promise.all([
    getPublishedBlogPosts(),
    getCollection('systems'),
  ]);
  assertUniqueSystems(systems);

  const items = [
    ...posts.map((post) => {
      const slug = getBlogSlug(post);
      return {
        title: post.data.title,
        description: post.data.description,
        pubDate: toUtcDate(post.data.publishedAt),
        link: `/blog/${slug}/`,
        categories: [...post.data.tags, 'Blog'],
      };
    }),
    ...systems.map((system) => {
      const slug = getSystemSlug(system);
      return {
        title: `${system.data.docId}: ${system.data.title}`,
        description: system.data.summary,
        pubDate: toUtcDate(system.data.date),
        link: `/systems/${slug}/`,
        categories: [system.data.docId, system.data.status, 'System Design'],
      };
    }),
  ].sort((a, b) => {
    const diff = b.pubDate.getTime() - a.pubDate.getTime();
    if (diff !== 0) return diff;
    return a.link.localeCompare(b.link);
  });

  return rss({
    title: 'asaleh.dev — Writing & Systems',
    description: 'Technical articles and System Design Documents by Ahmed Saleh.',
    site,
    trailingSlash: true,
    xmlns: {
      atom: 'http://www.w3.org/2005/Atom',
    },
    items,
    customData:
      '<language>en-us</language><atom:link href="https://asaleh.dev/rss.xml" rel="self" type="application/rss+xml" />',
  });
}
