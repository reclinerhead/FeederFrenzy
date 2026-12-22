// Feeder Frenzy's sounds. Everything is made here with the Web Audio API, so
// there are no audio files to download: wooden notes for the game, wind chimes
// and a breeze behind it. It is all in C pentatonic, so any two sounds that
// overlap still agree with each other.
const Sounds = (() => {
  'use strict';

  const MUTE_KEY = 'feeder-frenzy-muted';
  const Context = window.AudioContext || window.webkitAudioContext;

  // How the ambience sits behind the game: while playing, while a level-up
  // card is open, and when no game is running.
  const AMBIENCE = { play: 1, pause: 0.4, off: 0 };

  // Overtones as [multiple of the note, loudness, share of the note's length].
  const WOOD = [[1, 1, 1], [3.98, 0.28, 0.35], [9.1, 0.07, 0.15]];
  const CHIME = [[1, 1, 1], [2.76, 0.4, 0.6], [5.4, 0.16, 0.35]];
  const DULL = [[1, 1, 1], [2, 0.6, 0.8], [3, 0.35, 0.6], [4, 0.12, 0.4]];
  const WARM = [[1, 1, 1], [2, 0.3, 0.8], [3, 0.12, 0.6]];

  // Note n of the C pentatonic scale, counting up from middle C.
  const note = n => 261.63 * 2 ** (Math.floor(n / 5) + [0, 2, 4, 7, 9][((n % 5) + 5) % 5] / 12);

  let ctx = null, master, dry, wet, ambience, mood = 'off', chimeTimer = 0;
  let muted = false;
  try { muted = localStorage.getItem(MUTE_KEY) === '1'; } catch (e) {}

  // ---------- setting up ----------

  function fill(seconds, make) {
    const buffer = ctx.createBuffer(2, Math.ceil(seconds * ctx.sampleRate), ctx.sampleRate);
    for (let c = 0; c < 2; c++) make(buffer.getChannelData(c));
    return buffer;
  }

  function build() {
    ctx = new Context();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.8;
    const limit = ctx.createDynamicsCompressor();   // several sounds at once can't distort
    limit.threshold.value = -10;
    limit.ratio.value = 8;
    master.connect(limit).connect(ctx.destination);

    dry = ctx.createGain();
    dry.connect(master);

    // A soft outdoor echo.
    wet = ctx.createConvolver();
    wet.buffer = fill(1.8, d => {
      let low = 0;
      for (let i = 0; i < d.length; i++) {
        low += 0.35 * (Math.random() * 2 - 1 - low);
        d[i] = low * (1 - i / d.length) ** 3;
      }
    });
    const echo = ctx.createGain();
    echo.gain.value = 0.35;
    wet.connect(echo).connect(master);

    ambience = ctx.createGain();
    ambience.gain.value = 0;
    ambience.connect(master);
    ambience.connect(wet);
    breeze();
  }

  // Looped noise through a filter that wanders, so the wind rises and falls.
  function breeze() {
    const wind = ctx.createBufferSource();
    wind.buffer = fill(9, d => {
      let a = 0, b = 0;
      const fade = Math.floor(ctx.sampleRate), head = new Float32Array(fade);
      for (let i = -fade; i < d.length; i++) {
        const white = Math.random() * 2 - 1;
        a = 0.99 * a + 0.1 * white;
        b = 0.9 * b + 0.12 * white;
        if (i < 0) head[i + fade] = a + b; else d[i] = a + b;
      }
      // Blend the end into what came before the start, so the loop has no seam.
      for (let i = 0; i < fade; i++) {
        const x = i / fade, at = d.length - fade + i;
        d[at] = d[at] * Math.sqrt(1 - x) + head[i] * Math.sqrt(x);
      }
    });
    wind.loop = true;
    const tone = ctx.createBiquadFilter();
    tone.type = 'bandpass';
    tone.frequency.value = 480;
    tone.Q.value = 0.6;
    const level = ctx.createGain();
    level.gain.value = 0.07;
    wind.connect(tone).connect(level).connect(ambience);
    for (const [param, hz, depth] of [[tone.frequency, 0.07, 190], [tone.frequency, 0.17, 80], [level.gain, 0.11, 0.03]]) {
      const drift = ctx.createOscillator(), amount = ctx.createGain();
      drift.frequency.value = hz;
      amount.gain.value = depth;
      drift.connect(amount).connect(param);
      drift.start();
    }
    wind.start();
  }

  // Now and then the breeze catches the wind chimes.
  function chimes() {
    clearTimeout(chimeTimer);
    if (mood === 'off' || muted) return;
    chimeTimer = setTimeout(() => {
      if (ctx.state === 'running' && mood !== 'off') {
        const count = 1 + Math.floor(Math.random() * 4);
        let at = 0;
        for (let i = 0; i < count; i++) {
          strike(note(10 + Math.floor(Math.random() * 6)), at, 0.02 + Math.random() * 0.025, 2.6, CHIME, ambience, Math.random() * 1.2 - 0.6);
          at += 0.12 + Math.random() * 0.4;
        }
      }
      chimes();
    }, 3500 + Math.random() * 6000);
  }

  // Browsers only allow sound once the player has tapped or pressed something.
  function wake() {
    if (!Context || muted) return false;
    if (!ctx) build();
    if (ctx.state !== 'running' && !document.hidden) ctx.resume().catch(() => {});
    return true;
  }

  // ---------- one note ----------

  function strike(hz, delay, loud, length, overtones, out, pan) {
    const t = ctx.currentTime + 0.005 + delay;
    const bus = ctx.createGain();
    let end = bus;
    if (pan && ctx.createStereoPanner) {
      end = ctx.createStereoPanner();
      end.pan.value = pan;
      bus.connect(end);
    }
    if (out) end.connect(out); else { end.connect(dry); end.connect(wet); }
    overtones.forEach(([times, share, part], i) => {
      if (hz * times > 14000) return;
      const osc = ctx.createOscillator(), env = ctx.createGain(), stop = t + length * part;
      osc.frequency.value = hz * times;
      env.gain.setValueAtTime(0, t);
      env.gain.linearRampToValueAtTime(loud * share, t + 0.004);
      env.gain.exponentialRampToValueAtTime(0.0001, stop);
      osc.connect(env).connect(bus);
      osc.start(t);
      osc.stop(stop + 0.02);
      if (!i) osc.onended = () => end.disconnect();
    });
  }

  // ---------- the sounds ----------

  const make = {
    // Any button: a small wooden tick.
    tap() { strike(620, 0, 0.42, 0.09, WOOD); },

    // Food put out for a bird that is still in the air.
    ready() { strike(note(7), 0.03, 0.26, 0.35, WOOD); },

    // Fed: two rising notes, a step higher for each bird in the streak.
    fed(streak) {
      const n = 5 + Math.min(streak - 1, 7);
      strike(note(n), 0.03, 0.26, 0.45, WOOD);
      strike(note(n + 2), 0.12, 0.28, 0.7, WOOD);
    },

    // Wrong food: two dull notes going down. Meant to be a shrug, not a buzzer.
    wrong() {
      strike(311, 0.03, 0.24, 0.22, DULL);
      strike(233, 0.15, 0.28, 0.36, DULL);
    },

    // A bird gave up and left hungry.
    hungry() {
      strike(note(6), 0, 0.2, 0.5, WARM);
      strike(note(4), 0.16, 0.2, 0.5, WARM);
      strike(note(2), 0.32, 0.2, 0.9, WARM);
    },

    // Level up: a run up the scale into a chord. With new visitors to meet, the
    // chord is fuller and the chimes shimmer over it.
    levelUp(visitors) {
      const from = 0.22, step = 0.095;
      [3, 5, 7, 8, 10].forEach((n, i) => strike(note(n), from + i * step, 0.24, 0.6, WOOD, null, (i - 2) * 0.15));
      const top = from + 5 * step + 0.06;
      for (const n of visitors ? [0, 5, 7, 8, 10] : [5, 7, 10]) strike(note(n), top, 0.13, visitors ? 2.4 : 1.3, WARM);
      if (visitors) {
        [10, 12, 13, 15, 13, 17, 15].forEach((n, i) => strike(note(n), top + 0.12 + i * 0.11, 0.05, 1.6, CHIME, null, i % 2 ? 0.5 : -0.5));
      }
    },

    // The day is over: a slow phrase that comes to rest, brighter for a new best.
    over(best) {
      [7, 5, 3, 5].forEach((n, i) => strike(note(n), 0.1 + i * 0.24, 0.22, 0.9, WARM));
      for (const n of [0, 3, 5]) strike(note(n), 1.1, 0.13, 2.2, WARM);
      if (best) [10, 12, 13, 15].forEach((n, i) => strike(note(n), 1.35 + i * 0.12, 0.06, 1.8, CHIME));
    },
  };

  function play(name, detail) {
    if (wake()) make[name](detail);
  }

  function setMood(next) {
    mood = next;
    if (!wake()) return;
    ambience.gain.setTargetAtTime(AMBIENCE[mood], ctx.currentTime, 0.8);
    chimes();
  }

  function setMuted(value) {
    muted = value;
    try { localStorage.setItem(MUTE_KEY, muted ? '1' : '0'); } catch (e) {}
    if (muted) {
      clearTimeout(chimeTimer);
      if (ctx) master.gain.setTargetAtTime(0, ctx.currentTime, 0.02);
    } else if (wake()) {
      master.gain.setTargetAtTime(0.8, ctx.currentTime, 0.02);
      setMood(mood);
    }
  }

  // Quiet while the player is in another app or tab. Some phones hold the sound
  // back on return until the next tap, so a tap wakes it too.
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend().catch(() => {}); else wake();
  });
  document.addEventListener('click', () => { if (ctx) wake(); }, true);

  return { play, setMood, setMuted, get muted() { return muted; } };
})();
