import { Archivo } from 'next/font/google';
import './globals.css';
import { site } from '@/data/site';
import Footer from '@/components/Footer';
import Loader from '@/components/Loader';
import Nav from '@/components/Nav';
import Stage from '@/components/Stage';
import Tracker from '@/components/Tracker';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Velvron Labs | Scattered ideas, made solid', template: '%s | Velvron Labs' },
  description: site.description,
  openGraph: { type: 'website', siteName: site.name, locale: 'en_GB' },
  twitter: { card: 'summary_large_image' },
};

export const viewport = { themeColor: '#070509' };

// Runs before first paint: skip the intro for returning visitors, and if the
// scripts never arrive, show the plain page instead of a stuck loader.
const boot = `(function(d){var c=d.classList;c.add('js');var s;try{s=localStorage.getItem('velvron-intro')}catch(e){}
c.add(s||location.pathname!=='/'||location.hash||matchMedia('(prefers-reduced-motion: reduce)').matches?'seen':'intro');
setTimeout(function(){if(!c.contains('entered')){c.remove('js','intro');c.add('seen')}},9000)})(document.documentElement)`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={archivo.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <a className="skip" href="#content">Skip to content</a>
        <Stage />
        <Nav />
        <main id="content" tabIndex={-1}>{children}</main>
        <Footer />
        <Loader />
        <Tracker />
      </body>
    </html>
  );
}
