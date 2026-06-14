# Company Website (Next.js + Supabase Phase) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** ยกเว็บ static HTML (เฟสก่อน) ขึ้น Next.js App Router + TypeScript แตก Navbar/Footer/ArticleCard เป็น component, ดึงบทความจริงจาก Supabase, และต่อฟอร์ม contact เข้า Supabase

**Architecture:** Next.js App Router (RSC) ดึงข้อมูลฝั่ง server ด้วย `@supabase/supabase-js` (anon key, public read ผ่าน RLS). คงดีไซน์เดิมทุกอย่าง (สี #FA5A22, IBM Plex Sans, layout จาก `assets/css/styles.css` เดิม) โดยย้าย CSS เป็น `app/globals.css`. HTML prototype เดิมย้ายไป `prototype/` เพื่ออ้างอิง

**Tech Stack:** Next.js (latest, App Router) · TypeScript · pnpm · @supabase/supabase-js · CSS เดิม (global stylesheet)

อ้างอิง spec: `docs/superpowers/specs/2026-06-14-company-website-design.md`
อ้างอิง HTML เดิม: `prototype/*.html` (หลัง Task 1) — ใช้เป็นต้นทาง markup ที่จะแปลงเป็น JSX

**ข้อมูลที่ผู้ใช้ต้องเตรียม (controller จัดให้ก่อน execute):**
- `NEXT_PUBLIC_SUPABASE_URL` และ `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- รัน `supabase/schema.sql` (Task 3) ใน Supabase SQL Editor

**ENV NOTE (macOS):** XAMPP shadow `head`/`grep` — ใช้ `/usr/bin/grep` เสมอ. ถ้า shell แปลก ให้ `PATH="/usr/bin:/bin:/usr/sbin:/sbin:$PATH" <cmd>`. ใช้ `pnpm` ทุกคำสั่ง

---

## File Structure (หลังเสร็จ)

```
app/
  layout.tsx              # root layout: fonts, <Navbar/>, <Footer/>, import globals.css
  globals.css             # ย้ายจาก assets/css/styles.css (เนื้อหาเดิมทั้งหมด)
  page.tsx                # Home (ดึง 3 บทความล่าสุด)
  about/page.tsx
  services/page.tsx
  blog/page.tsx           # ดึงบทความทั้งหมดที่ published
  blog/[slug]/page.tsx    # บทความเดี่ยว (dynamic) + notFound()
  contact/page.tsx        # ฟอร์ม + server action insert -> Supabase
components/
  navbar.tsx
  footer.tsx
  article-card.tsx
lib/
  supabase.ts             # createClient() factory (server-side)
  types.ts                # Article type
supabase/
  schema.sql              # ตาราง articles + contact_messages + RLS + seed
prototype/                # HTML เดิม (ย้ายมาเพื่ออ้างอิง)
.env.local                # credentials (gitignored)
.env.example              # template (commit ได้)
next.config.ts, tsconfig.json, package.json ...
```

---

### Task 1: Scaffold Next.js + ย้าย prototype

**Files:**
- Create: Next.js project files (ผ่าน create-next-app)
- Move: `*.html` + `assets/` → `prototype/`

- [ ] **Step 1: ย้าย HTML prototype ออกก่อน scaffold**

Run:
```bash
cd /Users/thanakitchaithong/Developer/demo-website-ecommerce
mkdir -p prototype
git mv index.html about.html services.html blog.html blog-post.html contact.html README.md prototype/
git mv assets prototype/assets
```
Expected: ไฟล์ทั้งหมดอยู่ใน `prototype/` (ตรวจ `PATH=/usr/bin:/bin ls prototype`)

- [ ] **Step 2: scaffold Next.js ลงโฟลเดอร์ปัจจุบัน**

Run:
```bash
pnpm create next-app@latest . --ts --app --no-src-dir --no-tailwind --eslint --import-alias "@/*" --use-pnpm --yes
```
Expected: สร้าง `app/`, `package.json`, `tsconfig.json` ฯลฯ. ถ้าถามทับไฟล์ ให้ตอบ yes (มี git history กู้ได้). หาก prompt ยังโผล่แม้ใส่ `--yes` ให้ตอบค่า default ทุกข้อ

- [ ] **Step 3: ลบ boilerplate ที่ไม่ใช้**

Run:
```bash
rm -f app/page.module.css public/*.svg
```
Expected: ไม่มี error

- [ ] **Step 4: ตรวจ dev server boot ได้**

Run:
```bash
pnpm build
```
Expected: build ผ่าน (ยังเป็นหน้า default ของ Next ก็ได้ ตอนนี้แค่ยืนยัน toolchain ทำงาน)

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "chore: scaffold next.js and move html prototype to /prototype"
```

---

### Task 2: ย้าย CSS + Supabase client + types

**Files:**
- Create: `app/globals.css` (เนื้อหาจาก `prototype/assets/css/styles.css`)
- Create: `lib/supabase.ts`, `lib/types.ts`
- Create: `.env.example`
- Modify: `.gitignore` (ให้แน่ใจว่ามี `.env*.local`)

- [ ] **Step 1: ย้าย stylesheet เดิมมาเป็น globals.css**

Run:
```bash
cp prototype/assets/css/styles.css app/globals.css
```
Expected: `app/globals.css` มีเนื้อหาเดียวกับ stylesheet เดิม (ตรวจ `/usr/bin/grep -c "FA5A22" app/globals.css` → 1)

> หมายเหตุ: ลบ default `app/globals.css` ของ Next ทิ้งด้วยการ `cp` ทับ (เนื้อหาเดิมหายได้ ไม่ใช้)

- [ ] **Step 2: เพิ่ม dependency Supabase**

Run:
```bash
pnpm add @supabase/supabase-js
```
Expected: ติดตั้งสำเร็จ, ปรากฏใน package.json

- [ ] **Step 3: สร้าง `lib/types.ts`**

```ts
export type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  cover_image: string | null;
  author: string;
  published: boolean;
  published_at: string | null;
  created_at: string;
};
```

- [ ] **Step 4: สร้าง `lib/supabase.ts`**

```ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Missing Supabase env vars. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local'
  );
}

export function createSupabaseClient() {
  return createClient(supabaseUrl!, supabaseAnonKey!, {
    auth: { persistSession: false },
  });
}
```

- [ ] **Step 5: สร้าง `.env.example`**

```
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

- [ ] **Step 6: ยืนยัน `.gitignore` กัน .env.local**

Run:
```bash
/usr/bin/grep -c ".env" .gitignore
```
Expected: >= 1 (create-next-app ใส่ `.env*` ให้แล้ว; ถ้าไม่มี ให้เพิ่มบรรทัด `.env*.local`)

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add globals.css, supabase client, types"
```

---

### Task 3: Supabase schema (ผู้ใช้รันเอง)

**Files:**
- Create: `supabase/schema.sql`

- [ ] **Step 1: สร้าง `supabase/schema.sql`**

```sql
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
```

- [ ] **Step 2: แจ้ง controller ว่าไฟล์พร้อมให้ผู้ใช้รัน**

ไม่มีคำสั่งรันอัตโนมัติ (ต้องรันใน Supabase SQL Editor ของผู้ใช้). Implementer แค่ตรวจว่าไฟล์ valid:
Run:
```bash
/usr/bin/grep -c -E "(create table|enable row level security|create policy|insert into public.articles)" supabase/schema.sql
```
Expected: >= 4

- [ ] **Step 3: Commit**

```bash
git add supabase/schema.sql
git commit -m "feat: add supabase schema (articles, contact_messages, RLS, seed)"
```

---

### Task 4: Components (Navbar, Footer, ArticleCard)

**Files:**
- Create: `components/navbar.tsx`, `components/footer.tsx`, `components/article-card.tsx`

> แปลง markup จาก `prototype/index.html` (navbar/footer) ให้ตรงกัน เปลี่ยน `href=".html"` → path ของ Next, `class` → `className`. ใช้ `usePathname` ทำ active link

- [ ] **Step 1: สร้าง `components/navbar.tsx`**

```tsx
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);
  return (
    <header className="navbar">
      <div className="container">
        <Link className="brand" href="/"><span className="diamond">◆</span> BrandName</Link>
        <nav className="nav-links">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={isActive(l.href) ? 'active' : ''}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" className="btn btn-primary">เริ่มต้นใช้งาน</Link>
      </div>
    </header>
  );
}
```

- [ ] **Step 2: สร้าง `components/footer.tsx`**

```tsx
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <span><span className="diamond" style={{ color: 'var(--color-accent)' }}>◆</span> BrandName © 2026</span>
        <span>Privacy · Terms · Facebook · LINE</span>
      </div>
    </footer>
  );
}
```

- [ ] **Step 3: สร้าง `components/article-card.tsx`**

```tsx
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
```

- [ ] **Step 4: ตรวจ component**

Run:
```bash
/usr/bin/grep -l "className" components/navbar.tsx components/footer.tsx components/article-card.tsx
```
Expected: ทั้ง 3 ไฟล์ปรากฏ (ทุกไฟล์ใช้ className)

- [ ] **Step 5: Commit**

```bash
git add components
git commit -m "feat: add navbar, footer, article-card components"
```

---

### Task 5: Root layout

**Files:**
- Modify/Create: `app/layout.tsx`

- [ ] **Step 1: เขียน `app/layout.tsx`**

```tsx
import type { Metadata } from 'next';
import { IBM_Plex_Sans, IBM_Plex_Sans_Thai } from 'next/font/google';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import './globals.css';

const plexSans = IBM_Plex_Sans({
  subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-plex',
});
const plexThai = IBM_Plex_Sans_Thai({
  subsets: ['thai', 'latin'], weight: ['400', '500', '600', '700'], variable: '--font-plex-thai',
});

export const metadata: Metadata = {
  title: 'BrandName — โซลูชันสำหรับธุรกิจคุณ',
  description: 'เว็บไซต์บริษัท สไตล์ Modern Minimal',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={`${plexSans.variable} ${plexThai.variable}`}>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
```

- [ ] **Step 2: ให้ CSS ใช้ฟอนต์จาก next/font แทน Google CDN**

แก้บรรทัด `--font:` ใน `app/globals.css` ให้เป็น:
```css
  --font: var(--font-plex), var(--font-plex-thai), -apple-system, system-ui, sans-serif;
```
(แก้เฉพาะค่า `--font` ใน `:root` — ส่วนอื่นคงเดิม)

- [ ] **Step 3: ตรวจ**

Run:
```bash
/usr/bin/grep -c -E "(IBM_Plex_Sans|<Navbar|<Footer|globals.css)" app/layout.tsx && /usr/bin/grep -c "var(--font-plex)" app/globals.css
```
Expected: บรรทัดแรก >= 4, บรรทัดสอง >= 1

- [ ] **Step 4: Commit**

```bash
git add app/layout.tsx app/globals.css
git commit -m "feat: add root layout with fonts, navbar, footer"
```

---

### Task 6: Static pages (Home shell, About, Services, Contact UI)

> แปลงจาก `prototype/*.html`: เอา `<body>` ส่วนกลาง (ไม่รวม navbar/footer ซึ่งอยู่ใน layout แล้ว) มาเป็น JSX, `class`→`className`, `style="..."`→ object, ปิด tag ที่ไม่ปิด. **หน้า Home ส่วน "บทความล่าสุด" จะเติมข้อมูลจริงใน Task 7** — ใน task นี้ใส่ส่วน hero/trust/services/why-us/CTA ของ Home ก่อน และเว้น placeholder comment `{/* latest articles: Task 7 */}` ตรงตำแหน่ง section บทความ

**Files:**
- Create: `app/page.tsx`, `app/about/page.tsx`, `app/services/page.tsx`, `app/contact/page.tsx`

- [ ] **Step 1: `app/page.tsx` (Home — ยังไม่ดึงบทความ)**

```tsx
import Link from 'next/link';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="badge">✦ โซลูชันสำหรับธุรกิจคุณ</span>
          <h1>หัวข้อใหญ่ดึงดูดใจ บอกคุณค่าของ<span className="text-accent">สินค้า/บริการ</span></h1>
          <p className="lead">ประโยคสั้นๆ อธิบายว่าเราช่วยลูกค้าได้อย่างไร กระชับ ชัดเจน</p>
          <div className="hero-actions">
            <Link href="/services" className="btn btn-primary">ดูสินค้า/บริการ →</Link>
            <Link href="/contact" className="btn btn-outline">ติดต่อเรา</Link>
          </div>
        </div>
      </section>

      <div className="trust"><span>LOGO</span><span>LOGO</span><span>LOGO</span><span>LOGO</span><span>LOGO</span></div>

      <section className="section surface center">
        <div className="container">
          <div className="eyebrow">บริการของเรา</div>
          <h2 className="section-title">สิ่งที่เราช่วยคุณได้</h2>
          <div className="grid-3 mt-40">
            <div className="card"><div className="icon">◆</div><h3>บริการ 1</h3><p>คำอธิบายสั้นๆ ของบริการนี้ บอกประโยชน์ที่ลูกค้าได้รับ</p></div>
            <div className="card"><div className="icon">◆</div><h3>บริการ 2</h3><p>คำอธิบายสั้นๆ ของบริการนี้ บอกประโยชน์ที่ลูกค้าได้รับ</p></div>
            <div className="card"><div className="icon">◆</div><h3>บริการ 3</h3><p>คำอธิบายสั้นๆ ของบริการนี้ บอกประโยชน์ที่ลูกค้าได้รับ</p></div>
          </div>
        </div>
      </section>

      <section className="section muted center">
        <div className="container">
          <div className="eyebrow">ทำไมต้องเลือกเรา</div>
          <h2 className="section-title">จุดเด่นของเรา</h2>
          <div className="grid-3 mt-40">
            <div className="card"><div className="icon">✓</div><h3>คุณภาพมาตรฐาน</h3><p>คำอธิบายจุดเด่นข้อนี้</p></div>
            <div className="card"><div className="icon">✓</div><h3>ทีมงานมืออาชีพ</h3><p>คำอธิบายจุดเด่นข้อนี้</p></div>
            <div className="card"><div className="icon">✓</div><h3>บริการหลังการขาย</h3><p>คำอธิบายจุดเด่นข้อนี้</p></div>
          </div>
        </div>
      </section>

      {/* latest articles: Task 7 */}

      <section className="section accent cta-band">
        <div className="container">
          <h2>พร้อมเริ่มต้นกับเราหรือยัง?</h2>
          <p>ติดต่อทีมงานเพื่อรับคำปรึกษาฟรี</p>
          <Link href="/contact" className="btn btn-light">ติดต่อเรา →</Link>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 2: `app/about/page.tsx`**

