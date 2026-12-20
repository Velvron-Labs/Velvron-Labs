// Shared state between the page and the 3D engine. Deliberately not React
// state: it changes every frame and nothing needs to re-render for it.
export const stage = {
  anchors: [], // sections with a data-stage attribute, see Tracker.js
  tone: 'dark',
  material: null, // temporary override, e.g. hovering a team member
  intro: true,
  controls: { spread: 0, twist: 0, spin: 0 },
};

export const setMaterial = (name) => {
  stage.material = name;
};
export const setControl = (name, value) => {
  stage.controls[name] = value;
};
export const resetControls = () => {
  stage.controls = { spread: 0, twist: 0, spin: 0 };
};

// Commands for the 3D logo: 'burst' | 'build' | 'spin' | 'nudge'
export const send = (type) => window.dispatchEvent(new CustomEvent('velvron', { detail: type }));

const Z = [0, 0, 0, 0, 0, 0];
const pose = ({ x = 0, y = 0, s = 0.6, r = [0, 0, 0], sh = [Z, Z, Z] }) => [x, y, s, ...r, ...sh.flat()];
const far = (dx, dy) => [dx, dy, -1.4, 0.4, 0.5, 0.3];
const both = (p) => [pose(p), pose(p)];

// Each entry is [wide screen, narrow screen].
// x / y: position, as a fraction of half the screen. s: size against the screen.
// r: rotation. sh: per shard offset and rotation [dx, dy, dz, rx, ry, rz].
const POSES = {
  intro: both({ s: 0.34 }),
  hero: [
    pose({ x: 0.5, y: -0.03, s: 0.62, r: [0.1, -0.42, 0] }),
    pose({ y: 0.4, s: 0.66, r: [0.1, -0.35, 0] }),
  ],
  crack: [
    pose({ x: 0.46, s: 0.56, r: [0.15, -0.3, 0.05], sh: [[-0.24, 0.12, 0.2, 0.4, 0.3, 0.25], [0.28, 0.2, -0.2, -0.3, 0.6, -0.35], [0.06, -0.26, 0.3, 0.3, -0.5, 0.4]] }),
    pose({ y: 0.42, s: 0.5, r: [0.15, -0.3, 0], sh: [[-0.3, 0.1, 0.2, 0.4, 0.3, 0.25], [0.32, 0.16, -0.2, -0.3, 0.6, -0.35], [0.06, -0.2, 0.3, 0.3, -0.5, 0.4]] }),
  ],
  scatter: [
    pose({ s: 0.72, r: [0, 0.2, 0], sh: [[-0.82, 0.2, 0.4, 0.5, 0.7, 0.6], [0.86, 0.26, 0, -0.5, -0.7, -0.5], [0.95, -0.22, 0.5, 0.4, 0.9, 1.1]] }),
    pose({ y: 0.2, s: 0.5, r: [0, 0.2, 0], sh: [[-0.3, 0.72, 0.2, 0.5, 0.7, 0.6], [0.36, 0.62, 0, -0.5, -0.7, -0.5], [0.1, -0.98, 0.2, 0.4, 0.9, 1.1]] }),
  ],
  solid: [pose({ x: -0.5, s: 0.62, r: [0.05, 0.4, 0] }), pose({ y: 0.42, s: 0.56, r: [0.05, 0.35, 0] })],
  // Services: one shard comes forward, the other two fall back.
  design: [
    pose({ x: 0.5, s: 1.05, r: [0, -0.3, 0], sh: [[0.27, -0.22, 0.2, 0.1, -0.2, 0.15], far(0.35, 0.5), far(0.5, -0.45)] }),
    pose({ y: 0.45, s: 0.72, r: [0, -0.3, 0], sh: [[0.27, -0.22, 0.2, 0.1, -0.2, 0.15], far(0.4, 0.3), far(-0.5, 0.1)] }),
  ],
  engineering: [
    pose({ x: -0.5, s: 1.1, r: [0, 0.3, 0], sh: [far(-0.4, 0.4), [-0.31, -0.24, 0.2, 0.1, 0.2, -0.1], far(-0.4, -0.4)] }),
    pose({ y: 0.45, s: 0.76, r: [0, 0.3, 0], sh: [far(-0.4, 0.2), [-0.31, -0.24, 0.2, 0.1, 0.2, -0.1], far(0.5, 0.1)] }),
  ],
  launch: [
    pose({ x: 0.5, s: 1.05, r: [0, -0.3, 0], sh: [far(0.1, 0.45), far(0.5, 0.2), [-0.04, 0.17, 0.2, 0.1, -0.3, 0.1]] }),
    pose({ y: 0.45, s: 0.72, r: [0, -0.3, 0], sh: [far(-0.2, 0.2), far(0.4, 0.1), [-0.04, 0.17, 0.2, 0.1, -0.3, 0.1]] }),
  ],
  team: [pose({ x: 0.54, s: 0.58, r: [0.08, -0.45, 0] }), pose({ y: 0.1, s: 0.58, r: [0.08, -0.4, 0] })],
  terminal: [pose({ x: -0.56, y: -0.2, s: 0.46, r: [0.1, 0.5, 0] }), pose({ y: 1.7, s: 0.3 })],
  contact: [pose({ x: 0.5, y: -0.03, s: 0.66, r: [0.04, -0.28, 0] }), pose({ y: 0.42, s: 0.62, r: [0.04, -0.25, 0] })],
  page: [pose({ x: 0.58, s: 0.6, r: [0.12, -0.5, 0.06] }), pose({ y: 0.46, s: 0.5, r: [0.12, -0.4, 0] })],
  away: [pose({ x: 1.1, y: 1.9, s: 0.4, r: [0.6, 0.8, 0.4] }), pose({ y: 1.8, s: 0.3, r: [0.6, 0.8, 0.4] })],
};

export const POSE_SIZE = 24;

const ease = (t) => {
  const k = Math.min(1, Math.max(0, (t - 0.15) / 0.7));
  return k * k * (3 - 2 * k);
};

// Writes where the logo should be for the current scroll position into `out`.
export function samplePose(out, narrow, scrollY, vh, snap) {
  const i = narrow ? 1 : 0;
  const get = (name) => (POSES[name] || POSES.away)[i];
  const a = stage.anchors;
  const c = scrollY + vh / 2;

  let from = POSES.away[i];
  let to = from;
  let t = 0;
  if (stage.intro) {
    from = to = POSES.intro[i];
  } else if (a.length) {
    let n = 0;
    while (n < a.length && a[n].at < c) n++;
    const prev = a[Math.max(0, n - 1)];
    const next = a[Math.min(a.length - 1, n)];
    from = get(prev.pose);
    to = get(next.pose);
    t = next.at > prev.at ? ease((c - prev.at) / (next.at - prev.at)) : 0;
    if (snap) t = t > 0.5 ? 1 : 0;
  }
  for (let k = 0; k < POSE_SIZE; k++) out[k] = from[k] + (to[k] - from[k]) * t;
}

export const activeAnchor = (y) => stage.anchors.find((a) => y >= a.top && y < a.bottom) || null;
