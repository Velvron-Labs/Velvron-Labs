'use client';

import { site } from '@/data/site';

export default function ErrorPage({ reset }) {
  return (
    <section className="beat beat-center" data-stage="scatter" data-tone="dark">
      <div className="sheet">
        <h1 className="display">Something came apart.</h1>
        <p className="lede">
          That was our fault, not yours. Try again, and if it keeps happening tell us at{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <button type="button" className="btn" onClick={reset}>Try again</button>
      </div>
    </section>
  );
}
