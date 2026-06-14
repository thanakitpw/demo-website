# Company Website (HTML Phase) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** สร้างเว็บไซต์บริษัท static HTML 6 หน้า สไตล์ Modern Minimal (สี #FA5A22, ฟอนต์ IBM Plex Sans) เป็น preview ที่ใช้งาน/นำทางได้จริง ก่อนยกขึ้น Next.js + Supabase ในเฟสถัดไป

**Architecture:** Static HTML แต่ละหน้าเป็นไฟล์เดี่ยว แชร์ `assets/css/styles.css` ไฟล์เดียว (มี CSS custom properties สำหรับ design tokens เพื่อยกไป Next.js ง่าย) Navbar/Footer ทำซ้ำในแต่ละหน้า (ยอมรับ duplication ในเฟสนี้ — จะกลายเป็น component ตอน Next.js) ข้อมูลบทความเป็น mockup และฟอร์ม contact เป็น UI เปล่า

**Tech Stack:** HTML5, CSS3 (Flexbox/Grid, custom properties, media queries), Google Fonts (IBM Plex Sans / IBM Plex Sans Thai). ไม่มี build step, ไม่มี JS framework

อ้างอิง spec: `docs/superpowers/specs/2026-06-14-company-website-design.md`

---

## File Structure

```
/
├─ index.html          (Home)
├─ about.html
├─ services.html
├─ blog.html           (รายการบทความ)
├─ blog-post.html      (ตัวอย่างบทความเดี่ยว)
├─ contact.html
└─ assets/
   ├─ css/styles.css   (design system + layout ใช้ร่วมทุกหน้า)
   └─ img/.gitkeep
```

**Verification helper ที่ใช้ทั้งแผน** (macOS — ระวัง XAMPP shadow `head`/`grep`; ใช้ path เต็ม):
- เช็คว่า element มีอยู่: `/usr/bin/grep -c "ข้อความ" ไฟล์.html`
- เปิดดูในเบราว์เซอร์: `open ไฟล์.html`

---

### Task 0: เริ่มต้นโปรเจค + git

**Files:**
- Create: `.gitignore`
- Modify: ลบ `index.html` boilerplate เดิม (จะสร้างใหม่ใน Task 2)

- [ ] **Step 1: init git (ถ้ายังไม่ได้ init)**

Run:
```bash
cd /Users/thanakitchaithong/Developer/demo-website-ecommerce
git init
```
Expected: "Initialized empty Git repository" (หรือถ้า init แล้วก็ข้ามได้)

- [ ] **Step 2: สร้าง `.gitignore`**

```
.superpowers/
.DS_Store
node_modules/
.env
.env.local
.vercel/
```

- [ ] **Step 3: สร้างโฟลเดอร์ assets**

Run:
```bash
mkdir -p assets/css assets/img && touch assets/img/.gitkeep
```
Expected: ไม่มี error, มีโฟลเดอร์ `assets/css` และ `assets/img`

- [ ] **Step 4: Commit**

```bash
git add .gitignore assets/img/.gitkeep
git commit -m "chore: init project structure"
```

---

### Task 1: Design System CSS

สร้าง `assets/css/styles.css` รวม design tokens + ทุก component ที่ใช้ซ้ำ (reset, navbar, hero, buttons, cards, sections, footer, responsive)

**Files:**
- Create: `assets/css/styles.css`

- [ ] **Step 1: เขียน `assets/css/styles.css`**

