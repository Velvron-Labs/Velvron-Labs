// The one 3D scene behind the whole site: the logo as three physical shards,
// plus a field of small triangles that swirl around the cursor.
import {
  AmbientLight, BufferGeometry, CircleGeometry, Color, DirectionalLight, DoubleSide, EdgesGeometry,
  Euler, ExtrudeGeometry, Float32BufferAttribute, Group, InstancedMesh, LineBasicMaterial,
  LineSegments, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial,
  NeutralToneMapping, Object3D, PerspectiveCamera, PMREMGenerator, PointLight, Quaternion,
  Raycaster, Scene, Shape, Vector2, Vector3, WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { SHARDS, CENTER, HEIGHT } from './shards';
import { stage, samplePose, activeAnchor, POSE_SIZE } from './stage';

const FOV = 35;
const DIST = 10;
const WORLD_H = 2 * DIST * Math.tan((FOV * Math.PI) / 360);
const CREAM = new Color('#ffe7c4');
const INK = new Color('#1c1022');

// Shard outlines centred on themselves, scaled so the whole logo is 1 tall.
const outlines = SHARDS.map((poly) => {
  const pts = poly.map(([x, y]) => new Vector2((x - CENTER[0]) / HEIGHT, (CENTER[1] - y) / HEIGHT));
  const c = pts.reduce((sum, p) => sum.add(p), new Vector2()).multiplyScalar(1 / pts.length);
  return { pts: pts.map((p) => p.clone().sub(c)), base: new Vector3(c.x, c.y, 0) };
});

function extrude(pts, bevel, segments, depth = 0.16) {
  const shape = new Shape(pts.map((p) => p.clone().multiplyScalar(1 - bevel * 2)));
  const core = depth - bevel * 2;
  const g = new ExtrudeGeometry(shape, {
    depth: core, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 0.9, bevelSegments: segments,
  });
  return g.translate(0, 0, -core / 2);
}

// Folded paper: every edge rises to an off-centre crease.
function fold(pts) {
  const v = [];
  const front = [0.02, 0.03, 0.13];
  const back = [-0.02, 0, -0.05];
  pts.forEach((p, i) => {
    const q = pts[(i + 1) % pts.length];
    v.push(q.x, q.y, 0, p.x, p.y, 0, ...front, p.x, p.y, 0, q.x, q.y, 0, ...back);
  });
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(v, 3));
  g.computeVertexNormals();
  return g;
}

const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
const rand = (n) => (Math.random() - 0.5) * n;

export class Engine {
  constructor(canvas, { reduced, touch }) {
    this.canvas = canvas;
    this.reduced = reduced;
    this.renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    this.renderer.toneMapping = NeutralToneMapping;
    this.dpr = Math.min(window.devicePixelRatio || 1, touch ? 1.5 : 1.75);

    this.scene = new Scene();
    this.camera = new PerspectiveCamera(FOV, 1, 0.1, 40);
    this.camera.position.z = DIST;

    const pmrem = new PMREMGenerator(this.renderer);
    const room = new RoomEnvironment();
    this.env = pmrem.fromScene(room, 0.04);
    room.dispose();
    pmrem.dispose();
    this.scene.environment = this.env.texture;
    this.scene.environmentIntensity = 0.45;

    const key = new DirectionalLight('#fff3e0', 1.7);
    key.position.set(-3, 4, 6);
    const rim = new DirectionalLight('#b58cc2', 2.2);
    rim.position.set(5, -2, -2);
    this.light = new PointLight('#ffe2ba', 14, 14, 1.8); // follows the cursor
    this.light.position.z = 3;
    this.scene.add(new AmbientLight('#ffffff', 0.25), key, rim, this.light);

    this.buildMaterials();
    this.buildShards();
    this.buildDust(touch ? 46 : 130);

    this.target = new Float32Array(POSE_SIZE);
    this.cur = new Float32Array(POSE_SIZE);
    samplePose(this.cur, false, window.scrollY, window.innerHeight, false);
    this.pointer = { x: 0, y: 0, on: false, zone: false, moved: false };
    this.lean = { x: 0, y: 0 };
    this.spin = { a: 0, v: 0 };
    this.loose = 0; // seconds left of floating apart after a burst
    this.grabbed = -1;
    this.inkAmount = 0;
    this.time = 0;
    this.still = 0;
    this.perf = { n: 0, t: 0 };
    this.ray = new Raycaster();
    this.ndc = new Vector2();
    this.v = new Vector3();
    this.q = new Quaternion();
    this.q2 = new Quaternion();
    this.e = new Euler();

    this.observer = new ResizeObserver(() => this.resize());
    this.observer.observe(canvas.parentElement);
    this.abort = new AbortController();
    const on = (target, type, fn, passive = true) =>
      target.addEventListener(type, fn, { passive, signal: this.abort.signal });
    on(window, 'pointermove', (e) => this.onMove(e));
    on(window, 'pointerdown', (e) => this.onDown(e));
    on(window, 'pointerup', (e) => this.onUp(e));
    on(window, 'pointercancel', (e) => this.onUp(e));
    on(document.documentElement, 'pointerleave', () => { this.pointer.on = false; });
    on(window, 'velvron', (e) => this.command(e.detail));

    this.resize();
    this.applyMaterial('logo');
    this.tick = this.tick.bind(this);
    this.raf = requestAnimationFrame(this.tick);
  }