แปลงเนื้อหา `<section>` ทั้งหมดใน `prototype/about.html` (page-hero, เรื่องราว grid-2, stats, ทีมงาน) เป็น JSX ในรูปแบบ:
```tsx
export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container"><h1>เกี่ยวกับเรา</h1><p>เราคือใคร และเราเชื่อในอะไร</p></div>
      </section>

      <section className="section surface">
        <div className="container grid-2">
          <div>
            <div className="eyebrow">เรื่องราวของเรา</div>
            <h2 className="section-title">สร้างคุณค่าให้ลูกค้ามาตั้งแต่วันแรก</h2>
            <p style={{ color: 'var(--color-muted)', marginTop: 16 }}>ย่อหน้าเล่าเรื่องราวบริษัท ความเป็นมา และสิ่งที่เรามุ่งมั่น เขียนให้กระชับและจริงใจ</p>
            <p style={{ color: 'var(--color-muted)', marginTop: 12 }}>ย่อหน้าที่สองขยายความเพิ่มเติมเกี่ยวกับวิสัยทัศน์ระยะยาว</p>
          </div>
          <div className="card">
            <h3>วิสัยทัศน์</h3><p>ข้อความวิสัยทัศน์ขององค์กร</p>
            <h3 style={{ marginTop: 20 }}>พันธกิจ</h3><p>ข้อความพันธกิจขององค์กร</p>
          </div>
        </div>
      </section>

      <section className="section muted">
        <div className="container stats">
          <div className="stat"><div className="num">2015</div><div className="label">ปีก่อตั้ง</div></div>
          <div className="stat"><div className="num">500+</div><div className="label">ลูกค้า</div></div>
          <div className="stat"><div className="num">50+</div><div className="label">ทีมงาน</div></div>
          <div className="stat"><div className="num">99%</div><div className="label">ความพึงพอใจ</div></div>
        </div>
      </section>

      <section className="section surface center">
        <div className="container">
          <div className="eyebrow">ทีมงาน</div>
          <h2 className="section-title">คนเบื้องหลัง</h2>
          <div className="grid-3 mt-40">
            <div className="card center"><div className="icon" style={{ margin: '0 auto 16px', borderRadius: '50%', width: 64, height: 64 }}>👤</div><h3>ชื่อ–สกุล</h3><p>ตำแหน่ง</p></div>
            <div className="card center"><div className="icon" style={{ margin: '0 auto 16px', borderRadius: '50%', width: 64, height: 64 }}>👤</div><h3>ชื่อ–สกุล</h3><p>ตำแหน่ง</p></div>
            <div className="card center"><div className="icon" style={{ margin: '0 auto 16px', borderRadius: '50%', width: 64, height: 64 }}>👤</div><h3>ชื่อ–สกุล</h3><p>ตำแหน่ง</p></div>
          </div>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 3: `app/services/page.tsx`**

```tsx
import Link from 'next/link';

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container"><h1>บริการของเรา</h1><p>โซลูชันครบวงจรที่ออกแบบมาเพื่อธุรกิจคุณ</p></div>
      </section>

      <section className="section surface">
        <div className="container grid-2">
          <div className="card"><div className="icon">◆</div><h3>บริการ 1</h3><p>รายละเอียดบริการแบบเต็ม อธิบายขอบเขตงาน สิ่งที่ลูกค้าจะได้รับ และเหมาะกับใคร</p></div>
          <div className="card"><div className="icon">◆</div><h3>บริการ 2</h3><p>รายละเอียดบริการแบบเต็ม อธิบายขอบเขตงาน สิ่งที่ลูกค้าจะได้รับ และเหมาะกับใคร</p></div>
          <div className="card"><div className="icon">◆</div><h3>บริการ 3</h3><p>รายละเอียดบริการแบบเต็ม อธิบายขอบเขตงาน สิ่งที่ลูกค้าจะได้รับ และเหมาะกับใคร</p></div>
          <div className="card"><div className="icon">◆</div><h3>บริการ 4</h3><p>รายละเอียดบริการแบบเต็ม อธิบายขอบเขตงาน สิ่งที่ลูกค้าจะได้รับ และเหมาะกับใคร</p></div>
        </div>
      </section>

      <section className="section muted center">
        <div className="container">
          <div className="eyebrow">ขั้นตอนการทำงาน</div>
          <h2 className="section-title">ทำงานกับเราอย่างไร</h2>
          <div className="steps mt-40">
            <div className="step card"><div className="n">1</div><h3>ปรึกษา</h3><p>พูดคุยความต้องการ</p></div>
            <div className="step card"><div className="n">2</div><h3>วางแผน</h3><p>เสนอแนวทาง</p></div>
            <div className="step card"><div className="n">3</div><h3>ลงมือ</h3><p>ดำเนินงาน</p></div>
            <div className="step card"><div className="n">4</div><h3>ส่งมอบ</h3><p>ติดตามผล</p></div>
          </div>
        </div>
      </section>

      <section className="section accent cta-band">
        <div className="container">
          <h2>สนใจบริการของเรา?</h2>
          <p>ติดต่อรับใบเสนอราคาฟรี</p>
          <Link href="/contact" className="btn btn-light">ขอใบเสนอราคา →</Link>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 4: `app/contact/page.tsx` (ฟอร์ม + server action -> Supabase)**

