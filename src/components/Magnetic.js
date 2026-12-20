'use client';

import { useEffect, useRef } from 'react';

// One listener for every magnetic element on the page.
const items = new Set();
let frame = 0;
const pointer = { x: 0, y: 0 };

function pull() {
  frame = 0;
  const moves = [];
  items.forEach((el) => {
    const box = el.parentElement.getBoundingClientRect();
    if (box.bottom < -60 || box.top > window.innerHeight + 60) return;
    const dx = pointer.x - (box.left + box.width / 2);
    const dy = pointer.y - (box.top + box.height / 2);
    const near = Math.abs(dx) < box.width / 2 + 44 && Math.abs(dy) < box.height / 2 + 44;
    moves.push([el, near ? `translate3d(${dx * 0.24}px, ${dy * 0.34}px, 0)` : '']);
  });
  moves.forEach(([el, t]) => { if (el.style.transform !== t) el.style.transform = t; });
}

function onMove(e) {
  if (e.pointerType !== 'mouse') return;
  pointer.x = e.clientX;
  pointer.y = e.clientY;
  frame ||= requestAnimationFrame(pull);
}

// Pulls its child towards the cursor when it comes close.
export default function Magnetic({ children, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!items.size) window.addEventListener('pointermove', onMove, { passive: true });
    items.add(el);
    return () => {
      items.delete(el);
      if (!items.size) window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <span className={`magnetic ${className}`}>
      <span ref={ref}>{children}</span>
    </span>
  );
}
