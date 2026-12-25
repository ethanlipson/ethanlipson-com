import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const CONTENT_DIR = path.join(process.cwd(), 'content/writing');

export interface ArticleMeta {
  slug: string;
  title: string;
  titleHtml?: string; // for titles needing markup, e.g. e<sup>x</sup>
  date: string; // ISO, e.g. "2024-10-30"
  href?: string; // link elsewhere instead of to the article page, e.g. a PDF in public/
}

export function getMdxSlugs(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter(f => f.endsWith('.mdx'))
    .map(f => f.replace(/\.mdx$/, ''));
}

export function getArticleSource(slug: string): string | null {
  const p = path.join(CONTENT_DIR, `${slug}.mdx`);
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null;
}

export function getArticleFrontmatter(slug: string): ArticleMeta | null {
  const source = getArticleSource(slug);
  if (!source) return null;
  const { data } = matter(source);
  return {
    slug,
    title: data.title as string,
    titleHtml: data.titleHtml as string | undefined,
    date: data.date as string,
    href: data.href as string | undefined,
  };
}

export function getAllArticles(): ArticleMeta[] {
  return getMdxSlugs()
    .map(slug => getArticleFrontmatter(slug)!)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
