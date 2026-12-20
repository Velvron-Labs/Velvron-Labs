'use client';

import { useEffect, useRef } from 'react';

// The fixed canvas behind every page. It lives in the layout, so the logo
// carries on from one page to the next. three.js loads after the page does.
export default function Stage() {
  const canvas = useRef(null);

  useEffect(() => {
    const node = canvas.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let engine;
    let cancelled = false;

    const start = async () => {
      try {
        const { Engine } = await import('@/lib/engine');
        if (cancelled) return;
        engine = new Engine(node, {
          reduced: motion.matches,
          touch: window.matchMedia('(pointer: coarse)').matches,
        });
      } catch {
        // No WebGL: the flat logo in the hero takes over.
        document.documentElement.classList.add('flat');
      }
      window.dispatchEvent(new Event('stage-ready'));
      document.documentElement.classList.add('stage-ready');
    };
    start();

    const onMotion = (e) => { if (engine) engine.reduced = e.matches; };
    motion.addEventListener('change', onMotion);
    return () => {
      cancelled = true;
      motion.removeEventListener('change', onMotion);
      engine?.dispose();
    };
  }, []);

  return (
    <div className="stage" aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