```css
/* ===== Design Tokens ===== */
:root {
  --color-accent: #FA5A22;
  --color-accent-soft: #FFEEE7;
  --color-ink: #1a1a1a;
  --color-bg: #fafafa;
  --color-surface: #ffffff;
  --color-border: #ececec;
  --color-muted: #777777;
  --color-muted-2: #999999;
  --radius-sm: 8px;
  --radius-md: 9px;
  --radius-lg: 14px;
  --maxw: 960px;
  --font: 'IBM Plex Sans', 'IBM Plex Sans Thai', -apple-system, system-ui, sans-serif;
}

/* ===== Reset ===== */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  font-family: var(--font);
  color: var(--color-ink);
  background: var(--color-bg);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
a { color: inherit; text-decoration: none; }
img { max-width: 100%; display: block; }
.container { max-width: var(--maxw); margin: 0 auto; padding: 0 24px; }

/* ===== Buttons ===== */
.btn {
  display: inline-block; padding: 13px 28px; border-radius: var(--radius-md);
  font-size: 14px; font-weight: 600; cursor: pointer; border: 1px solid transparent;
  transition: transform .15s ease, box-shadow .15s ease;
}
.btn-primary { background: var(--color-accent); color: #fff; box-shadow: 0 8px 20px rgba(250,90,34,.28); }
.btn-primary:hover { transform: translateY(-2px); }
.btn-outline { background: transparent; color: var(--color-ink); border-color: #ddd; }
.btn-outline:hover { border-color: var(--color-accent); color: var(--color-accent); }
.btn-light { background: #fff; color: var(--color-accent); }

/* ===== Navbar ===== */
.navbar {
  position: sticky; top: 0; z-index: 50; background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
}
.navbar .container { display: flex; align-items: center; justify-content: space-between; padding-top: 16px; padding-bottom: 16px; }
.brand { font-weight: 700; font-size: 18px; letter-spacing: -.5px; }
.brand .diamond { color: var(--color-accent); }
.nav-links { display: flex; gap: 28px; font-size: 14px; color: #555; }
.nav-links a:hover { color: var(--color-accent); }
.nav-links a.active { color: var(--color-accent); font-weight: 600; }
.nav-toggle { display: none; background: none; border: 0; font-size: 22px; cursor: pointer; }

/* ===== Sections ===== */
.section { padding: 64px 0; }
.section-sm { padding: 48px 0; }
.section.surface { background: var(--color-surface); }
.section.muted { background: var(--color-bg); }
.section.dark { background: var(--color-ink); color: #fff; }
.section.accent { background: var(--color-accent); color: #fff; }
.eyebrow { font-size: 12px; letter-spacing: 1px; text-transform: uppercase; color: var(--color-accent); font-weight: 600; margin-bottom: 10px; }
.section-title { font-size: 30px; font-weight: 700; letter-spacing: -.8px; }
.center { text-align: center; }

/* ===== Hero ===== */
.hero { background: var(--color-surface); text-align: center; padding: 72px 0 64px; }
.badge { display: inline-block; background: var(--color-accent-soft); color: var(--color-accent); padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 600; margin-bottom: 20px; }
.hero h1 { font-size: 44px; font-weight: 700; letter-spacing: -1.5px; line-height: 1.1; max-width: 680px; margin: 0 auto 18px; }
.hero .lead { font-size: 16px; color: var(--color-muted); max-width: 480px; margin: 0 auto 32px; }
.hero-actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
.text-accent { color: var(--color-accent); }
.page-hero { background: var(--color-surface); text-align: center; padding: 56px 0; border-bottom: 1px solid var(--color-border); }
.page-hero h1 { font-size: 36px; font-weight: 700; letter-spacing: -1px; }
.page-hero p { color: var(--color-muted); margin-top: 10px; }

/* ===== Trust bar ===== */
.trust { display: flex; justify-content: center; gap: 40px; flex-wrap: wrap; padding: 24px; background: var(--color-bg); border-top: 1px solid var(--color-border); border-bottom: 1px solid var(--color-border); opacity: .55; font-size: 13px; font-weight: 600; }

/* ===== Grid + Cards ===== */
.grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
.card { border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: 28px; background: var(--color-surface); text-align: left; }
.card .icon { width: 42px; height: 42px; border-radius: 10px; background: var(--color-accent-soft); color: var(--color-accent); display: flex; align-items: center; justify-content: center; font-size: 20px; margin-bottom: 16px; }
.card h3 { font-weight: 600; font-size: 17px; margin-bottom: 8px; }
.card p { font-size: 13px; color: var(--color-muted); }

/* ===== Article cards ===== */
.article-card { background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-lg); overflow: hidden; text-align: left; transition: transform .15s ease; }
.article-card:hover { transform: translateY(-3px); }
.article-card .thumb { height: 160px; background: linear-gradient(135deg, var(--color-accent), #ff8a5c); }
.article-card .body { padding: 18px; }
.article-card .date { font-size: 11px; color: var(--color-accent); font-weight: 600; margin-bottom: 8px; }
.article-card h3 { font-weight: 600; font-size: 15px; margin-bottom: 6px; }
.article-card p { font-size: 12px; color: var(--color-muted-2); }

/* ===== Stats ===== */
.stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; text-align: center; }
.stat .num { font-size: 36px; font-weight: 700; color: var(--color-accent); }
.stat .label { font-size: 13px; color: var(--color-muted); }

/* ===== Process steps ===== */
.steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.step .n { width: 38px; height: 38px; border-radius: 50%; background: var(--color-accent); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700; margin-bottom: 12px; }

/* ===== CTA band ===== */
.cta-band { text-align: center; }
.cta-band h2 { font-size: 28px; font-weight: 700; letter-spacing: -.5px; margin-bottom: 14px; }
.cta-band p { color: #ffe2d6; margin-bottom: 26px; }

/* ===== Forms ===== */
.form { display: grid; gap: 16px; max-width: 480px; }
.form label { font-size: 13px; font-weight: 600; }
.form input, .form textarea { width: 100%; padding: 12px 14px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); font-family: var(--font); font-size: 14px; }
.form input:focus, .form textarea:focus { outline: 2px solid var(--color-accent); border-color: transparent; }
.contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: start; }
.contact-info p { color: var(--color-muted); margin-bottom: 8px; font-size: 14px; }

/* ===== Article body (blog post) ===== */
.post { max-width: 720px; margin: 0 auto; }
.post .cover { height: 280px; border-radius: var(--radius-lg); background: linear-gradient(135deg, var(--color-accent), #ff8a5c); margin-bottom: 28px; }
.post h1 { font-size: 36px; font-weight: 700; letter-spacing: -1px; margin-bottom: 12px; }
.post .meta { color: var(--color-muted-2); font-size: 13px; margin-bottom: 28px; }
.post .content p { margin-bottom: 18px; color: #333; }
.post .content h2 { font-size: 24px; margin: 28px 0 12px; }

/* ===== Footer ===== */
.footer { background: var(--color-ink); color: #888; font-size: 12px; }
.footer .container { display: flex; justify-content: space-between; padding-top: 32px; padding-bottom: 32px; flex-wrap: wrap; gap: 12px; }

/* ===== Utilities ===== */
.mt-40 { margin-top: 40px; }
.mt-24 { margin-top: 24px; }

/* ===== Responsive ===== */
@media (max-width: 768px) {
  .nav-links { display: none; }
  .nav-toggle { display: block; }
  .grid-3, .grid-2, .stats, .steps, .contact-grid { grid-template-columns: 1fr; }
  .hero h1 { font-size: 32px; }
  .section-title { font-size: 24px; }
}
```

