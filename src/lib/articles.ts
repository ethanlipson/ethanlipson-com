import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const CONTENT_DIR = path.join(process.cwd(), 'content/writing');

export interface ArticleMeta {
  slug: string;
  title: string;
  titleHtml?: string; // for titles needing markup, e.g. e<sup>x</sup>
  date: string; // ISO, e.g. "2024-10-30"
  legacy: boolean;
}

// Articles still living at app/writing/<slug>/page.tsx. Remove an entry
// when its article is migrated to content/writing/<slug>.mdx; delete the
// array once it's empty.
const LEGACY_ARTICLES: Omit<ArticleMeta, 'legacy'>[] = [
  { slug: 'bead-on-a-ring', title: 'Worked Example: Bead on a Ring', date: '2025-05-25' },
  { slug: 'exp-applications', title: 'Exp Will Solve All Your Problems', date: '2024-10-24' },
  {
    slug: 'exp-equivalence',
    title: 'The Many Faces of e^x',
    titleHtml: 'The Many Faces of e<sup>x</sup>',
    date: '2024-10-18',
  },
  { slug: 'measure', title: 'Continuity of Measure', date: '2024-01-31' },
  { slug: 'counting', title: 'How to Count', date: '2023-11-19' },
  { slug: 'complex-3d', title: 'Where are the 3D Complex Numbers?', date: '2023-09-23' },
  { slug: 'tensors', title: 'What the **** is a Tensor?', date: '2023-09-06' },
  { slug: 'complex-polynomials', title: 'Complex Numbers are Secretly Polynomials', date: '2023-09-02' },
];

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
    legacy: false,
  };
}

export function getAllArticles(): ArticleMeta[] {
  const mdx = getMdxSlugs().map(slug => getArticleFrontmatter(slug)!);
  return [...mdx, ...LEGACY_ARTICLES.map(a => ({ ...a, legacy: true }))].sort(
    (a, b) => b.date.localeCompare(a.date)
  );
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
