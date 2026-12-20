'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import ProjectArt from '@/components/ProjectArt';

export default function Phone({ projects, styles: s }) {
  const [open, setOpen] = useState(null);
  const icons = useRef({});
  const back = useRef(null);
  const app = projects.find((p) => p.slug === open);

  const launch = (slug) => {
    setOpen(slug);
    requestAnimationFrame(() => back.current?.focus({ preventScroll: true }));
  };
  const home = () => {
    const slug = open;
    setOpen(null);
    requestAnimationFrame(() => icons.current[slug]?.focus({ preventScroll: true }));
  };

  return (
    <div className={s.phone} onKeyDown={(e) => { if (e.key === 'Escape' && open) home(); }}>
      <div className={s.screen}>
        <ul className={s.apps} inert={Boolean(app)}>
          {projects.map((p) => (
            <li key={p.slug}>
              <button type="button" ref={(el) => { icons.current[p.slug] = el; }} onClick={() => launch(p.slug)} style={{ '--c': p.color }}>
                <i aria-hidden="true">{p.title[0]}</i>
                {p.title.split(' ')[0]}
              </button>
            </li>
          ))}
        </ul>
        {app && (
          <div className={s.app} key={app.slug} style={{ '--c': app.color }} role="region" aria-label={app.title}>
            <ProjectArt project={app} sizes="22rem" />
            <div>
              <h3>{app.title}</h3>
              <p>{app.summary}</p>
              <ul>{app.features.slice(0, 3).map((f) => <li key={f}>{f}</li>)}</ul>
              <Link href={`/work/${app.slug}`}>Read more</Link>
              <button type="button" ref={back} onClick={home}>Home screen</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
