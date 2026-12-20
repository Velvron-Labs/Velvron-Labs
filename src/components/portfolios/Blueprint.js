import Link from 'next/link';
import { IBM_Plex_Mono } from 'next/font/google';
import { firstName } from '@/data/members';
import { teamOf } from '@/data/projects';
import { site } from '@/data/site';
import SystemMap from './SystemMap';
import s from './blueprint.module.css';

const font = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '600'], display: 'swap', preload: false });

// Backend and systems: a technical drawing, sheet by sheet.
export default function Blueprint({ member, projects, next }) {
  const name = firstName(member);
  return (
    <div className={`${font.className} ${s.page}`}>
      <section className={s.hero} data-stage="page" data-tone="blueprint" data-material="wire">
        <div className="grab-zone" data-grab="" aria-hidden="true" />
        <div className={s.plate}>
          <h1>{member.name}</h1>
          <p className={s.lead}>{member.intro}</p>
          <dl>
            <div><dt>Role</dt><dd>{member.role}</dd></div>
            <div><dt>Notes</dt><dd>{member.bio}</dd></div>
            <div><dt>Tools</dt><dd>{member.skills.join(', ')}</dd></div>
            {member.sample && <div><dt>Status</dt><dd>Sample profile</dd></div>}
          </dl>
        </div>
      </section>

      <section className={s.sheet} data-stage="away" data-material="wire">
        <h2>How a request travels</h2>
        <p>Pick something a person might do, and follow it through the system. A simplified, illustrative drawing.</p>
        <SystemMap className={s.map} />
      </section>

      <section className={s.sheet} data-stage="away" data-material="wire">
        <h2>Built so far</h2>
        <ul className={s.specs}>
          {projects.map((p) => (
            <li key={p.slug}>
              <Link href={`/work/${p.slug}`}>
                <h3>{p.title}</h3>
                <dl>
                  <div><dt>Type</dt><dd>{p.type}, {p.year}</dd></div>
                  <div><dt>Stack</dt><dd>{p.stack.join(', ')}</dd></div>
                  <div><dt>Crew</dt><dd>{teamOf(p).map(firstName).join(', ')}</dd></div>
                  <div><dt>State</dt><dd>{p.sample ? 'Sample' : p.live ? 'Live' : 'Not public yet'}</dd></div>
                </dl>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <nav className={s.end} data-stage="away" data-material="wire" aria-label="More">
        <a href={`mailto:${site.email}?subject=For ${name}`}>Write to {name}</a>
        <Link href={`/team/${next.slug}`}>Next sheet: {firstName(next)}</Link>
      </nav>
    </div>
  );
}
