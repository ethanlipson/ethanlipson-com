import { notFound, redirect } from 'next/navigation';
import PageTemplate from '@/src/components/pageTemplate';
import {
  getArticleFrontmatter,
  getMdxSlugs,
  formatDate,
} from '@/src/lib/articles';
import '../../globals.css';
import 'katex/dist/katex.min.css';

interface Frontmatter {
  title: string;
  titleHtml?: string;
  date: string;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getMdxSlugs().map(slug => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = getArticleFrontmatter(slug);
  return meta ? { title: meta.title } : {};
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!getMdxSlugs().includes(slug)) notFound();
  // Entries that point elsewhere (e.g. a PDF) have no page of their own.
  const href = getArticleFrontmatter(slug)?.href;
  if (href) redirect(href);

  const { default: Content, frontmatter } = (await import(
    `@/content/writing/${slug}.mdx`
  )) as { default: React.ComponentType; frontmatter: Frontmatter };

  return (
    <PageTemplate highlightWriting>
      {frontmatter.titleHtml ? (
        <h3 dangerouslySetInnerHTML={{ __html: frontmatter.titleHtml }} />
      ) : (
        <h3>{frontmatter.title}</h3>
      )}
      <h5>{formatDate(frontmatter.date)}</h5>
      <div className="contents [&_.footnotes]:mt-4 [&_.footnotes]:border-t-2 [&_.footnotes]:border-gray-300 [&_.footnotes]:pt-4 [&_.footnotes_ol]:list-decimal [&_.footnotes_ol]:flex [&_.footnotes_ol]:flex-col [&_.footnotes_ol]:gap-4 [&_.footnotes_ol]:mx-8 [&_.footnotes_ol]:text-sm">
        <Content />
      </div>
    </PageTemplate>
  );
}