- [ ] **Step 2: ตรวจว่ามี token และ component หลักครบ**

Run:
```bash
/usr/bin/grep -c -E "(--color-accent: #FA5A22|IBM Plex Sans|\.navbar|\.btn-primary|\.article-card|@media)" assets/css/styles.css
```
Expected: ผลลัพธ์ >= 6 (เจอทุก pattern)

- [ ] **Step 3: Commit**

```bash
git add assets/css/styles.css
git commit -m "feat: add design system stylesheet"
```

---

### Task 2: Home page (`index.html`)

**Files:**
- Create: `index.html` (เขียนทับ boilerplate เดิม)

- [ ] **Step 1: เขียน `index.html`**

```html
<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BrandName — โซลูชันสำหรับธุรกิจคุณ</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Sans+Thai:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/styles.css">
</head>
<body>
  <!-- NAVBAR -->
  <header class="navbar">
    <div class="container">
      <a class="brand" href="index.html"><span class="diamond">◆</span> BrandName</a>
      <nav class="nav-links">
        <a href="index.html" class="active">Home</a>
        <a href="about.html">About</a>
        <a href="services.html">Services</a>
        <a href="blog.html">Blog</a>
        <a href="contact.html">Contact</a>
      </nav>
      <a href="contact.html" class="btn btn-primary">เริ่มต้นใช้งาน</a>
    </div>
  </header>

  <!-- HERO -->
  <section class="hero">
    <div class="container">
      <span class="badge">✦ โซลูชันสำหรับธุรกิจคุณ</span>
      <h1>หัวข้อใหญ่ดึงดูดใจ บอกคุณค่าของ<span class="text-accent">สินค้า/บริการ</span></h1>
      <p class="lead">ประโยคสั้นๆ อธิบายว่าเราช่วยลูกค้าได้อย่างไร กระชับ ชัดเจน</p>
      <div class="hero-actions">
        <a href="services.html" class="btn btn-primary">ดูสินค้า/บริการ →</a>
        <a href="contact.html" class="btn btn-outline">ติดต่อเรา</a>
      </div>
    </div>
  </section>

  <!-- TRUST BAR -->
  <div class="trust"><span>LOGO</span><span>LOGO</span><span>LOGO</span><span>LOGO</span><span>LOGO</span></div>

  <!-- SERVICES -->
  <section class="section surface center">
    <div class="container">
      <div class="eyebrow">บริการของเรา</div>
      <h2 class="section-title">สิ่งที่เราช่วยคุณได้</h2>
      <div class="grid-3 mt-40">
        <div class="card"><div class="icon">◆</div><h3>บริการ 1</h3><p>คำอธิบายสั้นๆ ของบริการนี้ บอกประโยชน์ที่ลูกค้าได้รับ</p></div>
        <div class="card"><div class="icon">◆</div><h3>บริการ 2</h3><p>คำอธิบายสั้นๆ ของบริการนี้ บอกประโยชน์ที่ลูกค้าได้รับ</p></div>
        <div class="card"><div class="icon">◆</div><h3>บริการ 3</h3><p>คำอธิบายสั้นๆ ของบริการนี้ บอกประโยชน์ที่ลูกค้าได้รับ</p></div>
      </div>
    </div>
  </section>

  <!-- WHY US -->
  <section class="section muted center">
    <div class="container">
      <div class="eyebrow">ทำไมต้องเลือกเรา</div>
      <h2 class="section-title">จุดเด่นของเรา</h2>
      <div class="grid-3 mt-40">
        <div class="card"><div class="icon">✓</div><h3>คุณภาพมาตรฐาน</h3><p>คำอธิบายจุดเด่นข้อนี้</p></div>
        <div class="card"><div class="icon">✓</div><h3>ทีมงานมืออาชีพ</h3><p>คำอธิบายจุดเด่นข้อนี้</p></div>
        <div class="card"><div class="icon">✓</div><h3>บริการหลังการขาย</h3><p>คำอธิบายจุดเด่นข้อนี้</p></div>
      </div>
    </div>
  </section>

  <!-- LATEST ARTICLES -->
  <section class="section surface center">
    <div class="container">
      <div class="eyebrow">บทความล่าสุด</div>
      <h2 class="section-title">ความรู้ &amp; ข่าวสาร</h2>
      <div class="grid-3 mt-40">
        <a class="article-card" href="blog-post.html"><div class="thumb"></div><div class="body"><div class="date">14 มิ.ย. 2026</div><h3>หัวข้อบทความตัวอย่าง 1</h3><p>สรุปย่อของบทความ บอกใจความสำคัญสั้นๆ...</p></div></a>
        <a class="article-card" href="blog-post.html"><div class="thumb"></div><div class="body"><div class="date">12 มิ.ย. 2026</div><h3>หัวข้อบทความตัวอย่าง 2</h3><p>สรุปย่อของบทความ บอกใจความสำคัญสั้นๆ...</p></div></a>
        <a class="article-card" href="blog-post.html"><div class="thumb"></div><div class="body"><div class="date">9 มิ.ย. 2026</div><h3>หัวข้อบทความตัวอย่าง 3</h3><p>สรุปย่อของบทความ บอกใจความสำคัญสั้นๆ...</p></div></a>
      </div>
      <div class="mt-24"><a href="blog.html" class="btn btn-outline">ดูบทความทั้งหมด →</a></div>
    </div>
  </section>

  <!-- CTA -->
  <section class="section accent cta-band">
    <div class="container">
      <h2>พร้อมเริ่มต้นกับเราหรือยัง?</h2>
      <p>ติดต่อทีมงานเพื่อรับคำปรึกษาฟรี</p>
      <a href="contact.html" class="btn btn-light">ติดต่อเรา →</a>
    </div>
  </section>

  <!-- FOOTER -->
  <footer class="footer">
    <div class="container">
      <span><span class="diamond" style="color:var(--color-accent)">◆</span> BrandName © 2026</span>
      <span>Privacy · Terms · Facebook · LINE</span>
    </div>
  </footer>
</body>
</html>
```

