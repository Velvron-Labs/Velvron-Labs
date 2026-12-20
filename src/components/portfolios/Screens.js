import Link from 'next/link';
import { Figtree } from 'next/font/google';
import { firstName } from '@/data/members';
import { site } from '@/data/site';
import ProjectArt from '@/components/ProjectArt';
import Phone from './Phone';
import s from './screens.module.css';

const font = Figtree({ subsets: ['latin'], display: 'swap', preload: false });

// Mobile and product: the portfolio is a phone you can use.
export default function Screens({ member, projects, next }) {
  const name = firstName(member);
  return (
    <div className={`${font.className} ${s.page}`}>
      <section className={s.hero} data-stage="page" data-tone="peach" data-material="clay">
        <div className="grab-zone" data-grab="" aria-hidden="true" />
        <div className={s.intro}>
          <h1>Hi, I am {name}.</h1>
          <p className={s.big}>{member.intro}</p>
          <p>{member.bio}</p>
          <p className={s.role}>{member.role}{member.sample && <span className="sample">Sample profile</span>}</p>
        </div>
      </section>

      <section className={s.try} data-stage="away" data-material="clay">
        <div>
          <h2>Here is my phone</h2>
          <p>Every app on it is something I worked on. Tap one to open it.</p>
          <ul className={s.pills}>{member.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
        </div>
        <Phone projects={projects} styles={s} />
      </section>

      <section className={s.stack} data-stage="away" data-material="clay">
        <h2>Screen by screen</h2>
        <ul>
          {projects.map((p, i) => (
            <li key={p.slug} style={{ '--i': i }}>
              <Link href={`/work/${p.slug}`}>
                <ProjectArt project={p} sizes="(max-width: 820px) 80vw, 24rem" />
                <b>{p.title}</b>
                <span>{p.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <nav className={s.end} data-stage="away" data-material="clay" aria-label="More">
        <a href={`mailto:${site.email}?subject=For ${name}`}>Message {name}</a>
        <Link href={`/team/${next.slug}`}>Swipe to {firstName(next)}</Link>
      </nav>
    </div>
  );
}
