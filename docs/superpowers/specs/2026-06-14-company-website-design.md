# Company Website — Design Spec

**วันที่:** 2026-06-14
**สถานะ:** รอ review

## ภาพรวม

เว็บไซต์บริษัทสำหรับธุรกิจ Product/Service สไตล์ **Modern Minimal** มีระบบบทความ (Blog) ที่เก็บเนื้อหาใน **Supabase**

**Workflow 2 เฟส:**
1. **เฟส HTML** — สร้างหน้าเว็บทุกหน้าเป็น static HTML + CSS ก่อน เพื่อ preview หน้าตา/ตรวจดีไซน์ให้นิ่ง (ข้อมูลบทความใช้ mockup, ฟอร์ม contact เป็น UI เปล่า)
2. **เฟส Next.js** — ยกขึ้น Next.js (App Router) ต่อ Supabase ดึงบทความจริง และต่อ backend ของฟอร์ม contact

## Design System

- **สี accent หลัก:** `#FA5A22` (ส้ม) — ใช้กับปุ่ม CTA, ลิงก์ active, badge, ไอคอน, แถบ CTA
  - สีรอง: `#FFEEE7` (ส้มอ่อนพื้นหลัง), `#1a1a1a` (ข้อความ/footer), `#fafafa`/`#fff` (พื้นหลัง), `#ececec` (เส้นขอบ), `#777`/`#999` (ข้อความรอง)
- **ฟอนต์:** IBM Plex Sans (อังกฤษ) + IBM Plex Sans Thai (ไทย) — น้ำหนัก 400/500/600/700
- **สไตล์:** มุมโค้ง (radius 8–14px), เว้นช่องไฟกว้าง, เงานุ่มเฉพาะปุ่มหลัก, การ์ดเส้นขอบบาง

## โครงแต่ละหน้า

### 1. Home (`/` → `index.html`)
- Navbar (sticky)
- Hero: badge + หัวข้อใหญ่ + ประโยคคุณค่า + 2 ปุ่ม (ดูบริการ / ติดต่อ)
- Trust bar: โลโก้ลูกค้า/พาร์ตเนอร์
- Services: 3 การ์ดบริการเด่น
- Why us: 3–4 จุดเด่น
- บทความล่าสุด: 3 การ์ด (HTML = mockup, Next.js = ดึงจาก Supabase)
- CTA band (แถบส้ม)
- Footer

### 2. About (`/about` → `about.html`)
- Hero สั้น
- เรื่องราว + วิสัยทัศน์/พันธกิจ
- สถิติตัวเลข (ปีก่อตั้ง, จำนวนลูกค้า ฯลฯ)
- ทีมงาน (รูป + ชื่อ + ตำแหน่ง)

### 3. Services (`/services` → `services.html`)
- Hero สั้น
- รายการบริการแบบเต็ม (การ์ดพร้อมรายละเอียด)
- ขั้นตอนการทำงาน (process 1→2→3→4)
- CTA

### 4. Blog list (`/blog` → `blog.html`)
- หัวเรื่อง
- Grid การ์ดบทความ (รูป, หัวข้อ, วันที่, สรุปย่อ)
  - HTML: การ์ด mockup
  - Next.js: ดึงจาก Supabase + pagination
- ตัวกรองหมวด/ค้นหา — *optional (เฟส Next.js)*

### 5. Blog post (`/blog/[slug]` → `blog-post.html` เป็นตัวอย่าง)
- รูปปก + หัวข้อ + วันที่ + ผู้เขียน
- เนื้อหาบทความ
- บทความที่เกี่ยวข้อง — *optional*

### 6. Contact (`/contact` → `contact.html`)
- ฟอร์มติดต่อ (ชื่อ, อีเมล, ข้อความ) — **เฟส HTML: UI เปล่า ยังไม่ submit จริง**
- ข้อมูลติดต่อ (ที่อยู่, เบอร์, อีเมล)
- ลิงก์ social

