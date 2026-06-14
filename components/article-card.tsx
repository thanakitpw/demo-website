import Link from 'next/link';
import type { Article } from '@/lib/types';

function formatThaiDate(iso: string | null): string {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('th-TH', {
    year: 'numeric', month: 'short', day: 'numeric',
  });
}

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <Link className="article-card" href={`/blog/${article.slug}`}>
      <div
        className="thumb"
        style={
          article.cover_image
            ? { backgroundImage: `url(${article.cover_image})`, backgroundSize: 'cover', backgroundPosition: 'center' }
            : undefined
        }
      />
      <div className="body">
        <div className="date">{formatThaiDate(article.published_at)}</div>
        <h3>{article.title}</h3>
        <p>{article.excerpt}</p>
      </div>
    </Link>
  );
}
