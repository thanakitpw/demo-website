import { createSupabaseClient } from '@/lib/supabase';
import ArticleCard from '@/components/article-card';
import type { Article } from '@/lib/types';

// ดึงบทความใหม่อัตโนมัติทุก 60 วินาที (บทความจัดการผ่าน Supabase Dashboard)
export const revalidate = 60;

export default async function BlogPage() {
  const supabase = createSupabaseClient();
  const { data } = await supabase
    .from('articles')
    .select('*')
    .eq('published', true)
    .order('published_at', { ascending: false });
  const articles = (data ?? []) as Article[];

  return (
    <>
      <section className="page-hero">
        <div className="container"><h1>บทความ</h1><p>ความรู้ ข่าวสาร และเทรนด์ในวงการ</p></div>
      </section>
      <section className="section surface">
        <div className="container">
          {articles.length > 0 ? (
            <div className="grid-3">
              {articles.map((a) => <ArticleCard key={a.id} article={a} />)}
            </div>
          ) : (
            <p style={{ color: 'var(--color-muted)' }}>ยังไม่มีบทความ</p>
          )}
        </div>
      </section>
    </>
  );
}
