'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { members } from '@/data/members';
import { setMaterial } from '@/lib/stage';

// Four people, four versions of the logo. Hovering a name (or swiping to it on
// a phone) changes what the 3D logo is made of.
export default function TeamPicker() {
  const list = useRef(null);

  useEffect(() => {
    const root = list.current;
    const swipe = window.matchMedia('(max-width: 820px)');
    const inView = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting && swipe.matches) setMaterial(e.target.dataset.look);
      }),
      { threshold: 0.75 }
    );
    const leave = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) setMaterial(null);
    });
    root.querySelectorAll('li').forEach((li) => inView.observe(li));
    leave.observe(root);
    return () => {
      inView.disconnect();
      leave.disconnect();
      setMaterial(null);
    };
  }, []);

  return (
    <ul className="people" ref={list}>
      {members.map((m) => (
        <li key={m.slug} data-look={m.material} style={{ '--c': m.color }}>
          <Link
            href={`/team/${m.slug}`}
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') setMaterial(m.material); }}
            onPointerLeave={(e) => { if (e.pointerType === 'mouse') setMaterial(null); }}
            onFocus={() => setMaterial(m.material)}
            onBlur={() => setMaterial(null)}
          >
            <span className="people-name">{m.name}</span>
            <span className="people-role">{m.role}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