  buildMaterials() {
    this.front = new MeshStandardMaterial({ color: CREAM.clone(), roughness: 0.42, metalness: 0.05 });
    const side = new MeshStandardMaterial({ color: '#7d5788', roughness: 0.35, metalness: 0.15 });
    this.looks = {
      logo: { geo: 'base', mesh: [this.front, side] },
      glass: {
        geo: 'base',
        mesh: new MeshPhysicalMaterial({
          color: '#f3e2fb', roughness: 0.06, transparent: true, opacity: 0.34, side: DoubleSide,
          envMapIntensity: 3, clearcoat: 1, iridescence: 1, iridescenceIOR: 1.6, depthWrite: false,
        }),
        line: new LineBasicMaterial({ color: '#5d3569', transparent: true, opacity: 0.75 }),
      },
      wire: {
        geo: 'base',
        mesh: new MeshBasicMaterial({ color: '#2b1a39', transparent: true, opacity: 0.55, depthWrite: false }),
        line: new LineBasicMaterial({ color: CREAM }),
      },
      paper: {
        geo: 'fold',
        mesh: new MeshStandardMaterial({ color: '#c98f7c', roughness: 0.95, flatShading: true, side: DoubleSide }),
      },
      clay: {
        geo: 'round',
        mesh: new MeshPhysicalMaterial({
          color: '#b27ac0', roughness: 0.75, sheen: 1, sheenRoughness: 0.5, sheenColor: new Color('#ffd9c8'),
        }),
      },
    };
  }

  buildShards() {
    this.geos = { base: [], round: [], fold: [], edges: [] };
    this.shards = outlines.map(({ pts, base }) => {
      const { geos } = this;
      geos.base.push(extrude(pts, 0.012, 2));
      geos.round.push(extrude(pts, 0.062, 7, 0.24));
      geos.fold.push(fold(pts));
      const plain = extrude(pts, 0.001, 1);
      const edges = new EdgesGeometry(plain, 30);
      plain.dispose();
      geos.edges.push(edges);

      const group = new Group();
      const mesh = new Mesh();
      const line = new LineSegments(edges);
      group.add(mesh, line);
      this.scene.add(group);
      return {
        group, mesh, line, base,
        home: new Vector3(), off: new Vector3(), vel: new Vector3(), rot: new Vector3(), spin: new Vector3(),
      };
    });
    this.meshes = this.shards.map((s) => s.mesh);
  }

