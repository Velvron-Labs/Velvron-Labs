import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects, getProject } from '@/data/projects';
import ProjectArt from '@/components/ProjectArt';
import Magnetic from '@/components/Magnetic';
import { Crew } from '@/components/WorkCard';

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    ...(project.sample && { robots: { index: false } }),
  };
}

export default async function Project({ params }) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article>
      <section className="beat page-hero" data-stage="page" data-tone="dark">
        <div className="grab-zone" data-grab="" aria-hidden="true" />
        <div className="sheet">
          <p className="card-meta" data-reveal="">
            {project.type}, {project.year}
            {project.sample && <span className="sample">Sample</span>}
          </p>
          <h1 className="display" data-reveal="">{project.title}</h1>
          <p className="lede" data-reveal="">{project.summary}</p>
          {project.live && (
            <div className="actions" data-reveal="">
              <Magnetic>
                <a className="btn" href={project.live} target="_blank" rel="noopener noreferrer">Visit the site</a>
              </Magnetic>
            </div>
          )}
        </div>
      </section>

      <div data-stage="away">
        <div className="case-art"><ProjectArt project={project} sizes="92vw" priority /></div>
        <div className="block case">
          <div className="case-text">
            <h2 className="title">What it is</h2>
            <p>{project.overview}</p>
            <ul className="ticks">{project.features.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
          <dl className="facts">
            <div><dt>Built by</dt><dd><Crew project={project} /></dd></div>
            <div><dt>Built with</dt><dd>{project.stack.join(', ')}</dd></div>
            <div><dt>Status</dt><dd>{project.live ? 'Live' : 'Not public yet'}</dd></div>
          </dl>
        </div>
        <Link href={`/work/${next.slug}`} className="next">
          <span>Next project</span>
          <b>{next.title}</b>
        </Link>
      </div>
    </article>
  );
}