- [ ] **Step 2: ตรวจ section ครบและลิงก์ถูก**

Run:
```bash
/usr/bin/grep -c -E "(class=\"hero\"|บริการของเรา|บทความล่าสุด|cta-band|class=\"footer\"|href=\"blog.html\"|href=\"contact.html\")" index.html
```
Expected: >= 7

- [ ] **Step 3: เปิดดูในเบราว์เซอร์**

Run: `open index.html`
Expected: เห็นหน้า Home สี #FA5A22 + IBM Plex Sans ตรงกับ mockup ที่อนุมัติ (navbar, hero, services, why us, บทความ, CTA, footer)

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: add home page"
```

---

### Task 3: About page (`about.html`)

**Files:**
- Create: `about.html`

- [ ] **Step 1: เขียน `about.html`**

> Navbar/Footer เหมือน `index.html` ทุกประการ ยกเว้น `class="active"` ย้ายไปที่ลิงก์ `about.html`

```html
<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>เกี่ยวกับเรา — BrandName</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Sans+Thai:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/styles.css">
</head>
<body>
  <header class="navbar">
    <div class="container">
      <a class="brand" href="index.html"><span class="diamond">◆</span> BrandName</a>
      <nav class="nav-links">
        <a href="index.html">Home</a>
        <a href="about.html" class="active">About</a>
        <a href="services.html">Services</a>
        <a href="blog.html">Blog</a>
        <a href="contact.html">Contact</a>
      </nav>
      <a href="contact.html" class="btn btn-primary">เริ่มต้นใช้งาน</a>
    </div>
  </header>

  <section class="page-hero">
    <div class="container"><h1>เกี่ยวกับเรา</h1><p>เราคือใคร และเราเชื่อในอะไร</p></div>
  </section>

  <section class="section surface">
    <div class="container grid-2">
      <div>
        <div class="eyebrow">เรื่องราวของเรา</div>
        <h2 class="section-title">สร้างคุณค่าให้ลูกค้ามาตั้งแต่วันแรก</h2>
        <p style="color:var(--color-muted);margin-top:16px;">ย่อหน้าเล่าเรื่องราวบริษัท ความเป็นมา และสิ่งที่เรามุ่งมั่น เขียนให้กระชับและจริงใจ</p>
        <p style="color:var(--color-muted);margin-top:12px;">ย่อหน้าที่สองขยายความเพิ่มเติมเกี่ยวกับวิสัยทัศน์ระยะยาว</p>
      </div>
      <div class="card">
        <h3>วิสัยทัศน์</h3><p>ข้อความวิสัยทัศน์ขององค์กร</p>
        <h3 style="margin-top:20px;">พันธกิจ</h3><p>ข้อความพันธกิจขององค์กร</p>
      </div>
    </div>
  </section>

  <section class="section muted">
    <div class="container stats">
      <div class="stat"><div class="num">2015</div><div class="label">ปีก่อตั้ง</div></div>
      <div class="stat"><div class="num">500+</div><div class="label">ลูกค้า</div></div>
      <div class="stat"><div class="num">50+</div><div class="label">ทีมงาน</div></div>
      <div class="stat"><div class="num">99%</div><div class="label">ความพึงพอใจ</div></div>
    </div>
  </section>

  <section class="section surface center">
    <div class="container">
      <div class="eyebrow">ทีมงาน</div>
      <h2 class="section-title">คนเบื้องหลัง</h2>
      <div class="grid-3 mt-40">
        <div class="card center"><div class="icon" style="margin:0 auto 16px;border-radius:50%;width:64px;height:64px;">👤</div><h3>ชื่อ–สกุล</h3><p>ตำแหน่ง</p></div>
        <div class="card center"><div class="icon" style="margin:0 auto 16px;border-radius:50%;width:64px;height:64px;">👤</div><h3>ชื่อ–สกุล</h3><p>ตำแหน่ง</p></div>
        <div class="card center"><div class="icon" style="margin:0 auto 16px;border-radius:50%;width:64px;height:64px;">👤</div><h3>ชื่อ–สกุล</h3><p>ตำแหน่ง</p></div>
      </div>
    </div>
  </section>

  <footer class="footer">
    <div class="container">
      <span><span class="diamond" style="color:var(--color-accent)">◆</span> BrandName © 2026</span>
      <span>Privacy · Terms · Facebook · LINE</span>
    </div>
  </footer>
