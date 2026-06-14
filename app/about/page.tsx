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
