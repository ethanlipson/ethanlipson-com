import PageTemplate from '@/src/components/pageTemplate';
import Link from 'next/link';
import { getAllArticles, formatDate } from '@/src/lib/articles';
import '../globals.css';

export default function Writing() {
  return (
    <PageTemplate highlightWriting>
      <h1>Writing</h1>
      {getAllArticles().map(article => (
        <p key={article.slug}>
          {formatDate(article.date)}
          <br />
          {article.href ? (
            // A plain link: files like PDFs aren't routes Next can navigate to.
            <a href={article.href}>
              <b>{article.title}</b>
            </a>
          ) : (
            <Link href={`/writing/${article.slug}`}>
              {article.titleHtml ? (
                <b dangerouslySetInnerHTML={{ __html: article.titleHtml }} />
              ) : (
                <b>{article.title}</b>
              )}
            </Link>
          )}
        </p>
      ))}
    </PageTemplate>
  );
}
