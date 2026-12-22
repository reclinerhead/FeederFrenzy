// The aviary's 3D birds on the game's feeder. Every bird is one of the
// aviary's BirdStage birds, which does all the posing; here they share one
// transparent canvas laid over the yard, and gain a way to leave.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { BirdStage } from '@/components/birdStage';
import { poseWing } from '@/components/feederStage';

const TILT = 0.12;           // looked at from a little above, as in the aviary
const BIRD_UNITS = 1.08;     // a perch's height, in the model's units
const PER_SPECIES = 2;       // how many of one species can be out at once
const EAT_S = 0.6;
const LEAVE_S = 1.3;
const CARD = { w: 184, h: 148 };

const clamp = x => Math.min(1, Math.max(0, x));
const smooth = x => { const c = clamp(x); return c * c * (3 - 2 * c); };
const lerp = (a, b, t) => a + (b - a) * t;

// One download and one set of geometry, however many birds wear it.
const fetched = new Map();
const loadAsync = GLTFLoader.prototype.loadAsync;
GLTFLoader.prototype.loadAsync = function (url, ...rest) {
  if (!fetched.has(url)) fetched.set(url, loadAsync.call(this, url, ...rest));
  return fetched.get(url);
};

// A BirdStage only poses its bird here; the flock does the drawing.
const posesOnly = { setClearColor() {}, render() {} };

