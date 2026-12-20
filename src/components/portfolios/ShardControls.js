'use client';

import { useEffect, useState } from 'react';
import { setControl, resetControls, send } from '@/lib/stage';

const sliders = [
  ['spread', 'Pull apart'],
  ['twist', 'Twist'],
  ['spin', 'Spin'],
];
const zero = { spread: 0, twist: 0, spin: 0 };

export default function ShardControls({ className }) {
  const [values, setValues] = useState(zero);

  useEffect(() => resetControls, []);

  const change = (key, value) => {
    setValues((v) => ({ ...v, [key]: value }));
    setControl(key, value);
  };

  return (
    <div className={className} role="group" aria-label="Play with the glass logo">
      {sliders.map(([key, label]) => (
        <label key={key}>
          {label}
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={values[key]}
            onChange={(e) => change(key, Number(e.target.value))}
          />
        </label>
      ))}
      <div>
        <button type="button" onClick={() => send('burst')}>Smash it</button>
        <button
          type="button"
          onClick={() => {
            setValues(zero);
            resetControls();
            send('build');
          }}
        >
          Put it back
        </button>
      </div>
    </div>
  );
}
