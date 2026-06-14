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