</body>
</html>
```

- [ ] **Step 2: ตรวจเนื้อหา + active link**

Run:
```bash
/usr/bin/grep -c -E "(เกี่ยวกับเรา|วิสัยทัศน์|class=\"stats\"|ทีมงาน|about.html\" class=\"active\")" about.html
```
Expected: >= 5

- [ ] **Step 3: เปิดดู**

Run: `open about.html`
Expected: หน้า About แสดงครบ navbar (About active), hero, เรื่องราว, สถิติ, ทีมงาน, footer

- [ ] **Step 4: Commit**

```bash
git add about.html
git commit -m "feat: add about page"
```

---

### Task 4: Services page (`services.html`)

**Files:**
- Create: `services.html`

- [ ] **Step 1: เขียน `services.html`**

```html
<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>บริการ — BrandName</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Sans+Thai:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/styles.css">
</head>
<body>
  <header class="navbar">
    <div class="container">
      <a class="brand" href="index.html"><span class="diamond">◆</span> BrandName</a>
      <nav class="nav-links">
        <a href="index.html">Home</a>
        <a href="about.html">About</a>
        <a href="services.html" class="active">Services</a>
        <a href="blog.html">Blog</a>
        <a href="contact.html">Contact</a>
      </nav>
      <a href="contact.html" class="btn btn-primary">เริ่มต้นใช้งาน</a>
    </div>
  </header>

  <section class="page-hero">
    <div class="container"><h1>บริการของเรา</h1><p>โซลูชันครบวงจรที่ออกแบบมาเพื่อธุรกิจคุณ</p></div>
  </section>

  <section class="section surface">
    <div class="container grid-2">
      <div class="card"><div class="icon">◆</div><h3>บริการ 1</h3><p>รายละเอียดบริการแบบเต็ม อธิบายขอบเขตงาน สิ่งที่ลูกค้าจะได้รับ และเหมาะกับใคร</p></div>
      <div class="card"><div class="icon">◆</div><h3>บริการ 2</h3><p>รายละเอียดบริการแบบเต็ม อธิบายขอบเขตงาน สิ่งที่ลูกค้าจะได้รับ และเหมาะกับใคร</p></div>
      <div class="card"><div class="icon">◆</div><h3>บริการ 3</h3><p>รายละเอียดบริการแบบเต็ม อธิบายขอบเขตงาน สิ่งที่ลูกค้าจะได้รับ และเหมาะกับใคร</p></div>
      <div class="card"><div class="icon">◆</div><h3>บริการ 4</h3><p>รายละเอียดบริการแบบเต็ม อธิบายขอบเขตงาน สิ่งที่ลูกค้าจะได้รับ และเหมาะกับใคร</p></div>
    </div>
  </section>

  <section class="section muted center">
    <div class="container">
      <div class="eyebrow">ขั้นตอนการทำงาน</div>
      <h2 class="section-title">ทำงานกับเราอย่างไร</h2>
      <div class="steps mt-40">
        <div class="step card"><div class="n">1</div><h3>ปรึกษา</h3><p>พูดคุยความต้องการ</p></div>
        <div class="step card"><div class="n">2</div><h3>วางแผน</h3><p>เสนอแนวทาง</p></div>
        <div class="step card"><div class="n">3</div><h3>ลงมือ</h3><p>ดำเนินงาน</p></div>
        <div class="step card"><div class="n">4</div><h3>ส่งมอบ</h3><p>ติดตามผล</p></div>
      </div>
    </div>
  </section>

  <section class="section accent cta-band">
    <div class="container">
      <h2>สนใจบริการของเรา?</h2>
      <p>ติดต่อรับใบเสนอราคาฟรี</p>
      <a href="contact.html" class="btn btn-light">ขอใบเสนอราคา →</a>
    </div>
  </section>

  <footer class="footer">
    <div class="container">
      <span><span class="diamond" style="color:var(--color-accent)">◆</span> BrandName © 2026</span>
      <span>Privacy · Terms · Facebook · LINE</span>
    </div>
  </footer>
