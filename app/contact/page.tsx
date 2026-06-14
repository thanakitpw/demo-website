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
