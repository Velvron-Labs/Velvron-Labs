'use client';

import { useEffect, useRef } from 'react';

// Skills as blocks that drift, bounce off the walls and can be thrown.
// Without JavaScript, or with reduced motion, they stay a plain wrapped list.
export default function SkillBlocks({ skills, className }) {
  const box = useRef(null);

  useEffect(() => {
    const root = box.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const blocks = [...root.children].map((el) => ({ el, x: 0, y: 0, vx: 0, vy: 0, w: 0, h: 0 }));
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let held = null;

    const measure = () => {
      width = root.clientWidth;
      height = root.clientHeight;
      blocks.forEach((b) => {
        b.w = b.el.offsetWidth;
        b.h = b.el.offsetHeight;
        b.x = Math.min(b.x, Math.max(0, width - b.w));
        b.y = Math.min(b.y, Math.max(0, height - b.h));
      });
    };

    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min((now - (last || now)) / 1000, 1 / 30);
      last = now;
      blocks.forEach((b) => {
        if (held?.block !== b) {
          const speed = Math.hypot(b.vx, b.vy);
          // Fast throws slow down to a gentle drift, and never stop.
          const keep = speed > 45 ? Math.exp(-1.1 * dt) : 1;
          b.vx *= keep;
          b.vy *= keep;
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          if (b.x < 0 || b.x > width - b.w) {
            b.vx = Math.abs(b.vx) * (b.x < 0 ? 1 : -1);
            b.x = Math.max(0, Math.min(b.x, width - b.w));
          }
          if (b.y < 0 || b.y > height - b.h) {
            b.vy = Math.abs(b.vy) * (b.y < 0 ? 1 : -1);
            b.y = Math.max(0, Math.min(b.y, height - b.h));
          }
        }
        b.el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0) rotate(${Math.max(-14, Math.min(14, b.vx * 0.03))}deg)`;
      });
    };

    const down = (e) => {
      const block = blocks.find((b) => b.el === e.target.closest('li'));
      if (!block) return;
      block.el.setPointerCapture(e.pointerId);
      held = { block, dx: e.clientX - block.x, dy: e.clientY - block.y, t: e.timeStamp };
      block.vx = block.vy = 0;
      block.el.style.zIndex = '2';
    };
    const move = (e) => {
      if (!held) return;
      const { block: b } = held;
      const x = e.clientX - held.dx;
      const y = e.clientY - held.dy;
      const dt = Math.max((e.timeStamp - held.t) / 1000, 0.004);
      b.vx = b.vx * 0.6 + ((x - b.x) / dt) * 0.4;
      b.vy = b.vy * 0.6 + ((y - b.y) / dt) * 0.4;
      b.x = x;
      b.y = y;
      held.t = e.timeStamp;
    };
    const up = () => {
      if (!held) return;
      const { block: b } = held;
      const speed = Math.hypot(b.vx, b.vy);
      if (speed > 1800) {
        b.vx *= 1800 / speed;
        b.vy *= 1800 / speed;
      } else if (speed < 12) {
        b.vx = 20;
        b.vy = -16;
      }
      b.el.style.zIndex = '';
      held = null;
    };

    root.dataset.live = '';
    measure();
    const columns = width > 700 ? 4 : 2;
    const rows = Math.ceil(blocks.length / columns);
    blocks.forEach((b, i) => {
      b.x = Math.max(0, ((i % columns) + 0.5) * (width / columns) - b.w / 2);
      b.y = Math.max(0, (Math.floor(i / columns) + 0.5) * (height / rows) - b.h / 2);
      const angle = i * 2.4;
      b.vx = Math.cos(angle) * 34;
      b.vy = Math.sin(angle) * 26;
    });

    const resize = new ResizeObserver(measure);
    resize.observe(root);
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    visible.observe(root);
    root.addEventListener('pointerdown', down);
    root.addEventListener('pointermove', move);
    root.addEventListener('pointerup', up);
    root.addEventListener('pointercancel', up);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visible.disconnect();
      root.removeEventListener('pointerdown', down);
      root.removeEventListener('pointermove', move);
      root.removeEventListener('pointerup', up);
      root.removeEventListener('pointercancel', up);
      delete root.dataset.live;
      blocks.forEach((b) => { b.el.style.transform = ''; });
    };
  }, []);

  return <ul ref={box} className={className}>{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>;
}
