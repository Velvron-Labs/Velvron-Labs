import Link from 'next/link';
import { Bodoni_Moda } from 'next/font/google';
import { firstName } from '@/data/members';
import { site } from '@/data/site';
import ProjectArt from '@/components/ProjectArt';
import s from './editorial.module.css';

const font = Bodoni_Moda({ subsets: ['latin'], style: ['normal', 'italic'], display: 'swap', preload: false });

// Product design and brand: laid out like a magazine, cover first.
export default function Editorial({ member, projects, next }) {
  const name = firstName(member);
  const [lead, ...rest] = projects;
  return (
    <div className={`${font.className} ${s.page}`}>
      <section className={s.cover} data-stage="page" data-tone="paper" data-material="paper">
        <div className="grab-zone" data-grab="" aria-hidden="true" />
        <h1>{name}</h1>
        <div className={s.lines}>
          <p className={s.headline}>{member.intro}</p>
          <p>{member.role}{member.sample && <span className="sample">Sample profile</span>}</p>
        </div>
      </section>

      <section className={s.letter} data-stage="away" data-material="paper">
        <h2>A note from the designer</h2>
        <div>
          <p className={s.drop}>{member.bio}</p>
          <p>{member.skills.slice(0, -1).join(', ')} and {member.skills.at(-1)}. The order changes with the project. The aim does not.</p>
        </div>
      </section>

      <section data-stage="away" data-material="paper" aria-label="Projects">
        <Link href={`/work/${lead.slug}`} className={s.feature}>
          <ProjectArt project={lead} sizes="100vw" />
          <span>
            <b>{lead.title}</b>
            <em>{lead.summary}</em>
          </span>
        </Link>
        <ul className={s.spreads}>
          {rest.map((p) => (
            <li key={p.slug}>
              <Link href={`/work/${p.slug}`}>
                <ProjectArt project={p} sizes="(max-width: 820px) 100vw, 60vw" />
                <span>
                  <b>{p.title}</b>
                  <em>{p.summary}</em>
                  <small>{p.type}, {p.year}</small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <nav className={s.end} data-stage="away" data-material="paper" aria-label="More">
        <a href={`mailto:${site.email}?subject=For ${name}`}>Letters to {name}</a>
        <Link href={`/team/${next.slug}`}>Turn the page to {firstName(next)}</Link>
      </nav>
    </div>
  );
}
