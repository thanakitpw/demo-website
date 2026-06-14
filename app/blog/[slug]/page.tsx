import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createSupabaseClient } from '@/lib/supabase';
import type { Article } from '@/lib/types';

function formatThaiDate(iso: string | null): string {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = createSupabaseClient();
  const { data } = await supabase
    .from('articles')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .maybeSingle();

  if (!data) notFound();
  const article = data as Article;

  return (
    <article className="section surface">
      <div className="container post">
        <Link href="/blog" style={{ color: 'var(--color-accent)', fontSize: 13, fontWeight: 600 }}>← กลับไปหน้าบทความ</Link>
        <div
          className="cover mt-24"
          style={article.cover_image ? { backgroundImage: `url(${article.cover_image})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}
        />
        <h1>{article.title}</h1>
        <div className="meta">{formatThaiDate(article.published_at)} · โดย {article.author}</div>
        <div className="content">
          {article.content.split('\n').filter((p) => p.trim()).map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
