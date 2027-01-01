export const BLOG_TAGS = [
  'Architecture',
  'DevOps',
  'Agentic AI',
  'Homelab',
  'Backend',
] as const;

export type BlogTag = (typeof BLOG_TAGS)[number];
