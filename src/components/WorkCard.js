'use client';

import Link from 'next/link';
import { teamOf } from '@/data/projects';
import { firstName } from '@/data/members';
import ProjectArt from './ProjectArt';

function tilt(e) {
  if (e.pointerType !== 'mouse') return;
  const el = e.currentTarget;
  const box = el.getBoundingClientRect();
  const x = (e.clientX - box.left) / box.width - 0.5;
  const y = (e.clientY - box.top) / box.height - 0.5;
  el.style.setProperty('--rx', `${y * -5}deg`);
  el.style.setProperty('--ry', `${x * 7}deg`);
  el.style.setProperty('--mx', `${x * -18}px`);
  el.style.setProperty('--my', `${y * -14}px`);
}

function level(e) {
  ['--rx', '--ry', '--mx', '--my'].forEach((name) => e.currentTarget.style.removeProperty(name));
}

export function Crew({ project }) {
  const team = teamOf(project);
  return (
    <ul className="crew" aria-label="Built by">
      {team.map((m) => (
        <li key={m.slug}>
          <Link href={`/team/${m.slug}`} style={{ '--c': m.color }}>
            <i aria-hidden="true">{m.name[0]}</i>
            {firstName(m)}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function WorkCard({ project, heading: Heading = 'h3', priority }) {
  return (
    <article className="card" onPointerMove={tilt} onPointerLeave={level}>
      <div className="card-inner">
        <Link href={`/work/${project.slug}`} className="card-art" tabIndex={-1} aria-hidden="true">
          <ProjectArt project={project} sizes="(max-width: 820px) 100vw, 60vw" priority={priority} />
        </Link>
        <div className="card-body">
          <p className="card-meta">
            {project.type}, {project.year}
            {project.sample && <span className="sample">Sample</span>}
          </p>
          <Heading className="card-title">
            <Link href={`/work/${project.slug}`}>{project.title}</Link>
          </Heading>
          <p className="card-text">{project.summary}</p>
          <Crew project={project} />
          <div className="card-links">
            <Link href={`/work/${project.slug}`} className="text-link" aria-label={`About ${project.title}`}>About the project</Link>
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-link" aria-label={`Visit ${project.title}`}>
                Visit site
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
