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
  title: 'Best Solutions Skill — โซลูชันสำหรับธุรกิจคุณ',
  description: 'เว็บไซต์บริษัท สไตล์ Modern Minimal',
  icons: { icon: '/logo.png' },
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
