export const SITE_ROUTES = [
  '/', '/services', '/work', '/insights', '/system-builder', '/book-call', '/careers',
  '/privacy', '/terms', '/cookies', '/accessibility'
] as const;

export type Service = {
  slug: string;
  name: string;
  summary: string;
  eyebrow: string;
  outcome: string;
  technologies: string[];
};

export type Project = {
  slug: string;
  title: string;
  industry: string;
  year: string;
  summary: string;
  metric: string;
};

export type Insight = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
};
