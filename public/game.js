// Feeder Frenzy: feed each bird the food it likes before it flies off.
(() => {
  'use strict';

  const FOODS = [
    { key: 'sunflower', name: 'Sunflower' },
    { key: 'nyjer', name: 'Nyjer' },
    { key: 'suet', name: 'Suet' },
    { key: 'peanuts', name: 'Peanuts' },
    { key: 'millet', name: 'Millet' },
  ];

  // Each bird's favourite at a feeder. Real birds eat more than one thing;
  // these are the classic pairings. `level` is the bird expertise level at
  // which the species starts visiting, so rarer birds are unlocked by levelling up.
  // `sci` finds the species' 3D bird (birds3d/README.md); the colours are for the
  // drawing shown where 3D is not available.
  const BIRDS = [
    { key: 'cardinal', name: 'Northern cardinal', sci: 'Cardinalis cardinalis', food: 'sunflower', level: 1,
      body: '#c2312b', belly: '#d2503f', wing: '#9a2420', beak: '#e8792b', crest: '#c2312b', mask: true },
    { key: 'goldfinch', name: 'American goldfinch', sci: 'Spinus tristis', food: 'nyjer', level: 1,
      body: '#e6bb2e', belly: '#f1d35a', wing: '#1f1f1f', beak: '#e89a4a', cap: '#1f1f1f', bar: true },
    { key: 'downy', name: 'Downy woodpecker', sci: 'Dryobates pubescens', food: 'suet', level: 1,
      body: '#2a2a2a', belly: '#f4f1ea', wing: '#1e1e1e', beak: '#3a3a3a', head: '#f4f1ea', cap: '#1e1e1e', nape: '#c62f2a', spots: true, longBeak: true },
    { key: 'bluejay', name: 'Blue jay', sci: 'Cyanocitta cristata', food: 'peanuts', level: 2,
      body: '#3f78c2', belly: '#e9eef2', wing: '#2c5fa8', beak: '#222', crest: '#3f78c2', necklace: true, bar: true },
    { key: 'housefinch', name: 'House finch', sci: 'Haemorhous mexicanus', food: 'sunflower', level: 2,
      body: '#8b7762', belly: '#e3d9c8', wing: '#6d5c4a', beak: '#b9a48e', head: '#c9423c', breast: '#c9423c', streaks: true, bar: true },
    { key: 'junco', name: 'Dark-eyed junco', sci: 'Junco hyemalis', food: 'millet', level: 3,
      body: '#5b6168', belly: '#f1efea', wing: '#4a4f55', beak: '#e9b7a8' },
    { key: 'chickadee', name: 'Black-capped chickadee', sci: 'Poecile atricapillus', food: 'sunflower', level: 4,
      body: '#9aa3a6', belly: '#efe7d6', wing: '#6f787c', beak: '#2a2a2a', head: '#ffffff', cap: '#1c1c1c', bib: true },
    { key: 'nuthatch', name: 'White-breasted nuthatch', sci: 'Sitta carolinensis', food: 'suet', level: 4,
      body: '#5f7f9c', belly: '#f6f4ee', wing: '#4b6a86', beak: '#30363b', head: '#f6f4ee', cap: '#1c1c1c', flank: '#b9744a', longBeak: true },
    { key: 'dove', name: 'Mourning dove', sci: 'Zenaida macroura', food: 'millet', level: 5,
      body: '#b9a48c', belly: '#cdb9a2', wing: '#9c8870', beak: '#333', spots: true, longTail: true },
    { key: 'titmouse', name: 'Tufted titmouse', sci: 'Baeolophus bicolor', food: 'peanuts', level: 6,
      body: '#8e99a3', belly: '#eee9e0', wing: '#77828c', beak: '#222', crest: '#8e99a3', flank: '#e2a878' },
    { key: 'redbellied', name: 'Red-bellied woodpecker', sci: 'Melanerpes carolinus', food: 'peanuts', level: 6,
      body: '#cfc3ab', belly: '#e6dcc6', wing: '#262626', beak: '#3a3a3a', head: '#e0d6c0', cap: '#d6402c', nape: '#d6402c', spots: true, bar: true, longBeak: true },
    { key: 'bunting', name: 'Indigo bunting', sci: 'Passerina cyanea', food: 'nyjer', level: 7,
      body: '#2f4fb8', belly: '#4467cf', wing: '#22377f', beak: '#c3c9cf' },
    { key: 'grosbeak', name: 'Rose-breasted grosbeak', sci: 'Pheucticus ludovicianus', food: 'sunflower', level: 8,
      body: '#1e1e1e', belly: '#f5f2ea', wing: '#1e1e1e', beak: '#eadfca', breast: '#d5304c', bar: true, ring: true },
  ];

  const MAX_HUNGRY = 3;
  const BIRDS_VERSION = 2;      // raise it when birds3d.js or the models change
  const BEST_KEY = 'feeder-frenzy-best';

  // ---------- drawing ----------

  function birdSvg(b) {
    const head = b.head || b.body;
    const p = [];
    p.push(b.longTail
      ? `<polygon points="30,56 -8,74 -4,80 32,68" fill="${b.wing}"/>`
      : `<polygon points="30,54 6,62 8,72 32,68" fill="${b.wing}"/>`);
    p.push('<path d="M52 76v12M60 76v12" stroke="#3a2f26" stroke-width="2.5" stroke-linecap="round"/>');
    p.push(`<ellipse cx="50" cy="58" rx="26" ry="20" fill="${b.body}"/>`);
    p.push(`<ellipse cx="57" cy="64" rx="18" ry="13" fill="${b.belly}"/>`);
    if (b.breast) p.push(`<ellipse cx="66" cy="56" rx="10" ry="9" fill="${b.breast}"/>`);
    if (b.streaks) p.push('<path d="M54 66l3 5M61 68l3 5M68 66l3 5M58 60l2 4" stroke="#6d5c4a" stroke-width="1.8" stroke-linecap="round"/>');
    if (b.flank) p.push(`<ellipse cx="50" cy="70" rx="9" ry="5" fill="${b.flank}"/>`);
    if (b.crest) p.push(`<polygon points="58,34 56,10 76,28" fill="${b.crest}"/>`);
    p.push(`<circle cx="70" cy="38" r="15" fill="${head}"/>`);
    if (b.cap) p.push(`<path d="M55.2 36a15 15 0 0 1 29.6 0z" fill="${b.cap}"/>`);
    if (b.nape) p.push(`<path d="M55.5 34a15 15 0 0 1 5-9l5 7z" fill="${b.nape}"/>`);
    if (b.bib) p.push('<path d="M70 46h14a15 15 0 0 1-10 7z" fill="#1c1c1c"/>');
    if (b.mask) p.push('<path d="M76 32h9v14h-9a8 8 0 0 1 0-14z" fill="#1c1c1c"/>');
    if (b.necklace) p.push('<path d="M58 47q12 9 25 1" fill="none" stroke="#1c1c1c" stroke-width="3" stroke-linecap="round"/>');
    p.push(b.longBeak
      ? `<polygon points="83,35 102,40 83,44" fill="${b.beak}"/>`
      : `<polygon points="83,34 96,40 83,45" fill="${b.beak}"/>`);
    if (b.ring) p.push('<circle cx="74" cy="36" r="4" fill="#4a4a4a"/>');
    p.push('<circle cx="74" cy="36" r="2.8" fill="#111"/><circle cx="74.9" cy="35.1" r=".9" fill="#fff"/>');
    p.push(`<ellipse cx="42" cy="57" rx="17" ry="10" transform="rotate(14 42 57)" fill="${b.wing}"/>`);
    if (b.bar) p.push('<path d="M33 54l16 6" stroke="#fff" stroke-width="3" stroke-linecap="round"/>');
    if (b.spots) {
      const c = b.key === 'dove' ? '#4a3d30' : '#fff';
      p.push(`<g fill="${c}"><circle cx="34" cy="56" r="1.8"/><circle cx="41" cy="60" r="1.8"/><circle cx="46" cy="55" r="1.8"/><circle cx="50" cy="61" r="1.8"/></g>`);
    }
    return `<svg viewBox="-10 0 115 92" aria-hidden="true">${p.join('')}</svg>`;
  }

  function foodSvg(key) {
    const wrap = s => `<svg viewBox="0 0 40 40" aria-hidden="true">${s}</svg>`;
    switch (key) {
      case 'sunflower':
        return wrap('<path d="M20 4c8 8 10 18 0 32C10 22 12 12 20 4z" fill="#26221f"/><path d="M20 8v24M16 13c-1 6 0 12 2 17M24 13c1 6 0 12-2 17" stroke="#efe9dc" stroke-width="1.6" fill="none" stroke-linecap="round"/>');
      case 'nyjer':
        return wrap('<g stroke="#191919" stroke-width="3.2" stroke-linecap="round"><path d="M8 28l8-14M17 32l7-15M26 27l7-13M13 13l5-7M24 11l4-6"/></g>');
      case 'suet':
        return wrap('<rect x="6" y="7" width="28" height="26" rx="3" fill="#f0e2c4" stroke="#8a7350" stroke-width="2"/><g fill="#8a5a2b"><circle cx="13" cy="15" r="2"/><circle cx="24" cy="13" r="2"/><circle cx="19" cy="22" r="2"/><circle cx="28" cy="24" r="2"/><circle cx="12" cy="27" r="2"/></g><path d="M6 20h28M20 7v26" stroke="#55606a" stroke-width="1.4"/>');
      case 'peanuts':
        return wrap('<path d="M12 8c6-3 12 2 10 9 6 1 10 8 6 13-4 6-13 4-14-3-6-1-9-9-5-15 1-2 2-3 3-4z" fill="#d9b072" stroke="#8a6532" stroke-width="2"/><path d="M13 14l3 3M19 24l4 3M12 19l2 1" stroke="#8a6532" stroke-width="1.5" stroke-linecap="round"/>');
      default:
        return wrap('<g fill="#ecd9a0" stroke="#a88a3f" stroke-width="1.6"><circle cx="12" cy="14" r="5"/><circle cx="26" cy="11" r="5"/><circle cx="20" cy="23" r="5"/><circle cx="31" cy="26" r="5"/><circle cx="10" cy="29" r="5"/></g>');
    }
  }

  // ---------- pure rules ----------

  // Pace is set by bird expertise level, which goes up every LEVEL_POINTS
  // points. Levels 1-4 are a warm-up: birds are patient, arrive slowly and
  // fewer perches are used, so a new player can find their feet. From level 5
  // the frenzy starts and each level is about 10% quicker, down to a floor.
  const LEVEL_POINTS = 250;
  const levelFor = points => Math.floor(points / LEVEL_POINTS) + 1;
  const WARMUP_PATIENCE = [18, 15, 12.5, 10.5];                        // levels 1-4
  const WARMUP_GAP = [5, 4.2, 3.5, 3];
  const WARMUP_PERCHES = [2, 2, 3, 4];
  const patienceFor = lvl => lvl <= WARMUP_PATIENCE.length            // seconds a bird waits
    ? WARMUP_PATIENCE[lvl - 1] : Math.max(3.5, 9 * 0.9 ** (lvl - 5));
  const gapFor = lvl => lvl <= WARMUP_GAP.length                      // seconds between arrivals
    ? WARMUP_GAP[lvl - 1] : Math.max(0.8, 2.6 * 0.9 ** (lvl - 5));
  const perchesFor = lvl => WARMUP_PERCHES[lvl - 1] || 4;              // birds on the feeder at once
  // How long a bird is in the air on its way in. Its patience only starts to
  // run out once it lands, so this is time to spot it and get the food ready.
  const flightFor = lvl => Math.max(1.8, 3.2 - 0.2 * (lvl - 1));
  // `left` is the share of the bird's patience remaining: an instant feed is
  // worth 25 before the streak bonus, a last-moment one 5.
  const pointsFor = (left, streak) => Math.round((5 + 20 * left) * (1 + Math.min(streak, 10) * 0.1));
  const visiting = lvl => BIRDS.filter(b => b.level <= lvl);

  // ---------- state ----------

  const $ = id => document.getElementById(id);
  const perches = [...document.querySelectorAll('.perch')];
  const tray = $('tray');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let playing = false, paused = false, resumeAt = 0, score = 0, level = 1, streak = 0, fed = 0, hungry = 0;
  let nextArrival = 0, holdFor = 0, last = 0, lastKey = '';
  let seen = {};          // species key -> visits so far
  let slots = [null, null, null, null];
  let queue = [];         // newly unlocked species, due to arrive next

  // The 3D birds, once they have loaded; null means the drawings are used.
  let flock = null, flockLoading = true;
  const portrait = b => {
    const src = flock && flock.portrait(b.sci);
    return src ? '<img src="' + src + '" alt="">' : birdSvg(b);
  };

  async function loadFlock() {
    try {
      const { createFlock } = await import('./birds3d.js?v=' + BIRDS_VERSION);
      const made = createFlock($('flock'), perches, reduced);
      // The first visitors, then the rest in the order they are unlocked.
      await Promise.all(visiting(1).map(b => made.load(b.sci)));
      flock = made;
      flockLoading = false;
      for (const b of BIRDS) if (b.level > 1) await made.load(b.sci);
    } catch (e) {
      console.warn('No 3D birds here, using the drawings.', e);
    }
    flockLoading = false;
  }

  const foodName = key => FOODS.find(f => f.key === key).name.toLowerCase();
  const say = text => { $('status').textContent = text; };

  function paint() {
    $('score').textContent = score;
    $('level').textContent = level;
    $('streak').textContent = streak;
    const dots = $('hungry').children;
    for (let i = 0; i < dots.length; i++) dots[i].classList.toggle('gone', i < hungry);
    $('hungry').setAttribute('aria-label', hungry + ' of ' + MAX_HUNGRY);
  }

  FOODS.forEach((f, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'food';
    btn.dataset.food = f.key;
    btn.innerHTML = foodSvg(f.key) + '<span>' + f.name + '</span><kbd>' + (i + 1) + '</kbd>';
    btn.addEventListener('click', () => serve(f.key, btn));
    tray.appendChild(btn);
  });

  // ---------- birds ----------

  function arrive() {
    const free = slots.map((s, i) => (s ? -1 : i)).filter(i => i >= 0);
    if (!free.length || slots.length - free.length >= perchesFor(level)) return;
    const slot = free[Math.floor(Math.random() * free.length)];
    // Leave out a species still loading, or with all its 3D birds out already.
    const can = b => !flock || ['ready', 'failed'].includes(flock.state(b.sci));
    let pool = visiting(level).filter(can);
    if (pool.length > 1) pool = pool.filter(b => b.key !== lastKey);
    const due = queue.findIndex(can);
    const species = due >= 0 ? queue.splice(due, 1)[0] : pool[Math.floor(Math.random() * pool.length)];
    if (!species) return;
    lastKey = species.key;
    seen[species.key] = (seen[species.key] || 0) + 1;

    const fly = flightFor(level);
    const model = flock && flock.state(species.sci) === 'ready' ? flock.arrive(species.sci, slot, fly) : null;
    const el = document.createElement('div');
    el.className = 'bird flying away' + (slot < 2 ? '' : ' flip') + (model ? ' modelled' : '');
    el.style.setProperty('--fly', fly + 's');
    el.style.setProperty('--fx', (slot < 2 ? -60 : 60) + 'vw');
    el.innerHTML = '<div class="want">' + foodSvg(species.food) + '</div>' + (model ? '' : birdSvg(species)) +
      '<div class="tag">' + species.name + '<span class="patience"><b></b></span></div>';
    perches[slot].appendChild(el);
    void el.offsetWidth;                 // start the fly-in transition
    el.classList.remove('away');

    const wait = patienceFor(level);
    const bird = { species, el, model, fly, wait, left: wait, early: false, isNew: seen[species.key] <= 2, bar: el.querySelector('b') };
    slots[slot] = bird;
    if (seen[species.key] === 1) say((/^[aeiou]/i.test(species.name) ? 'An ' : 'A ') + species.name.toLowerCase() + ' is flying in. It wants ' + foodName(species.food) + '.');
  }

  function land(slot) {
    const bird = slots[slot];
    bird.fly = 0;
    bird.el.classList.remove('flying');
    if (bird.early) { feed(slot); return; }
    if (bird.isNew) bird.el.classList.add('hint');
  }

  // The level-up notice. A level that unlocks species pauses the game and
  // shows a card for each one until the player continues; a level with nothing
  // new is a brief notice over the running game.
  function announce(lvl, fresh) {
    if (!fresh.length) {
      const note = $('levelup');
      note.textContent = 'Bird expertise level ' + lvl;
      note.classList.remove('show'); void note.offsetWidth; note.classList.add('show');
      return;
    }
    $('pause-title').textContent = 'Bird expertise level ' + lvl;
    $('pause-label').textContent = fresh.length === 1 ? 'New visitor' : 'New visitors';
    $('pause-birds').innerHTML = fresh.map(b => '<div class="unlock">' + portrait(b) + '<span><b>' + b.name + '</b><small>' +
      foodSvg(b.food) + 'eats ' + foodName(b.food) + '</small></span></div>').join('');
    paused = true;
    Sounds.setMood('pause');
    resumeAt = performance.now() + 400;      // a tap meant for the food tray can't close it
    document.body.classList.add('paused');
    $('pause').hidden = false;
    $('resume').focus();
  }

  function resume() {
    if (!paused || performance.now() < resumeAt) return;
    paused = false;
    Sounds.play('tap');
    Sounds.setMood('play');
    document.body.classList.remove('paused');
    $('pause').hidden = true;
    $('resume').blur();
    say('Birds are on their way.');
  }

  function depart(slot, wasFed) {
    const bird = slots[slot];
    if (!bird) return;
    slots[slot] = null;
    const el = bird.el;
    el.classList.remove('hint', 'fretting');
    if (bird.model) {
      el.classList.add('gone');          // the tag fades; the flock flies the bird
      flock.fret(bird.model, false);
      flock.leave(bird.model, wasFed ? bird.species.food : null);
      setTimeout(() => el.remove(), 400);
      return;
    }
    el.style.removeProperty('--fly');
    const go = () => {
      el.style.setProperty('--fx', (Math.random() < 0.5 ? -70 : 70) + 'vw');
      el.classList.add('away');
      setTimeout(() => el.remove(), reduced ? 320 : 700);
    };
    if (!wasFed) { go(); return; }
    // The food drops in front of it, it pecks, and then it goes.
    el.insertAdjacentHTML('beforeend', '<div class="morsel">' + foodSvg(bird.species.food) + '</div>');
    el.classList.add('fed');
    setTimeout(go, 900);
  }

  function serve(food, btn) {
    if (!playing || paused) return;
    Sounds.play('tap');
    btn.classList.add('pressed');
    setTimeout(() => btn.classList.remove('pressed'), 110);

    // Feed the bird that has been waiting longest among those that eat this;
    // failing that, have it ready for the next one to land.
    let pick = -1;
    slots.forEach((b, i) => {
      if (!b || b.early || b.species.food !== food) return;
      const p = slots[pick];
      if (!p || (b.fly ? p.fly && b.fly < p.fly : p.fly || b.left < p.left)) pick = i;
    });

    // A second tap of food already put out for a bird in the air costs nothing.
    if (pick < 0 && slots.some(b => b && b.early && b.species.food === food)) return;

    if (pick < 0) {
      streak = 0;
      Sounds.play('wrong');
      btn.classList.remove('spilled'); void btn.offsetWidth; btn.classList.add('spilled');
      say(slots.some(Boolean) ? 'Nobody on the feeder eats ' + foodName(food) + '. Streak lost.' : 'No birds yet. Wait for one to land.');
      paint();
      return;
    }
    if (slots[pick].fly) {
      slots[pick].early = true;
      Sounds.play('ready');
      say(FOODS.find(f => f.key === food).name + ' ready for the ' + slots[pick].species.name.toLowerCase() + '.');
      return;
    }
    feed(pick);
  }

  function feed(pick) {
    const bird = slots[pick];
    streak += 1;
    fed += 1;
    Sounds.play('fed', streak);
    const quick = bird.left / bird.wait;
    const gained = pointsFor(quick, streak - 1);
    const fedText = bird.species.name + (quick > 0.75 ? ' fed quickly, +' : ' fed, +') + gained + '.';
    score += gained;
    const reached = levelFor(score);
    if (reached > level) {
      const fresh = BIRDS.filter(b => b.level > level && b.level <= reached);
      level = reached;
      queue.push(...fresh);
      Sounds.play('levelUp', fresh.length > 0);
      say(fedText + ' Your bird expertise is now level ' + level + '.' +
        (fresh.length ? ' New visitors: ' + fresh.map(b => b.name.toLowerCase() + ', eats ' + foodName(b.food)).join('; ') + '.' : ''));
      announce(level, fresh);
    } else {
      say(fedText);
    }
    depart(pick, true);
    paint();
  }

  // ---------- loop ----------

  // One loop for the game and the 3D birds. It outlives the game by a moment,
  // while the last birds leave.
  let looping = false;
  function run() {
    last = performance.now();
    if (!looping) { looping = true; requestAnimationFrame(tick); }
  }

  function tick(now) {
    const dt = Math.max(0, Math.min(0.1, (now - last) / 1000));   // a hidden tab doesn't cost the player birds
    last = now;
    if (!paused) {
      if (playing) play(dt);
    }
    if (flock) flock.step(dt, paused);
    looping = playing || !!(flock && flock.leaving);
    if (looping) requestAnimationFrame(tick);
  }

  function play(dt) {
    // Hold the first arrival for the 3D birds, but not for ever.
    holdFor -= dt;
    if (flockLoading && holdFor > 0) return;

    nextArrival -= dt;
    if (nextArrival <= 0) {
      arrive();
      nextArrival = gapFor(level) * (0.7 + Math.random() * 0.6);
    }

    slots.forEach((bird, i) => {
      if (!bird || !playing) return;
      if (bird.fly) {
        bird.fly -= dt;
        if (bird.fly <= 0) land(i);
        return;
      }
      bird.left -= dt;
      const frac = Math.max(0, bird.left / bird.wait);
      bird.bar.style.transform = 'scaleX(' + frac.toFixed(3) + ')';
      bird.el.classList.toggle('fretting', frac < 0.3);
      if (bird.model) flock.fret(bird.model, frac < 0.3);
      if (!bird.isNew) bird.el.classList.toggle('hint', frac < 0.45);
      if (bird.left <= 0) {
        hungry += 1;
        streak = 0;
        say('The ' + bird.species.name.toLowerCase() + ' gave up. It wanted ' + foodName(bird.species.food) + '.');
        depart(i, false);
        paint();
        if (hungry >= MAX_HUNGRY) end(); else Sounds.play('hungry');
      }
    });
  }

  function start() {
    if (flock) flock.clear();
    perches.forEach(p => p.replaceChildren());
    slots = [null, null, null, null];
    $('levelup').classList.remove('show');
    paused = false; document.body.classList.remove('paused'); $('pause').hidden = true;
    score = 0; level = 1; streak = 0; fed = 0; hungry = 0; seen = {}; lastKey = ''; queue = [];
    nextArrival = 0.6;
    holdFor = 8;
    playing = true;
    Sounds.play('tap');
    Sounds.setMood('play');
    $('sheet').hidden = true;
    say('Birds are on their way.');
    paint();
    run();
  }

  function end() {
    playing = false;
    slots.forEach((b, i) => depart(i, false));
    let best = 0;
    try { best = Number(localStorage.getItem(BEST_KEY)) || 0; } catch (e) {}
    const isBest = score > best;
    if (isBest) { try { localStorage.setItem(BEST_KEY, String(score)); } catch (e) {} }
    Sounds.play('over', isBest);
    Sounds.setMood('off');
    $('sheet-title').textContent = 'The feeder is empty';
    $('sheet-text').textContent = 'You reached bird expertise level ' + level + ' and fed ' + fed + (fed === 1 ? ' bird' : ' birds') + ' before three went hungry.';
    const s = $('sheet-score');
    s.hidden = false;
    s.textContent = 'Level ' + level + ', ' + score + ' points' + (isBest ? ', your best yet' : ' (best: ' + best + ')');
    $('go').textContent = 'Fill the feeder again';
    setTimeout(() => { $('sheet').hidden = false; $('go').focus(); }, 700);
  }

  function toggleSound() {
    Sounds.setMuted(!Sounds.muted);
    Sounds.play('tap');
    paintSound();
  }
  function paintSound() {
    $('sound').setAttribute('aria-pressed', String(!Sounds.muted));
    $('sound').title = Sounds.muted ? 'Turn sound on (M)' : 'Turn sound off (M)';
  }

  $('sound').addEventListener('click', toggleSound);
  $('go').addEventListener('click', start);
  $('resume').addEventListener('click', resume);
  document.addEventListener('keydown', e => {
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    if (paused && e.key === 'Escape') { resume(); return; }
    if (e.key === 'm' || e.key === 'M') { toggleSound(); return; }
    const n = Number(e.key);
    if (playing && n >= 1 && n <= FOODS.length) {
      e.preventDefault();
      serve(FOODS[n - 1].key, tray.children[n - 1]);
    }
  });
  document.addEventListener('visibilitychange', () => { last = performance.now(); });

  paint();
  paintSound();
  loadFlock();
})();
