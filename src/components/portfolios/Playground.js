import Link from 'next/link';
import { Bricolage_Grotesque } from 'next/font/google';
import { firstName } from '@/data/members';
import { site } from '@/data/site';
import ProjectArt from '@/components/ProjectArt';
import ShardControls from './ShardControls';
import SkillBlocks from './SkillBlocks';
import s from './playground.module.css';

const font = Bricolage_Grotesque({ subsets: ['latin'], display: 'swap', preload: false });

// Frontend and 3D: nearly everything on the page can be played with.
export default function Playground({ member, projects, next }) {
  const name = firstName(member);
  return (
    <div className={`${font.className} ${s.page}`}>
      <section className={s.hero} data-stage="page" data-tone="lilac" data-material="glass">
        <div className="grab-zone" data-grab="" aria-hidden="true" />
        <div className={s.intro}>
          <h1>{name}</h1>
          <p className={s.role}>{member.role}{member.sample && <span className="sample">Sample profile</span>}</p>
          <p className={s.big}>{member.intro}</p>
          <p>{member.bio}</p>
        </div>
        <ShardControls className={s.controls} />
      </section>

      <section className={s.skills} data-stage="away" data-material="glass">
        <h2>Throw my skills around</h2>
        <SkillBlocks skills={member.skills} className={s.blocks} />
      </section>

      <section className={s.work} data-stage="away" data-material="glass">
        <h2>Things I helped build</h2>
        <ul>
          {projects.map((p) => (
            <li key={p.slug}>
              <Link href={`/work/${p.slug}`}>
                <span className={s.art}><ProjectArt project={p} sizes="(max-width: 820px) 92vw, 46vw" /></span>
                <b>{p.title}</b>
                <span>{p.team === 'all' ? 'With the whole team' : p.team.length > 1 ? 'With one teammate' : 'On my own'}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <nav className={s.end} data-stage="away" data-material="glass" aria-label="More">
        <a href={`mailto:${site.email}?subject=For ${name}`}>Write to {name}</a>
        <Link href={`/team/${next.slug}`}>Meet {firstName(next)}</Link>
      </nav>
    </div>
  );
}