  buildDust(count) {
    this.dustMat = new MeshBasicMaterial({ color: '#8d6a99', side: DoubleSide, transparent: true });
    this.dust = new InstancedMesh(new CircleGeometry(0.045, 3), this.dustMat, count);
    this.dust.frustumCulled = false;
    this.grains = Array.from({ length: count }, () => ({
      x: rand(2), y: Math.random(), z: -5 + Math.random() * 6.5, size: 0.4 + Math.random() * 1.3,
      a: Math.random() * 6.28, v: 0.15 + Math.random() * 0.5, ox: 0, oy: 0,
    }));
    this.dummy = new Object3D();
    this.scene.add(this.dust);
  }

  applyMaterial(name) {
    if (this.look === name) return;
    const first = !this.look;
    this.look = name;
    const look = this.looks[name] || this.looks.logo;
    this.shards.forEach((s, i) => {
      s.mesh.geometry = this.geos[look.geo][i];
      s.mesh.material = look.mesh;
      s.line.visible = Boolean(look.line);
      if (look.line) s.line.material = look.line;
      if (!first && !this.reduced) {
        s.spin.y += 7 + i;
        s.vel.addScaledVector(s.base, 5);
      }
    });
  }

  command(type) {
    if (this.reduced) return;
    if (type === 'burst') {
      this.loose = 1.6;
      this.shards.forEach((s) => {
        s.vel.set(s.base.x * 16 + rand(5), s.base.y * 12 + rand(5), Math.random() * 4);
        s.spin.set(rand(14), rand(14), rand(10));
      });
    }
    if (type === 'build') this.loose = 0;
    if (type === 'spin') this.spin.v += 13;
    if (type === 'nudge') this.shards.forEach((s) => s.vel.addScaledVector(s.base, 6));
  }

  resize() {
    const box = this.canvas.parentElement;
    this.w = box.clientWidth || 1;
    this.h = box.clientHeight || 1;
    this.narrow = this.w < 820 || this.w / this.h < 0.95;
    this.vw = WORLD_H * (this.w / this.h);
    this.unit = Math.min(WORLD_H, this.vw / 1.25);
    this.renderer.setPixelRatio(this.dpr);
    this.renderer.setSize(this.w, this.h, false);
    this.camera.aspect = this.w / this.h;
    this.camera.updateProjectionMatrix();
    this.still = 0;
  }

  aim(e) {
    this.pointer.x = (e.clientX / this.w) * 2 - 1;
    this.pointer.y = 1 - (e.clientY / this.h) * 2;
    this.pointer.on = true;
  }

  onMove(e) {
    if (e.pointerType === 'touch' && this.grabbed < 0) return;
    this.aim(e);
    this.pointer.zone = Boolean(e.target.closest?.('[data-grab]'));
    this.pointer.moved = true;
  }

  onDown(e) {
    if (this.reduced || !e.target.closest?.('[data-grab]')) return;
    this.aim(e);
    const i = this.hit();
    if (i < 0) return;
    this.grabbed = i;
    this.loose = 0;
    document.documentElement.dataset.grab = 'drag';
  }

  onUp(e) {
    if (this.grabbed >= 0) delete document.documentElement.dataset.grab;
    this.grabbed = -1;
    if (e.pointerType === 'touch') this.pointer.on = false;
  }

  hit() {
    this.ray.setFromCamera(this.ndc.set(this.pointer.x, this.pointer.y), this.camera);
    const [first] = this.ray.intersectObjects(this.meshes, false);
    return first ? this.meshes.indexOf(first.object) : -1;
  }

  tick(now) {
    this.raf = requestAnimationFrame(this.tick);
    const raw = (now - (this.last || now)) / 1000;
    this.last = now;
    const dt = Math.min(raw, 0.12);

    const scroll = window.scrollY;
    const active = activeAnchor(scroll + window.innerHeight / 2);
    // Reading pages (data-still) stop drawing once the logo has left.
    this.still = active?.still ? this.still + dt : 0;
    if (this.still > 1.5) return;

    this.adapt(raw);
    this.applyMaterial(stage.material || active?.material || 'logo');
    this.update(dt, scroll);
    this.renderer.render(this.scene, this.camera);
  }

