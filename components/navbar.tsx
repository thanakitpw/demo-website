'use client';
import Link from 'next/link';
import Image from 'next/image';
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
        <Link className="brand" href="/">
          <Image src="/logo.png" alt="Best Solutions Skill" width={40} height={40} className="brand-logo" priority />
          <span>Best Solutions</span>
        </Link>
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
