'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { stage, activeAnchor, setMaterial } from '@/lib/stage';

// Connects the page to the 3D scene. Any element can steer it with attributes:
//   data-stage="hero"      the pose the logo takes while this section is centred
//   data-tone="light"      the page colours (see globals.css)
//   data-material="glass"  what the logo is made of
//   data-still             stop drawing the scene here
// It also reveals [data-reveal] elements as they scroll in.
export default function Tracker() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    let stale = true;

    const reveal = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.setAttribute('data-in', '');
        reveal.unobserve(e.target);
      }),
      { rootMargin: '0px 0px -12% 0px' }
    );

    const collect = () => {
      const vh = window.innerHeight;
      const anchors = [];
      let tone = 'dark';
      document.querySelectorAll('[data-stage]').forEach((el) => {
        const box = el.getBoundingClientRect();
        const top = box.top + window.scrollY;
        const bottom = top + box.height;
        const { stage: pose, material } = el.dataset;
        tone = el.dataset.tone || tone;
        const shared = { pose, tone, material, still: 'still' in el.dataset };
        if (box.height > vh * 1.25) {
          // Tall sections hold their pose from first screen to last.
          const mid = (top + bottom) / 2;
          anchors.push({ ...shared, at: top + vh / 2, top, bottom: mid });
          anchors.push({ ...shared, at: bottom - vh / 2, top: mid, bottom });
        } else {
          anchors.push({ ...shared, at: (top + bottom) / 2, top, bottom });
        }
      });
      stage.anchors = anchors;
      document.querySelectorAll('[data-reveal]:not([data-in])').forEach((el) => reveal.observe(el));
    };

    const sync = () => {
      frame = 0;
      if (stale) collect();
      stale = false;
      const active = activeAnchor(window.scrollY + window.innerHeight * 0.55);
      if (active && root.dataset.tone !== active.tone) {
        stage.tone = active.tone;
        root.dataset.tone = active.tone;
      }
    };
    const queue = () => { frame ||= requestAnimationFrame(sync); };
    const refresh = () => { stale = true; queue(); };

    setMaterial(null);
    sync();
    const resize = new ResizeObserver(refresh);
    resize.observe(document.body);
    const content = new MutationObserver(refresh);
    content.observe(document.getElementById('content'), { childList: true, subtree: true });
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', refresh);
    return () => {
      cancelAnimationFrame(frame);
      reveal.disconnect();
      resize.disconnect();
      content.disconnect();
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', refresh);
    };
  }, [pathname]);

  return null;
}