  // If the machine cannot keep up, drop resolution before dropping frames.
  adapt(raw) {
    if (raw <= 0 || raw > 0.2) return;
    this.perf.t += raw;
    if (++this.perf.n < 50) return;
    const average = this.perf.t / this.perf.n;
    this.perf = { n: 0, t: 0 };
    if (average > 1 / 48 && this.dpr > 0.8) {
      this.dpr = Math.max(0.8, this.dpr - 0.25);
      this.resize();
    }
  }

  update(dt, scroll) {
    const { cur, target, pointer, lean, spin, reduced } = this;
    const { controls } = stage;
    this.time += dt;
    const t = this.time;
    const live = !reduced && !stage.intro;
    const follow = live && pointer.on;

    samplePose(target, this.narrow, scroll, window.innerHeight, reduced);
    const rate = reduced ? 1000 : 5.5;
    for (let k = 0; k < POSE_SIZE; k++) cur[k] = damp(cur[k], target[k], rate, dt);

    lean.x = damp(lean.x, follow ? pointer.x : 0, 4, dt);
    lean.y = damp(lean.y, follow ? pointer.y : 0, 4, dt);

    spin.v = damp(spin.v, controls.spin * 6, 1.6, dt);
    spin.a += spin.v * dt;
    if (controls.spin === 0 && Math.abs(spin.v) < 2.5) {
      // Come to rest facing forward.
      spin.a = damp(spin.a, Math.round(spin.a / (Math.PI * 2)) * Math.PI * 2, 3, dt);
    }

    const size = Math.max(cur[2] * this.unit, 0.001);
    const gx = (cur[0] * this.vw) / 2;
    const gy = (cur[1] * WORLD_H) / 2 + (live ? Math.sin(t * 0.8) * 0.06 : 0);
    const q = this.q.setFromEuler(this.e.set(cur[3] - lean.y * 0.28, cur[4] + lean.x * 0.4 + spin.a, cur[5]));

    const px = (pointer.x * this.vw) / 2;
    const py = (pointer.y * WORLD_H) / 2;
    this.light.position.x = damp(this.light.position.x, follow ? px : gx - 1.5, 6, dt);
    this.light.position.y = damp(this.light.position.y, follow ? py : gy + 1.5, 6, dt);

    if (this.loose > 0) this.loose -= dt;
    const stiffness = this.loose > 0 ? 1.5 : 70;
    const friction = this.loose > 0 ? 1.4 : 9;
    const steps = Math.max(1, Math.ceil(dt * 60));
    const step = dt / steps;

    this.shards.forEach((s, i) => {
      const o = 6 + i * 6;
      const spread = 1 + controls.spread * 1.1;
      s.home
        .set(s.base.x * spread + cur[o], s.base.y * spread + cur[o + 1], cur[o + 2])
        .multiplyScalar(size)
        .applyQuaternion(q);
      s.home.x += gx;
      s.home.y += gy;

      // Springs run in small fixed steps, so a slow machine sees the same motion
      // at the same speed, just with fewer frames.
      for (let n = 0; n < steps; n++) this.spring(s, i, step, { px, py, size, stiffness, friction, follow });

      const bob = live ? Math.sin(t * 0.9 + i * 2.1) * 0.03 : 0;
      s.group.position.copy(s.home).add(s.off);
      s.group.position.y += bob * size * 0.3;
      const twist = controls.twist * [-1, 1, 0.5][i] * 1.6;
      this.e.set(cur[o + 3] + s.rot.x, cur[o + 4] + s.rot.y + bob, cur[o + 5] + s.rot.z + twist);
      s.group.quaternion.copy(q).multiply(this.q2.setFromEuler(this.e));
      s.group.scale.setScalar(size);
    });

    // On light pages the cream faces turn to ink so the logo stays visible.
    const dark = stage.tone === 'dark' || stage.tone === 'blueprint';
    this.inkAmount = damp(this.inkAmount, dark ? 0 : 1, 5, dt);
    this.front.color.copy(CREAM).lerp(INK, this.inkAmount);
    this.dustMat.opacity = 0.65 - this.inkAmount * 0.2;
    this.updateDust(dt, scroll, px, py, live);

    if (pointer.moved && this.grabbed < 0) {
      pointer.moved = false;
      const root = document.documentElement;
      if (live && pointer.zone && this.hit() >= 0) root.dataset.grab = 'hover';
      else if (root.dataset.grab) delete root.dataset.grab;
    }
  }