</body>
</html>
```

- [ ] **Step 2: ตรวจเนื้อหา**

Run:
```bash
/usr/bin/grep -c -E "(บริการของเรา|ขั้นตอนการทำงาน|class=\"steps\"|cta-band|services.html\" class=\"active\")" services.html
```
Expected: >= 5

- [ ] **Step 3: เปิดดู**

Run: `open services.html`
Expected: หน้า Services: hero, การ์ดบริการ 4 อัน, ขั้นตอน 1-4, CTA, footer

- [ ] **Step 4: Commit**

```bash
git add services.html
git commit -m "feat: add services page"
```

---

### Task 5: Blog list page (`blog.html`)

**Files:**
- Create: `blog.html`

- [ ] **Step 1: เขียน `blog.html`**

```html
<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>บทความ — BrandName</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Sans+Thai:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/styles.css">
</head>
<body>
  <header class="navbar">
    <div class="container">
      <a class="brand" href="index.html"><span class="diamond">◆</span> BrandName</a>
      <nav class="nav-links">
        <a href="index.html">Home</a>
        <a href="about.html">About</a>
        <a href="services.html">Services</a>
        <a href="blog.html" class="active">Blog</a>
        <a href="contact.html">Contact</a>
      </nav>
      <a href="contact.html" class="btn btn-primary">เริ่มต้นใช้งาน</a>
    </div>
  </header>

  <section class="page-hero">
    <div class="container"><h1>บทความ</h1><p>ความรู้ ข่าวสาร และเทรนด์ในวงการ</p></div>
  </section>

  <section class="section surface">
    <div class="container">
      <div class="grid-3">
        <a class="article-card" href="blog-post.html"><div class="thumb"></div><div class="body"><div class="date">14 มิ.ย. 2026</div><h3>หัวข้อบทความตัวอย่าง 1</h3><p>สรุปย่อของบทความ...</p></div></a>
        <a class="article-card" href="blog-post.html"><div class="thumb"></div><div class="body"><div class="date">12 มิ.ย. 2026</div><h3>หัวข้อบทความตัวอย่าง 2</h3><p>สรุปย่อของบทความ...</p></div></a>
        <a class="article-card" href="blog-post.html"><div class="thumb"></div><div class="body"><div class="date">9 มิ.ย. 2026</div><h3>หัวข้อบทความตัวอย่าง 3</h3><p>สรุปย่อของบทความ...</p></div></a>
        <a class="article-card" href="blog-post.html"><div class="thumb"></div><div class="body"><div class="date">5 มิ.ย. 2026</div><h3>หัวข้อบทความตัวอย่าง 4</h3><p>สรุปย่อของบทความ...</p></div></a>
        <a class="article-card" href="blog-post.html"><div class="thumb"></div><div class="body"><div class="date">1 มิ.ย. 2026</div><h3>หัวข้อบทความตัวอย่าง 5</h3><p>สรุปย่อของบทความ...</p></div></a>
        <a class="article-card" href="blog-post.html"><div class="thumb"></div><div class="body"><div class="date">28 พ.ค. 2026</div><h3>หัวข้อบทความตัวอย่าง 6</h3><p>สรุปย่อของบทความ...</p></div></a>
      </div>
      <div class="center mt-40" style="display:flex;gap:8px;justify-content:center;">
        <span class="btn btn-primary">1</span>
        <span class="btn btn-outline">2</span>
        <span class="btn btn-outline">3</span>
        <span class="btn btn-outline">→</span>
      </div>
    </div>
  </section>

  <footer class="footer">
    <div class="container">
      <span><span class="diamond" style="color:var(--color-accent)">◆</span> BrandName © 2026</span>
      <span>Privacy · Terms · Facebook · LINE</span>
    </div>
  </footer>
