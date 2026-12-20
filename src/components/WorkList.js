'use client';

import { useState } from 'react';
import { members, firstName } from '@/data/members';
import { projects, projectsOf } from '@/data/projects';
import WorkCard from './WorkCard';

export default function WorkList() {
  const [who, setWho] = useState('all');
  const shown = who === 'all' ? projects : projectsOf(who);
  const options = [{ slug: 'all', label: 'Everyone' }, ...members.map((m) => ({ slug: m.slug, label: firstName(m) }))];

  return (
    <>
      <div className="filters" role="group" aria-label="Show projects by">
        {options.map((o) => (
          <button key={o.slug} type="button" aria-pressed={who === o.slug} onClick={() => setWho(o.slug)}>
            {o.label}
          </button>
        ))}
      </div>
      <p className="hint" role="status" style={{ marginBottom: '1.5rem' }}>
        {shown.length} projects{who !== 'all' && `, including the ones everybody worked on`}
      </p>
      <div className="cards">
        {shown.map((p, i) => (
          <div key={p.slug} className={i % 2 ? 'card-flip' : ''}>
            <WorkCard project={p} heading="h2" priority={i === 0} />
          </div>
        ))}
      </div>
    </>
  );
}