  spring(s, i, dt, { px, py, size, stiffness, friction, follow }) {
    if (this.grabbed === i) {
      const depth = (DIST - s.home.z) / DIST;
      const before = this.v.copy(s.off);
      s.off.x = damp(s.off.x, px * depth - s.home.x, 18, dt);
      s.off.y = damp(s.off.y, py * depth - s.home.y, 18, dt);
      s.off.z = damp(s.off.z, 0.3, 18, dt);
      s.vel.copy(s.off).sub(before).divideScalar(Math.max(dt, 0.001)).clampLength(0, 22);
      s.spin.z -= s.vel.x * dt * 1.5;
      s.spin.y += s.vel.x * dt * 2;
    } else {
      s.vel.addScaledVector(s.off, -stiffness * dt);
      if (follow) this.push(s, px, py, size * 0.55, dt);
      s.vel.multiplyScalar(Math.exp(-friction * dt));
      s.off.addScaledVector(s.vel, dt);
    }
    s.spin.addScaledVector(s.rot, -stiffness * 0.7 * dt).multiplyScalar(Math.exp(-friction * 0.8 * dt));
    s.rot.addScaledVector(s.spin, dt);
  }

  // Shards ease away from the cursor.
  push(s, px, py, reach, dt) {
    const dx = s.home.x + s.off.x - px;
    const dy = s.home.y + s.off.y - py;
    const d = Math.hypot(dx, dy);
    if (d > reach || d < 0.001) return;
    const force = (1 - d / reach) * 7 * dt;
    s.vel.x += (dx / d) * force;
    s.vel.y += (dy / d) * force;
    s.vel.z += force * 1.4;
  }

  updateDust(dt, scroll, px, py, live) {
    const { dummy, dust, lean } = this;
    const follow = live && this.pointer.on;
    const t = live ? this.time : 0;
    this.grains.forEach((g, i) => {
      const depth = (DIST - g.z) / DIST;
      const span = WORLD_H * depth + 0.6;
      const drift = this.reduced ? 0 : scroll * (0.0012 + (g.z + 5) * 0.0004) + t * g.v * 0.05;
      const y = ((g.y * span + drift) % span) - span / 2;
      const x = (g.x * this.vw * depth) / 2 - lean.x * 0.12 * (g.z + 5);
      let tx = 0;
      let ty = 0;
      if (follow) {
        const dx = x - px * depth;
        const dy = y - py * depth;
        const r = Math.hypot(dx, dy);
        if (r < 1.5 && r > 0.01) {
          // Out and around, so the grains swirl past the cursor.
          const f = ((1 - r / 1.5) * 0.8) / r;
          tx = (dx - dy * 0.7) * f;
          ty = (dy + dx * 0.7) * f;
        }
      }
      g.ox = damp(g.ox, tx, 5, dt);
      g.oy = damp(g.oy, ty, 5, dt);
      dummy.position.set(x + g.ox, y + g.oy, g.z);
      dummy.rotation.set(g.a + t * g.v * 0.6, g.a * 2 + t * g.v * 0.8, g.a);
      dummy.scale.setScalar(g.size);
      dummy.updateMatrix();
      dust.setMatrixAt(i, dummy.matrix);
    });
    dust.instanceMatrix.needsUpdate = true;
  }

  dispose() {
    cancelAnimationFrame(this.raf);
    this.observer.disconnect();
    this.abort.abort();
    Object.values(this.geos).flat().forEach((g) => g.dispose());
    Object.values(this.looks).forEach(({ mesh, line }) => {
      [mesh].flat().forEach((m) => m.dispose());
      line?.dispose();
    });
    this.dust.geometry.dispose();
    this.dust.dispose();
    this.dustMat.dispose();
    this.env.dispose();
    this.renderer.dispose();
  }
}
