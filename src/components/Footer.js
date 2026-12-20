import Link from 'next/link';
import { nav, site } from '@/data/site';
import { members, firstName } from '@/data/members';

export default function Footer() {
  return (
    <footer className="footer" data-stage="away">
      <div className="footer-grid">
        <p className="footer-line">{site.location}</p>
        <nav aria-label="Pages">
          {nav.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
        <nav aria-label="Team portfolios">
          {members.map((m) => <Link key={m.slug} href={`/team/${m.slug}`}>{firstName(m)}</Link>)}
        </nav>
        <nav aria-label="Contact">
          <a href={`mailto:${site.email}`}>Email</a>
          <a href={site.phoneHref}>{site.phone}</a>
          <a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        </nav>
      </div>
      <p className="footer-word" aria-hidden="true">Velvron</p>
      <div className="footer-base">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <Link href="/privacy-policy">Privacy</Link>
        <Link href="/terms-of-service">Terms</Link>
      </div>
    </footer>
  );
}