export function createFlock(canvas, perches, still) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(0, 1, 0, -1, 1, 6000);
  camera.position.z = 3000;
  scene.add(new THREE.HemisphereLight('#ffffff', '#9fb4cc', 1.55));
  const sun = new THREE.DirectionalLight('#fff4e0', 1.8);
  sun.position.set(3, 6, 5);
  scene.add(sun);

  const species = new Map();   // sci -> { state, birds, portrait }
  const out = new Set();       // birds on the feeder or in the air
  let spots = [];
  let width = 0, height = 0, px = 1;

  // ---------- the picture ----------

  function resize() {
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    if (box.width !== width || box.height !== height || ratio !== renderer.getPixelRatio()) {
      width = box.width; height = box.height;
      renderer.setDrawingBufferSize(width, height, ratio);
      camera.right = width; camera.bottom = -height;
      camera.updateProjectionMatrix();
    }
    spots = perches.map(p => {
      const r = p.getBoundingClientRect();
      return { x: r.left - box.left + r.width / 2, y: r.bottom - box.top, h: r.height };
    });
    px = spots[0].h / BIRD_UNITS;
    for (const bird of out) place(bird);
    draw();
  }

  function place(bird) {
    const spot = spots[bird.slot];
    bird.holder.position.set(spot.x, -spot.y, bird.leaving ? 400 : bird.slot * 10);
    bird.holder.scale.setScalar(px);
  }

  const draw = () => renderer.render(scene, camera);

  // A still for the level-up card, taken in a corner of the shared canvas.
  function takePortrait(bird) {
    const shot = document.createElement('canvas');
    shot.width = CARD.w * 2; shot.height = CARD.h * 2;
    const k = shot.width / canvas.width;
    const hidden = [...out].map(b => b.holder);
    hidden.forEach(h => { h.visible = false; });
    bird.holder.visible = true;
    bird.holder.scale.setScalar(1);
    bird.holder.position.set(0, 0, 0);
    bird.stage.land();
    bird.holder.updateWorldMatrix(true, true);
    const box = new THREE.Box3().setFromObject(bird.holder);
    const mid = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const half = Math.max(size.y / 2, size.x / 2 * CARD.h / CARD.w) * 1.04;
    const eye = new THREE.OrthographicCamera(-half * CARD.w / CARD.h, half * CARD.w / CARD.h, half, -half, 0.1, 100);
    eye.position.set(mid.x, mid.y, 50);
    // Never larger than the canvas it is taken on.
    const fit = Math.min(1, 1 / k, canvas.height / shot.height);
    const w = Math.floor(shot.width * fit), h = Math.floor(shot.height * fit);
    const full = renderer.getViewport(new THREE.Vector4());
    const ratio = renderer.getPixelRatio();
    renderer.setViewport(0, 0, w / ratio, h / ratio);
    renderer.render(scene, eye);
    shot.getContext('2d').drawImage(canvas, 0, canvas.height - h, w, h, 0, 0, shot.width, shot.height);
    renderer.setViewport(full);
    bird.holder.visible = false;
    hidden.forEach(h => { h.visible = true; });
    draw();
    return shot.toDataURL();
  }

  // ---------- hatching ----------

  async function hatch(sci) {
    const stage = new BirdStage(document.createElement('canvas'), sci, posesOnly);
    await stage.load();
    const holder = new THREE.Group();
    holder.rotation.x = TILT;
    holder.visible = false;
    holder.add(stage.spin);
    scene.add(holder);
    return { sci, stage, holder, slot: 0, flight: null, leaving: null };
  }

  async function load(sci) {
    const kind = { state: 'loading', birds: [], portrait: '' };
    species.set(sci, kind);
    try {
      const first = await hatch(sci);
      kind.portrait = takePortrait(first);
      kind.birds.push(first);
      kind.state = 'ready';
      while (kind.birds.length < PER_SPECIES) kind.birds.push(await hatch(sci));
    } catch (e) {
      if (!kind.birds.length) kind.state = 'failed';
      console.warn('No 3D bird for ' + sci, e);
    }
  }

  // ---------- flying ----------

  // Brake gently the whole way in: the aviary's own second-long arrival,
  // drawn out evenly, would hover for half of it.
  const along = t => 1 - (1 - clamp(t)) ** 0.62;

  function arrive(sci, slot, seconds) {
    const bird = species.get(sci).birds.find(b => !out.has(b));
    out.add(bird);
    bird.slot = slot;
    bird.leaving = null;
    place(bird);
    bird.holder.visible = true;
    const { stage } = bird;
    if (still) { stage.land(); bird.flight = null; return bird; }
    const spot = spots[slot];
    const left = slot < perches.length / 2;
    const dir = left ? 1 : -1;
    const x = -dir * ((left ? spot.x : width - spot.x) / px + 1);
    const y = (spot.y / px) * (0.35 + Math.random() * 0.4);
    stage.arrive(left ? 'left' : 'right');
    // Its own clock (1 s) is set each frame, so the wings keep their beat
    // while the way in takes as long as the game wants.
    stage.entrance = {
      t: 0,
      plan: { kind: 'perch', side: left ? 'left' : 'right', dir, from: { x, y }, ctrl: { x: x * 0.4, y: y * 0.3 } },
    };
    bird.flight = { t: 0, seconds };
    return bird;
  }

  function leave(bird, fed) {
    const { stage } = bird;
    if (still) { bird.leaving = { t: 0, wait: 0.3 }; return; }
    const midair = stage.entrance !== null;
    const pos = stage.root.position;
    const dir = midair ? stage.entrance.plan.dir : stage.yaw < 0 ? -1 : 1;
    bird.flight = null;
    stage.entrance = null;
    stage.preenT = -1;
    if (fed && !midair) { stage.peckT = 0; stage.pecks = 1; }
    const spot = spots[bird.slot];
    bird.leaving = {
      t: 0, wait: fed && !midair ? EAT_S : 0, dir, midair, fold: midair ? 0 : 1,
      from: { x: pos.x, y: pos.y },
      by: { x: ((dir > 0 ? width - spot.x : spot.x) / px + 2) * dir, y: spot.y / px * 0.8 },
    };
  }

  function flyOff(bird, dt) {
    const go = bird.leaving, { stage } = bird, p = stage.parts;
    const s = go.t / LEAVE_S;
    const at = r => ({ x: go.from.x + go.by.x * r ** 1.7, y: go.from.y + go.by.y * r ** 1.25 });
    const here = at(s), next = at(s + 0.02);
    const dx = next.x - here.x, dy = next.y - here.y;
    // Up off the perch out of its folded, leaning pose, not in a snap.
    const loose = go.midair ? 1 : smooth(s / 0.14);
    const was = { body: p.body.rotation.x, head: p.head.rotation.x, yaw: stage.root.rotation.y, tail: p.tail.rotation.x };
    if (go.t === 0) go.rest = was;
    stage.clock += dt;
    stage.pose(dt, {
      dir: go.dir, climb: dy / Math.hypot(dx, dy), raw: s,
      flare: go.midair ? 0 : 1 - smooth(s / 0.4), glide: 0, done: false,
    });
    if (loose < 1) {
      p.body.rotation.x = lerp(go.rest.body, p.body.rotation.x, loose);
      p.head.rotation.x = lerp(go.rest.head, p.head.rotation.x, loose);
      p.tail.rotation.x = lerp(go.rest.tail, p.tail.rotation.x, loose);
      stage.root.rotation.y = lerp(go.rest.yaw, stage.root.rotation.y, loose);
      poseWing(p.wingL1, p.wingL2, 1, 1 - loose, stage.flap, 1.2, 0);
      poseWing(p.wingR1, p.wingR2, -1, 1 - loose, stage.flap, 1.2, 0);
    }
    stage.root.position.set(here.x, here.y, 0);
  }

  function retire(bird) {
    out.delete(bird);
    bird.holder.visible = false;
    bird.leaving = bird.flight = null;
    bird.stage.land();
  }

  function step(dt) {
    for (const bird of out) {
      const { stage, flight, leaving } = bird;
      if (leaving) {
        if (leaving.wait > 0) {
          leaving.wait -= dt;
          if (!still) stage.step(dt);
          continue;
        }
        if (still || leaving.t >= LEAVE_S) { retire(bird); continue; }
        if (leaving.t === 0) place(bird);
        flyOff(bird, dt);
        leaving.t += dt;
      } else if (flight) {
        flight.t += dt;
        stage.entrance.t = along(flight.t / flight.seconds) - dt;
        stage.step(dt);
        if (!stage.entrance) bird.flight = null;
      } else if (!still) {
        // Running out of patience: it keeps hopping round.
        if (bird.fretting && stage.hopIn > 0.8) stage.hopIn = 0.8;
        stage.step(dt);
      }
    }
    draw();
  }

  resize();
  // The feeder also moves when the line of text under it wraps.
  const watch = new ResizeObserver(resize);
  watch.observe(canvas);
  watch.observe(canvas.parentElement.querySelector('.scene'));

  return {
    load,
    arrive,
    leave,
    step,
    /** 'loading', 'ready', 'busy' (every one of them is out) or 'failed'. */
    state(sci) {
      const kind = species.get(sci);
      if (!kind) return 'loading';
      return kind.state === 'ready' && kind.birds.every(b => out.has(b)) ? 'busy' : kind.state;
    },
    portrait: sci => species.get(sci)?.portrait || '',
    fret(bird, on) { bird.fretting = on; },
    clear() { for (const bird of [...out]) retire(bird); draw(); },
    get leaving() { return [...out].some(b => b.leaving); },
  };
}
