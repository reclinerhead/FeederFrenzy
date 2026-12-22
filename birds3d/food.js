// The food put out for a bird, a little larger than life so it reads at the
// size of a phone. Each stands on y = 0, in the bird model's units, and has
// a `bite`: the piece the bird takes, which may be the whole of it.
import * as THREE from 'three';

const paint = (color, more) => new THREE.MeshLambertMaterial({ color, flatShading: true, ...more });
const HUSK = paint('#26221f'), STRIPE = paint('#efe9dc'), NYJER = paint('#1d1b1a');
const SHELL = paint('#d9b072'), DIMPLE = paint('#a87f48');
const MILLET = paint('#ecd08a'), MILLET_DARK = paint('#d9b566');
const FAT = paint('#f0e2c4'), WIRE = paint('#3f5a4c');
const BITS = [paint('#8a5a2b'), paint('#26221f'), paint('#c98a3a')];

const mesh = (geometry, material, x = 0, y = 0, z = 0) => {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z);
  return m;
};

// A teardrop with its pale stripes, lying on its side.
function sunflower() {
  const outline = [[0, -0.15], [0.05, -0.12], [0.078, -0.05], [0.07, 0.02], [0.035, 0.1], [0, 0.15]]
    .map(([x, y]) => new THREE.Vector2(x, y));
  const seed = new THREE.Group();
  seed.add(mesh(new THREE.LatheGeometry(outline, 12), HUSK));
  // Stripes: slivers of the same shape, a hair larger.
  const proud = outline.map(p => new THREE.Vector2(p.x * 1.05, p.y));
  for (let i = 0; i < 6; i++) seed.add(mesh(new THREE.LatheGeometry(proud, 2, i * Math.PI / 3, 0.36), STRIPE));
  seed.scale.z = 0.62;
  seed.rotation.set(-0.5, 0, 1.15);
  seed.position.y = 0.09;
  return seed;
}

// Thin black slivers, in a little heap.
function nyjer() {
  const heap = new THREE.Group();
  const sliver = new THREE.SphereGeometry(0.018, 6, 5);
  for (const [x, y, z, turn, tip] of [
    [-0.09, 0.02, 0.03, 0.3, 0.1], [0.08, 0.02, 0.05, -0.5, 0], [0, 0.02, 0.09, 0.1, 0.05], [0.02, 0.02, -0.05, 0.8, 0],
    [-0.03, 0.055, 0.02, -0.4, 0.35], [0.05, 0.06, 0.02, 0.5, -0.3], [0, 0.095, 0.03, 0.1, 0.2],
  ]) {
    const s = mesh(sliver, NYJER, x, y, z);
    s.scale.x = 4;
    s.rotation.set(0, turn, tip);
    heap.add(s);
  }
  heap.scale.setScalar(1.25);
  return heap;
}

// A whole peanut in its shell: two lobes and a waist.
function peanut() {
  const outline = [[0, -0.17], [0.05, -0.155], [0.078, -0.11], [0.08, -0.06], [0.056, 0], [0.068, 0.055], [0.066, 0.105], [0.04, 0.145], [0, 0.155]]
    .map(([x, y]) => new THREE.Vector2(x, y));
  const nut = new THREE.Group();
  nut.add(mesh(new THREE.LatheGeometry(outline, 12), SHELL));
  const dent = new THREE.SphereGeometry(0.011, 5, 4);
  for (const y of [-0.11, -0.06, 0.06, 0.105]) {
    for (let i = 0; i < 7; i++) {
      const a = i / 7 * Math.PI * 2 + y * 9;
      const r = y < 0 ? 0.077 : 0.066;
      nut.add(mesh(dent, DIMPLE, Math.cos(a) * r, y, Math.sin(a) * r));
    }
  }
  nut.rotation.z = 1.25;
  nut.position.y = 0.085;
  return nut;
}

// A pinch of small round seeds.
function millet() {
  const heap = new THREE.Group();
  const seed = new THREE.IcosahedronGeometry(0.036, 1);
  [[-0.08, 0.034, 0.02], [0, 0.034, 0.07], [0.08, 0.034, 0.03], [0.01, 0.034, -0.04], [-0.05, 0.034, 0.09], [0.13, 0.034, 0.08],
    [-0.03, 0.09, 0.03], [0.045, 0.09, 0.03]].forEach((p, i) => heap.add(mesh(seed, i % 3 ? MILLET : MILLET_DARK, ...p)));
  return heap;
}

// A cake of suet in its wire cage. The bird takes a crumb of it.
function suet() {
  const cage = new THREE.Group();
  const w = 0.4, h = 0.42, d = 0.13;
  const cake = mesh(new THREE.BoxGeometry(w - 0.05, h - 0.06, d - 0.03), FAT, 0, h / 2, 0);
  cage.add(cake);
  const bit = new THREE.IcosahedronGeometry(0.018, 0);
  for (let i = 0; i < 22; i++) {
    const x = ((i * 0.618) % 1 - 0.5) * (w - 0.1), y = ((i * 0.381 + 0.13) % 1) * (h - 0.12) + 0.06;
    cage.add(mesh(bit, BITS[i % 3], x, y, (i % 4 ? 1 : -1) * (d / 2 - 0.014)));
  }
  const wire = (length, x, y, z, turn, r = 0.0075) => {
    const m = mesh(new THREE.CylinderGeometry(r, r, length, 5), WIRE, x, y, z);
    if (turn === 'x') m.rotation.z = Math.PI / 2;
    if (turn === 'z') m.rotation.x = Math.PI / 2;
    cage.add(m);
  };
  for (const z of [-d / 2, d / 2]) {
    for (let i = 0; i <= 4; i++) wire(h, (i / 4 - 0.5) * w, h / 2, z, '', i % 4 ? 0.0075 : 0.012);
    for (let i = 0; i <= 4; i++) wire(w, 0, i / 4 * h, z, 'x', i % 4 ? 0.0075 : 0.012);
  }
  for (const x of [-w / 2, w / 2]) for (let i = 0; i <= 4; i++) wire(d, x, i / 4 * h, 0, 'z');
  // The loop it hangs by.
  const loop = mesh(new THREE.TorusGeometry(0.06, 0.009, 5, 14, Math.PI), WIRE, 0, h, 0);
  cage.add(loop);
  return cage;
}

function crumb() {
  const c = new THREE.Group();
  c.add(mesh(new THREE.IcosahedronGeometry(0.05, 0), FAT));
  c.add(mesh(new THREE.IcosahedronGeometry(0.02, 0), BITS[0], 0.03, 0.02, 0.03));
  return c;
}

// The piece in the bill, for the heaps: one seed of them.
const one = (heap, i) => () => { const s = heap().children[i]; s.position.set(0, 0, 0); return s; };

export const FOODS = {
  sunflower: { whole: sunflower, bite: sunflower },
  nyjer: { whole: nyjer, bite: one(nyjer, 6) },
  peanuts: { whole: peanut, bite: peanut },
  millet: { whole: millet, bite: one(millet, 6) },
  // The cage stays put while the bird takes its crumb: it pecks at the
  // near edge, and only leans part of the way down to it.
  suet: { whole: suet, bite: crumb, cage: true },
};
