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
