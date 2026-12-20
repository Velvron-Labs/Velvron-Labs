'use client';

import { useState } from 'react';

const nodes = {
  phone: { label: 'Phone', x: 20, y: 170 },
  api: { label: 'API', x: 250, y: 170 },
  auth: { label: 'Sign-in', x: 480, y: 40 },
  live: { label: 'Live chat', x: 480, y: 170 },
  escrow: { label: 'Escrow', x: 480, y: 300 },
  cache: { label: 'Redis', x: 710, y: 105 },
  db: { label: 'PostgreSQL', x: 710, y: 235 },
};
const W = 170;
const H = 64;

const wires = [
  ['phone', 'api'], ['api', 'auth'], ['api', 'live'], ['api', 'escrow'],
  ['auth', 'cache'], ['live', 'cache'], ['live', 'db'], ['escrow', 'db'],
];

const traces = [
  {
    name: 'Sign in',
    path: ['phone', 'api', 'auth', 'cache'],
    steps: ['The phone sends the details over a secure connection.', 'The API checks the request is shaped the way it should be.', 'Sign-in confirms who it is.', 'The session is kept in Redis, so the next visit is quick.'],
  },
  {
    name: 'Send a message',
    path: ['phone', 'api', 'live', 'db'],
    steps: ['The phone shows the message at once, marked as sending.', 'The API checks this person may write here.', 'Live chat passes it to everyone in the conversation.', 'PostgreSQL stores it, and the mark disappears.'],
  },
  {
    name: 'Buy something',
    path: ['phone', 'api', 'escrow', 'db'],
    steps: ['The buyer taps pay.', 'The API checks the item is still for sale.', 'Escrow holds the money. The seller can see it, but not touch it.', 'PostgreSQL records it. The money moves when the buyer has the item.'],
  },
];

const wire = (from, to) => {
  const a = nodes[from];
  const b = nodes[to];
  const x1 = a.x + W;
  const y1 = a.y + H / 2;
  const x2 = b.x;
  const y2 = b.y + H / 2;
  const mid = (x1 + x2) / 2;
  return `M${x1} ${y1}H${mid}V${y2}H${x2}`;
};

export default function SystemMap({ className }) {
  const [pick, setPick] = useState(1);
  const { path, steps } = traces[pick];
  const onPath = (from, to) => {
    const i = path.indexOf(from);
    return i >= 0 && path[i + 1] === to;
  };

  return (
    <div className={className}>
      <div role="group" aria-label="Follow a request">
        {traces.map((t, i) => (
          <button key={t.name} type="button" aria-pressed={i === pick} onClick={() => setPick(i)}>{t.name}</button>
        ))}
      </div>
      <svg viewBox="0 0 900 384" aria-hidden="true">
        {wires.map(([from, to]) => <path key={from + to} d={wire(from, to)} />)}
        <g key={pick}>
          {wires.filter(([from, to]) => onPath(from, to)).map(([from, to]) => (
            <path key={from + to} d={wire(from, to)} data-on="" pathLength="1" style={{ '--n': path.indexOf(from) }} />
          ))}
        </g>
        {Object.entries(nodes).map(([id, n]) => (
          <g key={id} data-on={path.includes(id) ? '' : undefined}>
            <rect x={n.x} y={n.y} width={W} height={H} />
            <text x={n.x + W / 2} y={n.y + H / 2 + 7}>{n.label}</text>
          </g>
        ))}
      </svg>
      <ol aria-live="polite">
        {steps.map((text, i) => (
          <li key={text}><b>{nodes[path[i]].label}</b>{text}</li>
        ))}
      </ol>
    </div>
  );
}
