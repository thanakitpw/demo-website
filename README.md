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