```tsx
import { createSupabaseClient } from '@/lib/supabase';
import { revalidatePath } from 'next/cache';

async function submitContact(formData: FormData) {
  'use server';
  const name = String(formData.get('name') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim();
  const message = String(formData.get('message') ?? '').trim();
  if (!name || !email || !message) return;
  const supabase = createSupabaseClient();
  await supabase.from('contact_messages').insert({ name, email, message });
  revalidatePath('/contact');
}

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container"><h1>ติดต่อเรา</h1><p>มีคำถาม? เราพร้อมช่วยเหลือคุณ</p></div>
      </section>

      <section className="section surface">
        <div className="container contact-grid">
          <form className="form" action={submitContact}>
            <div><label htmlFor="name">ชื่อ</label><input id="name" name="name" type="text" placeholder="ชื่อของคุณ" required /></div>
            <div><label htmlFor="email">อีเมล</label><input id="email" name="email" type="email" placeholder="you@example.com" required /></div>
            <div><label htmlFor="msg">ข้อความ</label><textarea id="msg" name="message" rows={5} placeholder="พิมพ์ข้อความ..." required /></div>
            <button type="submit" className="btn btn-primary">ส่งข้อความ</button>
          </form>
          <div className="contact-info">
            <div className="eyebrow">ข้อมูลติดต่อ</div>
            <h2 className="section-title" style={{ marginBottom: 20 }}>ช่องทางอื่น</h2>
            <p>📍 123 ถนนตัวอย่าง เขตตัวอย่าง กรุงเทพฯ 10000</p>
            <p>📞 02-xxx-xxxx</p>
            <p>✉️ hello@brandname.com</p>
            <p style={{ marginTop: 16 }}>Facebook · LINE · Instagram</p>
          </div>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 5: ตรวจหน้า static + lint**

Run:
```bash
/usr/bin/grep -c "className" app/page.tsx app/about/page.tsx app/services/page.tsx app/contact/page.tsx
pnpm exec tsc --noEmit
```
Expected: ทุกไฟล์มี className หลายจุด; `tsc` ไม่มี error

- [ ] **Step 6: Commit**

```bash
git add app/page.tsx app/about app/services app/contact
git commit -m "feat: add home shell, about, services, contact pages"
```

---

### Task 7: Data-driven pages (Home articles, Blog list, Blog post)

**Files:**
- Modify: `app/page.tsx` (เติม section บทความล่าสุด)
- Create: `app/blog/page.tsx`, `app/blog/[slug]/page.tsx`

- [ ] **Step 1: เติม section บทความล่าสุดใน `app/page.tsx`**

เปลี่ยน component เป็น async และเพิ่ม import + fetch ด้านบน, แล้วแทนที่บรรทัด `{/* latest articles: Task 7 */}` ด้วย section จริง:

แก้ส่วนหัวไฟล์:
```tsx
import Link from 'next/link';
import { createSupabaseClient } from '@/lib/supabase';
import ArticleCard from '@/components/article-card';
import type { Article } from '@/lib/types';

