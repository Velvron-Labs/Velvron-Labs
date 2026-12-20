'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { nav, site } from '@/data/site';
import { LogoMark } from './Logo';
import Magnetic from './Magnetic';

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Out of the way when reading down, back as soon as you scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) < 8) return;
      setHidden(y > last && y > 160);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    const wide = window.matchMedia('(min-width: 821px)');
    const onWide = () => setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  const close = () => setOpen(false);
  const current = (href) => (pathname === href || pathname.startsWith(`${href}/`) ? 'page' : undefined);

  return (
    <header className="nav" data-hidden={hidden && !open ? '' : undefined} data-open={open ? '' : undefined} data-scrolled={scrolled ? '' : undefined}>
      <Magnetic>
        <Link href="/" className="nav-home" onClick={close} aria-label="Velvron Labs, home">
          <LogoMark />
          <span>Velvron Labs</span>
        </Link>
      </Magnetic>

      <nav className="nav-links" aria-label="Main">
        {nav.map((item) => (
          <Magnetic key={item.href}>
            <Link href={item.href} aria-current={current(item.href)}>{item.label}</Link>
          </Magnetic>
        ))}
      </nav>

      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? 'Close' : 'Menu'}
      </button>

      <div id="menu" className="menu" inert={!open}>
        <nav aria-label="Menu">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={close}>{item.label}</Link>
          ))}
        </nav>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </div>
    </header>
  );
}
