'use client';

import { useEffect } from 'react';
import { stage } from '@/lib/stage';
import { LogoMark } from './Logo';

const DRAW = 1900; // length of the CSS animation
const PATIENCE = 4500; // never hold the page longer than this

// The logo draws itself, the shards snap together, then the 3D logo takes over
// from the same spot. Plays once per visitor; `intro` in the terminal replays it.
export default function Loader() {
  useEffect(() => {
    const root = document.documentElement;
    let timers = [];

    const finish = () => {
      timers.forEach(clearTimeout);
      stage.intro = false;
      root.classList.add('seen', 'entered');
      root.classList.remove('intro');
      try { localStorage.setItem('velvron-intro', '1'); } catch {}
    };

    const play = () => {
      timers.forEach(clearTimeout);
      const started = performance.now();
      const ready = () => {
        timers.push(setTimeout(finish, Math.max(0, DRAW - (performance.now() - started))));
      };
      if (root.classList.contains('stage-ready')) ready();
      else window.addEventListener('stage-ready', ready, { once: true });
      timers.push(setTimeout(finish, PATIENCE));
    };

    const replay = () => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      stage.intro = true;
      root.classList.remove('seen', 'entered');
      root.classList.add('intro');
      play();
    };

    const skip = () => { if (root.classList.contains('intro')) finish(); };

    if (root.classList.contains('seen')) finish();
    else play();
    window.addEventListener('velvron-intro', replay);
    window.addEventListener('keydown', skip);
    window.addEventListener('pointerdown', skip);
    return () => {
      timers.forEach(clearTimeout);
      timers = [];
      window.removeEventListener('velvron-intro', replay);
      window.removeEventListener('keydown', skip);
      window.removeEventListener('pointerdown', skip);
    };
  }, []);

  return (
    <div className="loader" aria-hidden="true">
      <LogoMark />
    </div>
  );
}