</body>
</html>
```

- [ ] **Step 2: ตรวจ grid บทความ + pagination**

Run:
```bash
/usr/bin/grep -c "article-card" blog.html
```
Expected: 6

- [ ] **Step 3: เปิดดู**

Run: `open blog.html`
Expected: หน้า Blog: grid การ์ดบทความ 6 อัน + pagination, ทุกการ์ดลิงก์ไป blog-post.html

- [ ] **Step 4: Commit**

```bash
git add blog.html
git commit -m "feat: add blog list page"
```

---

### Task 6: Blog post page (`blog-post.html`)

**Files:**
- Create: `blog-post.html`

- [ ] **Step 1: เขียน `blog-post.html`**

```html
<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>หัวข้อบทความตัวอย่าง — BrandName</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Sans+Thai:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/styles.css">
</head>
<body>
  <header class="navbar">
    <div class="container">
      <a class="brand" href="index.html"><span class="diamond">◆</span> BrandName</a>
      <nav class="nav-links">
        <a href="index.html">Home</a>
        <a href="about.html">About</a>
        <a href="services.html">Services</a>
        <a href="blog.html" class="active">Blog</a>
        <a href="contact.html">Contact</a>
      </nav>
      <a href="contact.html" class="btn btn-primary">เริ่มต้นใช้งาน</a>
    </div>
  </header>

  <article class="section surface">
    <div class="container post">
      <a href="blog.html" style="color:var(--color-accent);font-size:13px;font-weight:600;">← กลับไปหน้าบทความ</a>
      <div class="cover mt-24"></div>
      <h1>หัวข้อบทความตัวอย่าง</h1>
      <div class="meta">14 มิ.ย. 2026 · โดย ชื่อผู้เขียน</div>
      <div class="content">
        <p>ย่อหน้าเปิดของบทความ เกริ่นนำเนื้อหาที่ผู้อ่านจะได้รับ เขียนให้ชวนอ่านต่อ</p>
        <h2>หัวข้อย่อย</h2>
        <p>เนื้อหาส่วนนี้อธิบายรายละเอียด เป็น placeholder ที่จะถูกแทนด้วยเนื้อหาจริงจาก Supabase ในเฟส Next.js</p>
        <p>อีกย่อหน้าหนึ่งเพื่อแสดงระยะห่างและการอ่าน</p>
        <h2>สรุป</h2>
        <p>ย่อหน้าปิดท้าย สรุปใจความและชวนให้ลงมือทำ</p>
      </div>
    </div>
  </article>

  <section class="section muted center">
    <div class="container">
      <div class="eyebrow">บทความที่เกี่ยวข้อง</div>
      <h2 class="section-title">อ่านต่อ</h2>
      <div class="grid-3 mt-40">
        <a class="article-card" href="blog-post.html"><div class="thumb"></div><div class="body"><div class="date">12 มิ.ย. 2026</div><h3>บทความที่เกี่ยวข้อง 1</h3><p>สรุปย่อ...</p></div></a>
        <a class="article-card" href="blog-post.html"><div class="thumb"></div><div class="body"><div class="date">9 มิ.ย. 2026</div><h3>บทความที่เกี่ยวข้อง 2</h3><p>สรุปย่อ...</p></div></a>
        <a class="article-card" href="blog-post.html"><div class="thumb"></div><div class="body"><div class="date">5 มิ.ย. 2026</div><h3>บทความที่เกี่ยวข้อง 3</h3><p>สรุปย่อ...</p></div></a>
      </div>
    </div>
  </section>

  <footer class="footer">
    <div class="container">
      <span><span class="diamond" style="color:var(--color-accent)">◆</span> BrandName © 2026</span>
      <span>Privacy · Terms · Facebook · LINE</span>
    </div>
  </footer>
</body>
</html>
```

- [ ] **Step 2: ตรวจเนื้อหา**

Run:
```bash
/usr/bin/grep -c -E "(class=\"post\"|class=\"cover|class=\"meta\"|บทความที่เกี่ยวข้อง|กลับไปหน้าบทความ)" blog-post.html
```
Expected: >= 5

- [ ] **Step 3: เปิดดู**

Run: `open blog-post.html`
Expected: หน้าบทความเดี่ยว: ปุ่มกลับ, cover, หัวข้อ, meta, เนื้อหา, บทความเกี่ยวข้อง, footer

- [ ] **Step 4: Commit**

```bash
git add blog-post.html
git commit -m "feat: add blog post page"
```

---

### Task 7: Contact page (`contact.html`)

**Files:**
- Create: `contact.html`

> ฟอร์มเป็น UI เปล่า — ใส่ `onsubmit="return false;"` กันการ submit จริง (backend จะต่อในเฟส Next.js)

- [ ] **Step 1: เขียน `contact.html`**

```html
<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ติดต่อเรา — BrandName</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Sans+Thai:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/styles.css">
</head>
<body>
  <header class="navbar">
    <div class="container">
      <a class="brand" href="index.html"><span class="diamond">◆</span> BrandName</a>
      <nav class="nav-links">
        <a href="index.html">Home</a>
        <a href="about.html">About</a>
        <a href="services.html">Services</a>
        <a href="blog.html">Blog</a>
        <a href="contact.html" class="active">Contact</a>
      </nav>
      <a href="contact.html" class="btn btn-primary">เริ่มต้นใช้งาน</a>
    </div>
  </header>

  <section class="page-hero">
    <div class="container"><h1>ติดต่อเรา</h1><p>มีคำถาม? เราพร้อมช่วยเหลือคุณ</p></div>
  </section>

  <section class="section surface">
    <div class="container contact-grid">
      <form class="form" onsubmit="return false;">
        <div><label for="name">ชื่อ</label><input id="name" type="text" placeholder="ชื่อของคุณ"></div>
        <div><label for="email">อีเมล</label><input id="email" type="email" placeholder="you@example.com"></div>
        <div><label for="msg">ข้อความ</label><textarea id="msg" rows="5" placeholder="พิมพ์ข้อความ..."></textarea></div>
        <button type="submit" class="btn btn-primary">ส่งข้อความ</button>
      </form>
      <div class="contact-info">
        <div class="eyebrow">ข้อมูลติดต่อ</div>
        <h2 class="section-title" style="margin-bottom:20px;">ช่องทางอื่น</h2>
        <p>📍 123 ถนนตัวอย่าง เขตตัวอย่าง กรุงเทพฯ 10000</p>
        <p>📞 02-xxx-xxxx</p>
        <p>✉️ hello@brandname.com</p>
        <p style="margin-top:16px;">Facebook · LINE · Instagram</p>
      </div>
    </div>
  </section>

  <footer class="footer">
    <div class="container">
      <span><span class="diamond" style="color:var(--color-accent)">◆</span> BrandName © 2026</span>
      <span>Privacy · Terms · Facebook · LINE</span>
    </div>
  </footer>
