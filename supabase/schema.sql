-- ===== Articles =====
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text not null default '',
  content text not null default '',
  cover_image text,
  author text not null default '',
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.articles enable row level security;

-- public อ่านได้เฉพาะที่เผยแพร่แล้ว
drop policy if exists "public read published articles" on public.articles;
create policy "public read published articles"
  on public.articles for select
  using (published = true);

-- ===== Contact messages =====
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

-- public ส่งข้อความเข้ามาได้ (insert only) แต่อ่านไม่ได้
drop policy if exists "public insert contact messages" on public.contact_messages;
create policy "public insert contact messages"
  on public.contact_messages for insert
  with check (true);

-- ===== Seed บทความตัวอย่าง =====
insert into public.articles (slug, title, excerpt, content, author, published, published_at)
values
  ('welcome', 'ยินดีต้อนรับสู่บล็อกของเรา', 'บทความแรกของเรา แนะนำว่าบล็อกนี้มีอะไรบ้าง', E'นี่คือเนื้อหาบทความเต็ม\n\nคุณสามารถแก้ไขผ่าน Supabase Dashboard ได้เลย', 'ทีมงาน', true, now()),
  ('tips-01', 'เคล็ดลับสำหรับธุรกิจ ฉบับที่ 1', 'รวมเคล็ดลับที่นำไปใช้ได้จริง', E'เนื้อหาเคล็ดลับ...\n\nย่อหน้าที่สอง', 'ทีมงาน', true, now() - interval '2 days'),
  ('tips-02', 'เคล็ดลับสำหรับธุรกิจ ฉบับที่ 2', 'ต่อเนื่องจากฉบับที่แล้ว', E'เนื้อหาเคล็ดลับเพิ่มเติม...', 'ทีมงาน', true, now() - interval '5 days')
on conflict (slug) do nothing;
