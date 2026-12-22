// The aviary's 3D birds on the game's feeder. Every bird is one of the
// aviary's BirdStage birds, which does all the posing; here they share one
// transparent canvas laid over the yard, and gain a way to leave.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { BirdStage } from '@/components/birdStage';
import { PECK_BODY, PECK_HEAD, poseWing } from '@/components/feederStage';
import { woodpeckerPose } from '@/lib/woodpecker';
import { FOODS } from './food.js';

const TILT = 0.12;           // looked at from a little above, as in the aviary
const BIRD_UNITS = 1.08;     // a perch's height, in the model's units
const PERCH_YAW = 0.95;       // how a bird on its perch is turned, in the aviary
const PER_SPECIES = 2;       // how many of one species can be out at once
const DROP_FROM = 0.95;      // how far above the feeder the food appears, in the same units
const DROP_S = 0.42;
const AHEAD = 0.36;          // food lands this far beyond its peck, clear of its face...
const HOP_S = 0.26;          // ...and it hops up to it in this long
const EAT_S = 0.5;           // from the peck landing to taking off
const CAGE_LEAN = 0.5;       // how far down it leans to a suet cage, against a seed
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
    const { x, y } = bird.shift;
    bird.holder.position.set(spot.x + x * px, -spot.y + y * px, bird.leaving ? 400 : bird.slot * 10);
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
    // Its peck can be made shallower, for food that stands up off the feeder.
    let dip = 0;
    const peck = stage.peck, bird = { sci, stage, holder, slot: 0, flight: null, leaving: null, lean: 1, shift: { x: 0, y: 0 } };
    stage.peck = function (...args) {
      stage.dip = dip;
      const beak = peck.apply(stage, args);
      dip = stage.dip;
      stage.dip = dip * bird.lean;
      return beak;
    };
    // The tip of the bill, on the head.
    const bill = stage.parts.beakLower;
    const box = new THREE.Box3();
    bill.traverse(o => { if (o.isMesh) { o.geometry.computeBoundingBox(); box.union(o.geometry.boundingBox); } });
    bird.tip = new THREE.Vector3(0, box.max.y, box.max.z);
    return bird;
  }

  const spot3 = new THREE.Vector3();
  /** Where the bill's tip is now, in the holder's space. */
  function billAt(bird) {
    bird.holder.updateWorldMatrix(true, true);
    return bird.holder.worldToLocal(bird.stage.parts.beakLower.localToWorld(spot3.copy(bird.tip)));
  }

  /** Where the bill meets its food: found by trying the peck. */
  function reach(bird, dir, lean) {
    const { stage } = bird, p = stage.parts;
    const parts = [stage.root, p.body, p.head];
    const kept = parts.map(o => o.rotation.clone()), y = p.body.position.y;
    stage.root.rotation.set(0, dir * PERCH_YAW, 0);
    p.body.rotation.x = -0.5 + (PECK_BODY + (woodpeckerPose(bird.sci)?.peck ?? 0)) * lean + (woodpeckerPose(bird.sci)?.body ?? 0);
    p.head.rotation.set(0.42 + PECK_HEAD * lean + (woodpeckerPose(bird.sci)?.head ?? 0), 0, 0);
    p.body.position.y = stage.bodyRestY - 0.05 * lean;
    const at = billAt(bird).clone();
    parts.forEach((o, i) => o.rotation.copy(kept[i]));
    p.body.position.y = y;
    return at;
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
    // No long wing stretches here: one would hold up its meal.
    stage.wings = { out: false, until: null };
    // Its last meal put these off.
    stage.hopIn = 4 + Math.random() * 6;
    stage.peckIn = 3 + Math.random() * 5;
    stage.preenIn = 5 + Math.random() * 8;
    // Its own clock (1 s) is set each frame, so the wings keep their beat
    // while the way in takes as long as the game wants.
    stage.entrance = {
      t: 0,
      plan: { kind: 'perch', side: left ? 'left' : 'right', dir, from: { x, y }, ctrl: { x: x * 0.4, y: y * 0.3 } },
    };
    bird.flight = { t: 0, seconds };
    return bird;
  }

  // ---------- feeding ----------

  function serve(bird, key) {
    const { stage } = bird, food = FOODS[key];
    // At the ends of the feeder it turns inward, so its food is not off the edge.
    const dir = bird.slot === 0 ? 1 : bird.slot === perches.length - 1 ? -1 : stage.yawTo < 0 ? -1 : 1;
    stage.yawTo = dir * PERCH_YAW;
    stage.preenT = stage.peckT = -1;
    stage.peckIn = stage.hopIn = stage.preenIn = 99;
    bird.lean = food.cage ? CAGE_LEAN : 1;
    const at = reach(bird, dir, bird.lean);
    const whole = new THREE.Group();
    whole.add(food.whole());
    if (food.cage) {
      whole.rotation.y = dir * -0.3;
      at.x += dir * 0.17;
    }
    const ahead = food.cage ? 0 : dir * AHEAD;
    whole.position.set(at.x + ahead, 0, at.z);
    bird.holder.add(whole);
    bird.meal = { t: 0, food, whole, x: at.x, ahead, dir, stage: 'drop', bite: null };
    bird.fretting = false;
    if (!still) { whole.position.y = DROP_FROM; return; }
    stage.yaw = stage.yawTo;
    stage.step(0);
  }

  /** The hop up to its food, `t` of the way through; true once it is there.
   * The food stays put on the feeder while the bird's holder moves. */
  function ahead(bird, t) {
    const m = bird.meal;
    bird.shift.x = m.ahead * smooth(t);
    bird.shift.y = m.ahead && t > 0 && t < 1 ? Math.sin(t * Math.PI) * 0.09 : 0;
    m.whole.position.x = m.x + m.ahead - bird.shift.x;
    m.whole.position.y -= bird.shift.y;
    place(bird);
    return !m.ahead || t >= 1;
  }

  /** One frame of a meal; true once the bird is ready to go. */
  function eat(bird, dt) {
    const m = bird.meal, { stage } = bird;
    m.t += dt;
    if (still) return m.t > 0.9;
    if (m.stage === 'drop') {
      // Falls, and gives one small bounce.
      const t = m.t / DROP_S;
      const hop = t < 1 ? 0 : Math.max(0, 1 - ((t - 1.18) / 0.18) ** 2) * 0.05;
      m.whole.position.y = t < 1 ? DROP_FROM * (1 - t * t) : hop;
      if (!m.food.cage) m.whole.rotation.z = t < 1 ? (1 - t) * 1.6 * -m.dir : 0;
      m.whole.scale.setScalar(smooth(t / 0.25));
      const near = ahead(bird, (m.t - DROP_S * 0.85) / HOP_S);
      stage.step(dt);
      // Wait out the end of a hop or a landing: they cancel a peck.
      if (t >= 1 && near && stage.hop >= 1 && stage.fold === 1) {
        Object.assign(m, { stage: 'peck', t: 0, deep: 0 });
        stage.peckT = 0;
        stage.pecks = 1;
      }
      return false;
    }
    if (m.whole.position.y > 0) m.whole.position.y = Math.max(0, m.whole.position.y - dt * 0.4);
    stage.step(dt);
    if (m.stage === 'peck') {
      const dip = stage.dip / bird.lean;
      if ((dip > 0.75 && dip < m.deep) || m.t > 1) {
        Object.assign(m, { stage: 'hold', t: 0, bite: new THREE.Group() });
        const piece = m.food.bite();
        m.bite.add(piece);
        piece.position.set(0, 0, 0);
        bird.holder.add(m.bite);
        m.whole.visible = !!m.food.cage;
        carry(bird);
      }
      m.deep = Math.max(m.deep, dip);
      return false;
    }
    carry(bird);
    return m.t > EAT_S;
  }

  /** The piece in its bill. Seeds go down as it straightens up; a crumb
   * of suet is carried off. */
  function carry(bird) {
    const m = bird.meal;
    if (!m?.bite) return;
    m.bite.position.copy(billAt(bird));
    m.bite.position.y = Math.max(m.bite.position.y, 0.06);   // not into the feeder
    if (!m.food.cage) m.bite.scale.setScalar(Math.max(0.001, 1 - smooth((m.t - 0.22) / 0.25)));
  }

  function clearMeal(bird) {
    if (!bird.meal) return;
    for (const part of [bird.meal.whole, bird.meal.bite]) {
      part?.removeFromParent();
      part?.traverse(o => o.geometry?.dispose());
    }
    bird.meal = null;
    bird.lean = 1;
    bird.shift = { x: 0, y: 0 };
  }

  /** Send a bird off: after its food, if it was given any. */
  function leave(bird, food) {
    if (food) serve(bird, food);
    bird.leaving = food ? { t: 0 } : takeOff(bird);
  }

  function takeOff(bird) {
    const { stage } = bird;
    if (still) return { t: LEAVE_S };
    const midair = stage.entrance !== null;
    const pos = stage.root.position;
    const dir = midair ? stage.entrance.plan.dir : stage.yaw < 0 ? -1 : 1;
    bird.flight = null;
    stage.entrance = null;
    stage.preenT = stage.peckT = -1;
    const spot = spots[bird.slot];
    return {
      t: 0, off: true, dir, midair,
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
    clearMeal(bird);
    bird.leaving = bird.flight = null;
    bird.stage.land();
  }

  /** `held`: the game is paused, and only birds already fed carry on. */
  function step(dt, held) {
    for (const bird of out) {
      const { stage, flight, leaving } = bird;
      if (held && !leaving) continue;
      if (leaving) {
        if (leaving.t >= LEAVE_S) { retire(bird); continue; }
        if (!leaving.off) {
          if (eat(bird, dt)) { bird.leaving = takeOff(bird); }
          continue;
        }
        if (leaving.t === 0) place(bird);
        flyOff(bird, dt);
        leaving.t += dt;
        if (bird.meal) {
          carry(bird);
          // The cage has done its job once the bird is on its way.
          const { whole, food } = bird.meal;
          if (food.cage) whole.scale.setScalar(Math.max(0.001, 1 - smooth((leaving.t - 0.25) / 0.3)));
        }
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