</body>
</html>
```

- [ ] **Step 2: ตรวจฟอร์ม + กัน submit**

Run:
```bash
/usr/bin/grep -c -E "(onsubmit=\"return false;\"|<input|<textarea|ข้อมูลติดต่อ|contact.html\" class=\"active\")" contact.html
```
Expected: >= 5

- [ ] **Step 3: เปิดดู**

Run: `open contact.html`
Expected: หน้า Contact: ฟอร์ม (ชื่อ/อีเมล/ข้อความ) ด้านซ้าย, ข้อมูลติดต่อด้านขวา; กดส่งแล้วไม่มีอะไรเกิดขึ้น (ไม่ reload)

- [ ] **Step 4: Commit**

```bash
git add contact.html
git commit -m "feat: add contact page"
```

---

### Task 8: ตรวจรับรวม (cross-page) + README

**Files:**
- Create: `README.md`

- [ ] **Step 1: ตรวจว่าทุกหน้าลิงก์หากันครบ (ไม่มีลิงก์ตาย)**

Run:
```bash
for f in index about services blog blog-post contact; do
  echo "== $f.html =="; /usr/bin/grep -o -E 'href="[a-z-]+\.html"' $f.html | sort -u
done
```
Expected: ทุกหน้าอ้างถึงไฟล์ที่มีอยู่จริง (index, about, services, blog, blog-post, contact) — ไม่มีชื่อไฟล์แปลกปลอม

- [ ] **Step 2: ตรวจว่าทุกหน้าใช้ stylesheet + ฟอนต์เดียวกัน**

Run:
```bash
/usr/bin/grep -L "assets/css/styles.css" index.html about.html services.html blog.html blog-post.html contact.html
```
Expected: ไม่มี output (แปลว่าทุกไฟล์มี link stylesheet ครบ)

- [ ] **Step 3: เปิดทุกหน้าไล่กดเมนูเทียบ mockup**

Run: `open index.html`
Expected: คลิกเมนู Home/About/Services/Blog/Contact สลับหน้าได้ครบ, การ์ดบทความ → blog-post, ปุ่ม CTA → contact; ลองย่อหน้าจอ < 768px เมนูยุบ/กริดเป็นคอลัมน์เดียว; สี #FA5A22 + IBM Plex Sans ทั่วทุกหน้า

- [ ] **Step 4: เขียน `README.md`**

```markdown
# Company Website

เว็บไซต์บริษัท สไตล์ Modern Minimal (สี #FA5A22, ฟอนต์ IBM Plex Sans)

## เฟส HTML (ปัจจุบัน)
Static HTML 6 หน้า: Home, About, Services, Blog, Blog post, Contact
เปิดดู: เปิด `index.html` ในเบราว์เซอร์ได้เลย (ไม่มี build step)

## โครงสร้าง
- `index.html` / `about.html` / `services.html` / `blog.html` / `blog-post.html` / `contact.html`
- `assets/css/styles.css` — design system + layout ใช้ร่วมทุกหน้า

## เฟสถัดไป (Next.js + Supabase)
ดู spec: `docs/superpowers/specs/2026-06-14-company-website-design.md`
- ยกขึ้น Next.js App Router, แยก Navbar/Footer/Card เป็น component
- บทความดึงจาก Supabase (ตาราง `articles`)
- ต่อ backend ฟอร์ม contact
```

- [ ] **Step 5: Commit**

```bash
git add README.md
git commit -m "docs: add README and finalize HTML phase"
```

---

## เฟสถัดไป (ไม่อยู่ในแผนนี้)

หลัง HTML phase ผ่าน review จะเขียนแผนแยกสำหรับ **Next.js + Supabase**:
- scaffold Next.js (App Router, TypeScript), ย้าย CSS, แตก component
- ตั้ง Supabase project + ตาราง `articles` + RLS (public อ่านเฉพาะ `published=true`)
- หน้า Home/Blog/Blog post ดึงข้อมูลจริง, `/blog/[slug]` dynamic route + 404
- ต่อ backend ฟอร์ม contact, deploy Vercel
```
