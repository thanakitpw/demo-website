import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <span className="footer-brand">
          <Image src="/logo.png" alt="Best Solutions Skill" width={28} height={28} className="brand-logo" />
          Best Solutions Skill © 2026
        </span>
        <span>Privacy · Terms · Facebook · LINE</span>
      </div>
    </footer>
  );
}