export default async function HomePage() {
  const supabase = createSupabaseClient();
  const { data } = await supabase
    .from('articles')
    .select('*')
    .eq('published', true)
    .order('published_at', { ascending: false })
    .limit(3);
  const latest = (data ?? []) as Article[];
```

แทนที่ `{/* latest articles: Task 7 */}` ด้วย:
```tsx
      <section className="section surface center">
        <div className="container">
          <div className="eyebrow">บทความล่าสุด</div>
          <h2 className="section-title">ความรู้ &amp; ข่าวสาร</h2>
          {latest.length > 0 ? (
            <div className="grid-3 mt-40">
              {latest.map((a) => <ArticleCard key={a.id} article={a} />)}
            </div>
          ) : (
            <p className="mt-40" style={{ color: 'var(--color-muted)' }}>ยังไม่มีบทความ</p>
          )}
          <div className="mt-24"><Link href="/blog" className="btn btn-outline">ดูบทความทั้งหมด →</Link></div>
        </div>
      </section>
```

- [ ] **Step 2: สร้าง `app/blog/page.tsx`**

```tsx
import { createSupabaseClient } from '@/lib/supabase';
import ArticleCard from '@/components/article-card';
import type { Article } from '@/lib/types';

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
```

- [ ] **Step 3: สร้าง `app/blog/[slug]/page.tsx`**

```tsx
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
```

- [ ] **Step 4: ตรวจ type + build**

Run:
```bash
pnpm exec tsc --noEmit
/usr/bin/grep -c "from('articles')" app/page.tsx app/blog/page.tsx "app/blog/[slug]/page.tsx"
```
Expected: `tsc` ไม่มี error; แต่ละไฟล์เจอ query articles

- [ ] **Step 5: Commit**

```bash
git add app/page.tsx app/blog
git commit -m "feat: fetch articles from supabase on home, blog list, blog post"
```

---

### Task 8: ตรวจรับรวม (build + run จริงกับ Supabase)

> Task นี้ต้องมี `.env.local` (controller ใส่ให้) และผู้ใช้รัน `supabase/schema.sql` แล้ว

**Files:** ไม่มีไฟล์ใหม่

- [ ] **Step 1: ยืนยันว่ามี .env.local**

Run:
```bash
test -f .env.local && /usr/bin/grep -c "NEXT_PUBLIC_SUPABASE_URL" .env.local
```
Expected: ผลลัพธ์ = 1 (มีไฟล์และมีตัวแปร). ถ้าไม่มี → BLOCKED, แจ้ง controller ขอ credentials

- [ ] **Step 2: Production build**

Run:
```bash
pnpm build
```
Expected: build สำเร็จ ไม่มี error (หน้า / , /about, /services, /blog, /blog/[slug], /contact ถูก compile)

- [ ] **Step 3: รัน dev แล้วยิงทดสอบหน้า**

Run (background ใน controller; หรือ start แล้ว curl):
```bash
pnpm dev &
sleep 6
/usr/bin/grep -o "BrandName" <(curl -s http://localhost:3000) | /usr/bin/head -1
curl -s http://localhost:3000/blog | /usr/bin/grep -c "article-card"
curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/blog/welcome
curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/blog/does-not-exist
kill %1 2>/dev/null
```
Expected: หน้าแรกมี "BrandName"; /blog มี article-card อย่างน้อย 1 (จาก seed); /blog/welcome → 200; /blog/does-not-exist → 404

- [ ] **Step 4: Commit (ถ้ามีไฟล์ config เปลี่ยน เช่น lockfile)**

```bash
git add -A
git commit -m "chore: verify next.js + supabase integration" --allow-empty
```

---

## Self-review checklist (controller ทำหลังเขียนแผน)
- ครอบคลุม spec เฟส Next.js: component แยก ✓, ดึง articles (Home/Blog/Post) ✓, RLS public read published ✓, /blog/[slug] + 404 ✓, empty state ✓, deploy พร้อม (env + build) ✓
- contact form -> Supabase (เกินจาก spec เดิมที่ deferred แต่อยู่ในขอบเขต "เชื่อม database") ✓
- ไม่มี placeholder ค้าง; type `Article` ใช้สอดคล้องทุกไฟล์; ชื่อ `createSupabaseClient` ตรงกันทุกที่

## เฟสถัดไป (ไม่อยู่ในแผนนี้)
- Deploy ขึ้น Vercel (ใส่ env บน Vercel, ต่อ domain)
- หน้า admin จัดการบทความ (ตอนนี้ใช้ Supabase Dashboard)
- รูปปกบทความ (upload -> Supabase Storage)
```