**ทุกหน้ามี:** Navbar + Footer (เนื้อหาเหมือนกัน)

## โครงสร้างไฟล์ — เฟส HTML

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
   └─ img/             (รูปภาพ/โลโก้)
```

- CSS ไฟล์เดียวรวม (custom properties สำหรับสี/ฟอนต์ เพื่อให้ยกไป Next.js ง่าย)
- Navbar/Footer ก๊อปเหมือนกันทุกหน้า (ยอมรับ duplication ในเฟส HTML เพราะจะกลายเป็น component ตอน Next.js)
- ฟอนต์โหลดผ่าน Google Fonts CDN

## Supabase — Data Model (ใช้จริงเฟส Next.js)

ตาราง `articles`:

| คอลัมน์ | ชนิด | หมายเหตุ |
|---|---|---|
| `id` | uuid (pk, default gen) | |
| `slug` | text (unique) | ใช้เป็น URL |
| `title` | text | หัวข้อ |
| `excerpt` | text | สรุปย่อ (แสดงในการ์ด) |
| `content` | text (markdown) | เนื้อหาเต็ม |
| `cover_image` | text (url) | รูปปก |
| `author` | text | ผู้เขียน |
| `published` | bool (default false) | แสดงเฉพาะที่ published |
| `published_at` | timestamptz | วันที่เผยแพร่ |
| `created_at` | timestamptz (default now) | |

- **การจัดการบทความ:** ใช้ Supabase Dashboard (table editor) เพิ่ม/แก้ไขโดยตรง — ยังไม่ทำหน้า admin
- **RLS:** เปิด row-level security, อนุญาต public อ่านเฉพาะแถวที่ `published = true`
- เฟส Next.js ดึงข้อมูลด้วย `@supabase/supabase-js` ฝั่ง server component

## สถาปัตยกรรมเฟส Next.js (อ้างอิงล่วงหน้า)

- Next.js App Router + TypeScript
- แปลงแต่ละ `.html` เป็น route; แยก Navbar/Footer/Card เป็น component ใช้ซ้ำ
- ย้าย `styles.css` เป็น global CSS (หรือ CSS Modules) คงตัวแปรสีเดิม
- หน้า Home + Blog list + Blog post ดึงข้อมูลจาก Supabase (server-side)
- ฟอร์ม Contact ต่อ backend (เลือกภายหลัง: เก็บ Supabase หรือส่งอีเมล)
- Deploy บน Vercel, ใส่ env: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Error Handling

- **เฟส HTML:** ลิงก์ภายในชี้ไฟล์จริงทุกอัน, รูปมี `alt`, layout responsive (mobile/tablet/desktop)
- **เฟส Next.js:** ถ้า Supabase ดึงไม่ได้ → แสดง empty state ("ยังไม่มีบทความ") ไม่ให้หน้าพัง; `/blog/[slug]` ที่ไม่พบ → 404

## Testing / เกณฑ์ตรวจรับ

**เฟส HTML:**
- ทุกหน้าเปิดได้, นำทางระหว่างหน้าได้ครบ
- Responsive ใช้ได้บนมือถือและ desktop
- สี #FA5A22 + IBM Plex Sans ถูกใช้ทั่วทั้งเว็บ
- ตรงกับ mockup ที่อนุมัติ

**เฟส Next.js:**
- บทความที่ `published=true` ใน Supabase แสดงบน /blog และ /blog/[slug]
- บทความล่าสุด 3 อันโชว์บนหน้า Home
- build ผ่าน + deploy ขึ้น Vercel ได้

## ขอบเขตที่ "ยังไม่ทำ" (YAGNI)

- หน้า admin / ระบบ login (จัดการผ่าน Supabase Dashboard)
- ระบบคอมเมนต์, ค้นหาขั้นสูง, multi-language
- e-commerce cart/checkout (เป็น company site ไม่ใช่ร้านค้าเต็มรูปแบบ)
- backend ฟอร์ม contact ในเฟส HTML
```
