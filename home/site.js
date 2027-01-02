/* Homepage: looping videos, falling sticky notes, the heap, the footer halftones */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const seen = (el, cb) => new IntersectionObserver(es => cb(es[es.length - 1].isIntersecting), { rootMargin: '80px' }).observe(el);
const COLORS = ['#f0d795', '#f2afc8', '#a3dfbd', '#9fd8e2']; // cream, pink, green, blue
const INK = { '#f0d795': '#6b4a0a', '#f2afc8': '#7a1f45', '#a3dfbd': '#12553a', '#9fd8e2': '#0f4f5e' }; // the words: a darker shade of each note

// Videos play by themselves while on screen. One small button pauses each picture.
const ICON = { pause: 'M7 5h4v14H7zM13 5h4v14h-4z', play: 'M8 5.2v13.6L19 12z' };
for (const box of document.querySelectorAll('.vid')) {
  const v = box.querySelector('video'), b = document.createElement('button'); let held = calm, on = false;
  b.type = 'button'; b.className = 'pp'; box.append(b);
  const draw = () => { b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${held ? ICON.play : ICON.pause}"/></svg>`; b.setAttribute('aria-pressed', held); b.setAttribute('aria-label', held ? 'Play' : 'Pause'); };
  const sync = () => { box.paused = held; if (v) on && !held ? v.play().catch(() => {}) : v.pause(); };
  b.addEventListener('click', () => { held = !held; draw(); sync(); }); draw(); sync();
  if (!v) continue;
  seen(box, x => { on = x; sync(); });
  if (v.dataset.from) { const a = +v.dataset.from, z = +v.dataset.to, back = () => { v.currentTime = a; }; v.addEventListener('loadedmetadata', back, { once: true }); if (v.readyState > 0) back(); v.addEventListener('timeupdate', () => { if (v.currentTime > z) back(); }); v.addEventListener('ended', () => { back(); sync(); }); }
}

const NOTES = `Blink holds 2 frames too long, SH_012|Arjun: SH_020 is v3, not v4|Rain layer missing in SC_04|Who has the SC_02 layout?|Kabir wants the boat bigger|Send Leela the new boards|SH_031 cut. Tell Divya|Lamp should flicker, SH_007|Drive link expired again|Retake: hand pops, SH_018|Farhan out till Monday|BG for SC_05 is in Downloads|Two files called final_v2|Ask Nikhil about grain|SH_044 is 96 frames, not 72|Boots are red, not brown|Client call, 4 pm|Rename SC_03 files|Which tab is the real one?|Puddle reflection, SH_009|SH_015 waiting on layout|Don't use the old palette|Invoice for November|Eyeline is off, SH_026|SC_06 moved to Seq 02|Animatic v5 is out|Meera has the hard drive|SH_002 approved on WhatsApp|Approved by whom?|Hood shape changed, SH_011|Add 8 frames to SH_033|Dropdown is broken again|Clean Up starts Thursday|Scratch audio, SC_01|SH_027 has no owner|Paper boat has 3 folds|Export at 24, not 25 fps|Divya: tree is too green|Row 48 got deleted|Smear on 2s, SH_019|SC_04 boards re-uploaded|Storage is 98% full|SH_038 is blocked|Shadow side is wrong, SH_005|Festival deadline, 26 Feb|Send MP4, not MOV|Check SH_022 against SH_023|Leela on SC_07 next|Window light, SH_014|Teaser needs 6 shots|Someone sorted column C|SH_036: lose the umbrella|Kabir's notes, voice msg 3|New hire needs access|Line weight, SH_029|Is SH_010 a retake or new?|Backup before Friday|SC_02 is one shot short|Colour key for night|Frame 34 has a gap|SH_041 feels slow|Reply to Arjun!|Overlap on the plaits, SH_016|BG_12 is the wrong size|Merge the two trackers|Nikhil has v6, sheet says v4|Lip sync, SH_028|Water loop, 12 drawings|SH_006 done? Really done?|Pay the sound studio|Ref photos, monsoon lane|SC_08 has no BG list|Weekly review, 11 am|Camera shake, 4 frames|Fix the fps column|SH_035 starts too early|Titles need a font licence|Shot list v9 is live|Not that v9|Ink bleeds on SH_021|Farhan needs SH_013 by noon|Tail end of SC_05|Leela: field guide is off|Ask for one more week|Scan pages 14 to 20|SH_030 to Kabir tonight|Formula says #REF!|Boat drifts left, SH_024|Steps are 4, not 5|Snack run|SC_01 locked. Don't touch|Someone touched SC_01|Hold the last pose, SH_040|Chat export for notes|SH_037: door opens inward|Divya asked twice|Raincoat highlight, SH_008|Sunday render, who's in?|Update 11 status cells|SH_017 looks great, ship it|Add SH_021a and SH_021b|Layout pass 2, SC_06|File is view only|Request access, again|SH_042 swap with SH_043|Tara's face, use sheet 3|Exposure sheet, page 2|Kabir on a flight till 6|SH_025 needs in-betweens|Which Drive folder?|Night BG for SC_03|SH_032 has two artists|Nobody has SH_034|Ripples on 3s, SH_039|Call the printer|Poster needs layers|Smile is too wide, SH_004|Copy tab for Scene 09|Dates are in US format|SH_001 opens on black|Missing: 3 PSDs|Old link in pinned msg|Tell Farhan it moved|Sound says 1:58, we say 2:04|SH_045 is new since lunch|Ask Meera, she'll know|Count the shots again|SC_07 boards by Tuesday|Wrong boat in SH_023|Comp notes in the email|Which email?|SH_003 needs a cleaner arc|Print the schedule|Schedule changed|Tablet pen is missing|SH_046: cut on the splash|Render died at 71%|Kabir likes take 2|Take 2 of what?|End credits spelling|Move review to Friday`.split('|');
const pool = NOTES.map((t, i) => [Math.sin(i * 91.7) * 1e4 % 1, i]).sort((a, b) => a[0] - b[0]).map(a => a[1]);
const D = Math.min(2, devicePixelRatio || 1);
// One post-it: sticky edge flat at the top, bottom curling up off the page
  function paint(s, bg, text) {
    const c = document.createElement('canvas'), P = 14, S = s + P * 2, k = Math.max(2, D); c.width = c.height = S * k;
    const x = c.getContext('2d'); x.scale(k, k); x.translate(P, P);
    const shape = (lift = 0) => { x.beginPath(); x.moveTo(0, 0); x.lineTo(s, 0); x.quadraticCurveTo(s * 1.005, s * .55, s * .965, s * .9 + lift); x.quadraticCurveTo(s * .5, s * 1.045 + lift, s * .012, s * .985 + lift); x.quadraticCurveTo(-s * .008, s * .5, 0, 0); x.closePath(); };
    x.save(); x.filter = `blur(${s * .045}px)`; x.fillStyle = 'rgba(20,18,14,.34)'; x.beginPath(); x.moveTo(s * .04, s * .5); x.lineTo(s * .97, s * .5); x.lineTo(s * 1.0, s * 1.0); x.quadraticCurveTo(s * .5, s * 1.02, s * .02, s * 1.045); x.closePath(); x.fill(); x.restore();
    shape(); x.fillStyle = bg; x.fill(); x.save(); x.clip();
    const l = x.createLinearGradient(0, 0, s * .12, s); l.addColorStop(0, 'rgba(33,33,36,.07)'); l.addColorStop(.17, 'rgba(33,33,36,.015)'); l.addColorStop(.62, 'rgba(255,255,255,0)'); l.addColorStop(.86, 'rgba(255,255,255,.28)'); l.addColorStop(1, 'rgba(33,33,36,.1)');
    x.fillStyle = l; x.fillRect(-2, -2, s + 4, s * 1.1); x.restore();
    x.fillStyle = INK[bg]; x.textBaseline = 'middle'; x.textAlign = 'left';
    let f = s * .185, lines;
    for (; ; f *= .95) { x.font = `500 ${f}px Inter, "Segoe UI", Arial, sans-serif`; lines = []; let cur = ''; for (const w of text.split(' ')) { const t = cur ? cur + ' ' + w : w; if (x.measureText(t).width > s * .84 && cur) { lines.push(cur); cur = w; } else cur = t; } lines.push(cur); if (lines.length * f * 1.2 <= s * .74 && lines.every(q => x.measureText(q).width <= s * .86)) break; }
    lines.forEach((q, i) => x.fillText(q, s * .08, s * .16 + i * f * 1.2));
    return { c, S };
  }


// The man with the leaf blower. Sclera White outline; cap and jumper Paddy Green; tank Sclera White; blower dark grey, held at his side.
const MAN = `<svg class="turn" viewBox="0 0 132 100" fill="#0b0b0b" stroke="#f9f4e5" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
<path class="leg" d="M36 58 34 93h13q0-4-5-5l4-30z"/><path class="leg" d="M36 58 34 93h13q0-4-5-5l4-30z"/>
<path d="M31 61q-2-18 0-28 9-8 16 0 3 12 1 28z" fill="#00be5a"/>
<g class="gun"><path d="M42 52H82L104 49V69L82 63H42z" fill="#3d3d42"/><path d="M82 52v11" stroke-width="1.8"/>
<path d="M50 52V43.500H66V52" fill="none" stroke-width="6"/><path d="M50 53V43.500H66V53" fill="none" stroke="#3d3d42" stroke-width="2.200"/></g>
<path d="M19 50Q19 58 29 57.500H46" fill="none" stroke-width="15" stroke-linecap="butt"/><path d="M19 50Q19 58 29 57.500H46" fill="none" stroke="#3d3d42" stroke-width="10.600" stroke-linecap="butt"/><path d="M19 50Q19 58 29 57.500H46" fill="none" stroke-width="10.600" stroke-linecap="butt" stroke-dasharray="1.500 3.300"/>
<rect x="13" y="27" width="17" height="27" rx="5" fill="#f9f4e5"/><path d="M18 34h7M18 39h7M13 47h17" stroke="#0b0b0b" stroke-width="1.8"/>
<path d="M39 36Q41 46 55 43" fill="none" stroke-width="11"/><path d="M39 36Q41 46 53 43.400" fill="none" stroke="#00be5a" stroke-width="6.8"/><rect x="53.500" y="39.500" width="8" height="8" rx="3.200"/>
<circle cx="41" cy="18" r="8.5"/><path d="M32 16q0-10 9-10 8 0 9 8l9 2q0 2-3 2z" fill="#00be5a"/><circle cx="39.500" cy="20.500" r="3.200" fill="#f9f4e5"/></svg>`;

// The air. A cone of wind from the nozzle, strongest at the mouth; it spreads, weakens, and turns along the ground where it hits it.
// Its edges roll up into swirls that travel on and fade. Notes are never told where to go: they only feel this.
// Lengths in px, speeds in px a step (60 a second), heights measured up from the ground.
const rnd = (a, b) => a + Math.random() * (b - a);
const DOME = [138, 128], EDGE = 18; // the invisible dome around the man, from Jaikar's drawing: half its width, and its height, one and a half times his own. Nothing may rest inside; EDGE keeps the whole note out, not just its middle
const REACH = 98, fade = d => 1 / (1 + (d / REACH) ** 2); // inverse square: full at the nozzle, half at REACH, and from there twice as far is a quarter of the push
function makeWind(STRENGTH) {
  const w = { power: 0, x: 0, face: 1, aim: 12, t: 0, swirls: [], next: 0, n: [0, 0], d: [1, 0] };
  const jet = (x, y, ny, dy) => { // one cone; ny, dy: height of the mouth and its slope
    const px = (x - w.n[0]) * w.face, py = y - ny, along = px * w.d[0] + py * dy; if (along < 0) return 0;
    const off = (py * w.d[0] - px * dy) / (15 + along * .3); return Math.exp(-off * off) * fade(along);
  };
  w.step = (on, x, face, aim) => { // aim, in degrees: 12 down at the lowest, 0 level, -12 up at the highest. Always on the side he faces
    w.t++; w.power += ((on ? 1 : 0) - w.power) * (on ? .035 : .06); // the motor takes a moment
    if (on) { if (face !== w.face) w.power *= .5; w.x = x; w.face = face; w.aim += (aim - w.aim) * .1; }
    const down = (w.aim + Math.sin(w.t / 23) * 2.5 + Math.sin(w.t / 9.1) * 1.5) * Math.PI / 180;
    w.d = [Math.cos(down), -Math.sin(down)]; w.n = [w.x + w.face * (9 + 45 * w.d[0]), Math.max(7, 42 + 45 * w.d[1])];
    w.gust = w.power * STRENGTH * (1 + .14 * Math.sin(w.t / 17) + .1 * Math.sin(w.t / 6.3 + 2));
    if (w.power > .35 && w.t > w.next) {
      w.next = w.t + rnd(13, 30); const R = rnd(32, 74), far = rnd(50, 150), pace = w.power * STRENGTH * rnd(.26, .42), turn = w.power * STRENGTH * rnd(.42, .68);
      const dip = -Math.asin(w.d[1]) * 180 / Math.PI; // how far the wind points below level
      // off the top of the wind, or from under it when he aims level or higher
      const side = dip < 12 ? (Math.random() < .5 ? -1 : 1) : Math.sign(w.d[0]), cx = w.d[0], cy = w.d[1];
      w.swirls.push({ x: w.n[0] + w.face * (far * cx - side * cy * R * .6), y: Math.max(R * .85, w.n[1] + far * cy + side * cx * R * .6), R, s: turn * side * w.face, vx: w.face * pace * cx, vy: pace * Math.max(0, cy) + rnd(0, dip > 12 ? .45 : .3), keep: rnd(.983, .991), run: far, s0: 0 });
      const v = w.swirls[w.swirls.length - 1]; v.s0 = v.s; v.s *= fade(far);
    }
    for (let i = w.swirls.length; i--;) { const v = w.swirls[i]; v.x += v.vx; v.y = Math.max(v.R * .7, v.y + v.vy); v.run += Math.abs(v.vx); v.vx *= .985; v.vy *= .985; v.s0 *= v.keep; v.s = v.s0 * fade(v.run); v.R *= 1.0015; if (Math.abs(v.s) < .5) w.swirls.splice(i, 1); }
  };
  w.dome = (x, y, size = 1) => { // null outside. Inside: which side is out, and how deep the note is, 0 at the edge to 1 next to him
    const dx = x - w.x, far = Math.hypot(dx / (DOME[0] + EDGE), y / (DOME[1] + EDGE)); return far > size ? null : [Math.abs(dx) > 12 ? Math.sign(dx) : Math.random() < .5 ? -1 : 1, Math.max(0, 1 - far)];
  };
  w.burst = x => { const d = (x - w.x) * w.face; return d < 0 ? 0 : STRENGTH * 0.42 / (1 + (Math.max(0, d - 110) / 120) ** 2); }; // the blast digs into the pile and throws it up: highest right by the nozzle, less and less further out
  w.at = (x, y) => { // the wind at a point: [sideways, up]
    let vx = 0, vy = 0;
    if (w.gust > .05) { const a = jet(x, y, w.n[1], w.d[1]) * w.gust, b = jet(x, y, -w.n[1], -w.d[1]) * w.gust; vx += (a + b) * w.d[0] * w.face; vy += (a - b) * w.d[1]; } // b: the same wind, turned back up by the ground
    for (const v of w.swirls) { const dx = x - v.x, dy = y - v.y, q = (dx * dx + dy * dy) / (v.R * v.R); if (q > 7) continue; const k = v.s / v.R * Math.exp(.5 - q / 2); vx -= dy * k; vy += dx * k; }
    const busy = Math.min(3, Math.hypot(vx, vy) * .22); // fine turbulence, only where the air is moving
    if (busy > .02) { const t = w.t / 40; vx += busy * Math.cos(y / 31 + t) * Math.sin(x / 47 - t * .7); vy -= busy * Math.sin(y / 31 + t) * Math.cos(x / 47 - t * .7) * .7; }
    if (vy < 0) vy *= Math.max(0, Math.min(1, (y - 14) / 45)); // nothing blows through the ground
    return [vx, vy];
  };
  return w;
}
// A sheet of paper in that wind: catches it face on, slips through it edge on, so it swoops, flutters and tumbles. k.light: how easily it is carried
function paper(k, air, v, angle, spin) {
  const rx = air[0] - v[0], ry = air[1] - v[1], nx = -Math.sin(angle), ny = Math.cos(angle), face = rx * nx + ry * ny, edge = rx * ny - ry * nx, hit = Math.hypot(rx, ry);
  const g = .125, cf = .075 * k.light, ce = .03 * k.light, turn = Math.atan2(ry, rx) - angle;
  return { vx: v[0] + cf * face * nx + ce * edge * ny, vy: v[1] + cf * face * ny - ce * edge * nx - g, spin: Math.max(-.16, Math.min(.16, spin * .975 + .0011 * hit * Math.sin(2 * turn + k.skew))) };
}

// Post-its fall from the top of the page, behind the words and pictures, and collect above the footer. In the last 360px above it, the pointer becomes a man with a leaf blower.
function rain() {
  const { Engine, Bodies, Body, Composite, Sleeping } = Matter, main = document.querySelector('main'), pile = document.querySelector('.pile');
  const sky = document.createElement('canvas'); sky.className = 'sky'; sky.setAttribute('aria-hidden', 'true'); main.prepend(sky);
  const heap = pile.querySelector('canvas'), gs = sky.getContext('2d'), gh = heap.getContext('2d');
  const engine = Engine.create({ gravity: { y: .45 }, positionIterations: 8, enableSleeping: true });
  let W = 0, H = 0, top = 0, vw = 0, vh = 0, walls = [], notes = [], words = [], n = 0, last = 0, due = 0, acc = 0, time = 0;
  const air = { x: 0, face: 1, aim: 12, on: false }, BAND = 360, WALL = 2, FLOOR = 4;               // the man: where he stands, which way he faces
  const size = () => Math.max(28, Math.min(45, W * .03));                             // 60% of the first version
  const most = () => Math.min(140, Math.round(W * Math.min(170, (H - top) * .26) / size() ** 2));
  const every = () => Math.max(1000, 1500000 / W);                                     // a new note at the top, in ms
  const landed = b => !b.note.air && b.position.y > H - 260 && (b.isSleeping || b.speed < .6);

  function fit() {
    const h = H, r = main.getBoundingClientRect(), p = pile.getBoundingClientRect(); W = r.width; H = r.height; top = p.top - r.top; vw = document.documentElement.clientWidth; vh = innerHeight;
    sky.width = vw * D; sky.height = vh * D; heap.width = W * D; heap.height = (H - top) * D;
    Composite.remove(engine.world, walls);
    walls = [Bodies.rectangle(W / 2, H + 60, W * 3, 120, { isStatic: true, friction: 1, collisionFilter: { category: FLOOR } }), Bodies.rectangle(-60, H / 2, 120, H * 2, { isStatic: true, collisionFilter: { category: WALL } }), Bodies.rectangle(W + 60, H / 2, 120, H * 2, { isStatic: true, collisionFilter: { category: WALL } })]; Composite.add(engine.world, walls);
    words = [...main.querySelectorAll('.txt')].map(t => { const g = document.createRange(); g.selectNodeContents(t); const q = g.getBoundingClientRect(); return [q.left - r.left - 26, q.right - r.left + 26, q.top - r.top - 24, q.bottom - r.top + 24]; });
    if (h) for (const b of notes) { Sleeping.set(b, false); if (b.position.y > h - 300) Body.translate(b, { x: 0, y: H - h }); if (b.position.x > W - 20 && !b.note.air) Body.setPosition(b, { x: Math.random() * (W - 60) + 30, y: b.position.y - 60 }); }
  }
  function drop(y = -50) {
    const s = size() * (.93 + Math.random() * .14), t = NOTES[pool[n % pool.length]], c = COLORS[n++ % 4];
    const b = Bodies.rectangle(s + Math.random() * (W - 2 * s), y, s * .98, s * .98, { angle: Math.random() * 1.4 - .7, friction: .6, frictionStatic: .8, frictionAir: .034 + Math.random() * .016, restitution: 0, density: .0008, chamfer: { radius: 1.5 }, sleepThreshold: 45 });
    b.note = { img: paint(s, c, t), f: 1, p: Math.random() * 6.3, up: .3 + Math.random() * .7, drag: b.frictionAir, air: 0, calm: 0, gust: 0, out: 0, puff: 0, away: 0, side: 1, light: rnd(.7, 1.35), skew: rnd(-.5, .5) }; notes.push(b); Composite.add(engine.world, b);
  }
  const wind = makeWind(24.15); // the one number for his strength
  const up = b => H - b.position.y;
  // Resting notes let go when the wind on them beats their grip; the deeper a note is buried, the tighter it is held, so the heap peels off in layers
  function lift() {
    if (wind.power < .05 && !wind.swirls.length) return;
    for (const b of notes) {
      const k = b.note; if (k.air || up(b) > 480) continue;
      const close = wind.power > .1 && wind.dome(b.position.x, up(b)), a = wind.at(b.position.x, up(b)), f = Math.hypot(a[0], a[1]); if (!close && f < 2.2) continue;
      let over = 0; for (const o of notes) if (o !== b && !o.note.air && Math.abs(o.position.x - b.position.x) < 30 && o.position.y < b.position.y - 14 && o.position.y > b.position.y - 90) over++;
      if (!close && (f * k.light < 2.6 + over * 2.3 || Math.random() > .22)) continue;
      k.air = 1; k.calm = 0; k.out = 0; k.puff = wind.burst(b.position.x) * rnd(.55, 1.25); k.away = wind.face * rnd(0.8, 1.4); if (k.puff > 1) Body.setVelocity(b, { x: k.away * k.puff * 0.45, y: -k.puff * 0.45 }); b.collisionFilter.mask = FLOOR; b.frictionAir = 0; b.friction = .08; b.frictionStatic = .1; Sleeping.set(b, false);
      for (const o of notes) if (o.isSleeping && Math.abs(o.position.x - b.position.x) < 110) Sleeping.set(o, false); // whatever lay on it falls
    }
  }
  function carry(b) {
    const k = b.note, a = wind.at(b.position.x, up(b)), hit = wind.power > .1 && wind.dome(b.position.x, up(b)); let vx = b.velocity.x, vy = -b.velocity.y;
    if (hit && !k.out && k.puff < 3) { // touched the dome: one soft push, out to its edge and a little past, that holds until the note is clear
      k.out = 1; k.side = hit[0]; k.gust = rnd(4.5, 7); vx = vx * .3 + k.side * 2.5; vy = Math.max(vy * .4, -1);
    }
    if (k.out) { a[0] += k.side * k.gust; if (hit) a[1] += 2.6 + 4 * hit[1]; else if (!wind.dome(b.position.x, up(b), 1.5) && (k.gust *= 0.93) < .6) k.out = 0; }
    if (k.puff > .6) { a[0] += k.away * k.puff; a[1] += k.puff; k.puff *= .96; }
    const p = paper(k, a, [vx, vy], -b.angle, -b.angularVelocity);
    Sleeping.set(b, false); b.force.y -= b.mass * .00045; Body.setVelocity(b, { x: p.vx, y: -p.vy }); Body.setAngularVelocity(b, -p.spin);
    k.calm = Math.hypot(a[0], a[1]) < 1.3 ? k.calm + 1 : 0;
    if (k.calm > 14 && up(b) < 190) { k.air = 0; b.collisionFilter.mask = -1; b.frictionAir = k.drag; b.friction = .6; b.frictionStatic = .8; } // the wind has let go: part of the heap again
  }
  function step() {
    time += 16.6;
    wind.step(air.on, air.x, air.face, air.aim); lift();
    for (let i = notes.length; i--;) {
      const b = notes[i]; if (b.position.x < -50 || b.position.x > W + 50) { Composite.remove(engine.world, b); notes.splice(i, 1); } else if (b.note.air) carry(b);
    }
    for (const b of notes) if (!b.isSleeping && !b.note.air && b.position.y < H - 260) { b.force.x += Math.sin(time / 900 + b.note.p) * b.mass * .00007; b.torque += Math.sin(time / 700 + b.note.p * 2) * b.inertia * .0000022; } // drift like paper
    Engine.update(engine, 16.6);
  }
  // Out of sight, the oldest notes make room, so the fall never has to stop
  function trim() {
    const down = notes.filter(landed); if (down.length <= most()) return true;
    if (main.getBoundingClientRect().top + top < vh) return false;
    for (const b of down.slice(0, down.length - most() + 1)) { Composite.remove(engine.world, b); notes.splice(notes.indexOf(b), 1); for (const o of notes) if (o.isSleeping && Math.abs(o.position.x - b.position.x) < 120) Sleeping.set(o, false); }
    return true;
  }
  function draw() {
    const m = main.getBoundingClientRect(), x0 = m.left, y0 = m.top, seam = y0 + top, lower = seam < vh && m.bottom > 0;
    gs.setTransform(D, 0, 0, D, 0, 0); gs.clearRect(0, 0, vw, vh); gs.save(); gs.beginPath(); gs.rect(0, 0, vw, Math.max(0, Math.min(vh, Math.ceil(seam) + 1))); gs.clip();
    if (lower) { gh.setTransform(D, 0, 0, D, 0, 0); gh.clearRect(0, 0, W, H - top); }
    for (const b of [...notes.filter(b => !b.note.air), ...notes.filter(b => b.note.air)]) { // flying notes in front of the heap
      const { img } = b.note, { x, y } = b.position; b.note.f += ((words.some(w => x > w[0] && x < w[1] && y > w[2] && y < w[3]) ? .14 : 1) - b.note.f) * .14;
      const put = (g, dx, dy) => { g.save(); g.globalAlpha = b.note.f; g.translate(x + dx, y + dy); g.rotate(b.angle); g.drawImage(img.c, -img.S / 2, -img.S / 2, img.S, img.S); g.restore(); };
      if (y < top + 60 && y + y0 > -60 && y + y0 < vh + 60) put(gs, x0, y0);
      if (lower && y > top - 60) put(gh, 0, -top);
    }
    gs.restore();
  }
  function tick(now) {
    acc += Math.min(50, now - last); last = now; while (acc >= 16.6) { step(); acc -= 16.6; }
    if (now > due) { due = now + every(); if (trim()) drop(); }
    gun.style.transform = `rotate(${wind.aim}deg)`; // the blower has weight: it follows the mouse, a little behind.
    draw(); requestAnimationFrame(tick);
  }
  fit();
  // A heap is already there, and notes are already on their way below the first screen
  for (let i = 0, m = most() * (calm ? 1 : .5); i < m; i++) { drop(H - 330); for (let k = 0; k < 16; k++) step(); } for (let k = 0; k < 160; k++) step();
  if (!calm) for (let y = vh * .9; y < H - 400; y += every() * .2) drop(y);
  draw();
  const refit = () => { fit(); draw(); }; new ResizeObserver(() => { if (main.clientWidth !== Math.round(W) || Math.abs(main.offsetHeight - H) > 1) refit(); }).observe(main); addEventListener('resize', refit);
  if (calm) { addEventListener('scroll', draw, { passive: true }); return; }
  // He walks along the top of the footer, turns the way the pointer moves, and blows for as long as he is there
  const man = document.createElement('div'); man.className = 'man'; man.setAttribute('aria-hidden', 'true'); man.innerHTML = MAN; pile.append(man);
  const turn = man.querySelector('.turn'), gun = man.querySelector('.gun'), legs = man.querySelectorAll('.leg'); let px = null, far = 0, walked = 0, rest = 0;
  const off = () => { air.on = false; px = null; man.classList.remove('on'); pile.style.cursor = ''; };
  const AIM = [[0, 12], [42, 2], [68, -2], [130, -12]]; // mouse height above the footer, and where the blower points: 12 degrees down at the bottom, level at his waist, 12 up at the top of the dome
  const move = e => {
    const m = main.getBoundingClientRect(), y = m.bottom - e.clientY; if (y < 0 || y > BAND || e.target.closest('.txt')) return off(); // the links keep a normal pointer
    air.x = e.clientX - m.left; air.on = true; man.classList.add('on'); pile.style.cursor = 'none'; man.style.transform = `translateX(${air.x}px)`;
    const at = AIM.findIndex(p => y <= p[0]), [y0, a0] = AIM[Math.max(0, at - 1)] , [y1, a1] = AIM[at < 0 ? AIM.length - 1 : Math.max(1, at)]; air.aim = at < 0 ? -12 : a0 + (a1 - a0) * Math.max(0, Math.min(1, (y - y0) / (y1 - y0)));
    if (px === null) { px = far = e.clientX; return; }
    const d = e.clientX - px; px = e.clientX; if (!d) return;
    far = air.face > 0 ? Math.max(far, px) : Math.min(far, px); // he turns only when the mouse really heads the other way
    if ((far - px) * air.face > 18) { air.face = -air.face; far = px; turn.style.transform = `scaleX(${air.face})`; }
    walked += Math.min(18, Math.abs(d)); const a = Math.sin(walked / 13) * 20; legs[0].style.transform = `rotate(${a}deg)`; legs[1].style.transform = `rotate(${-a}deg)`;
    clearTimeout(rest); rest = setTimeout(() => { legs[0].style.transform = 'rotate(9deg)'; legs[1].style.transform = 'rotate(-9deg)'; }, 160);
  };
  pile.addEventListener('pointermove', move); pile.addEventListener('pointerleave', off); pile.addEventListener('pointercancel', off); addEventListener('scroll', off, { passive: true });
  last = performance.now(); requestAnimationFrame(tick);
}
document.fonts.load('500 10px Inter').then(rain, rain);

// Muybridge, The Horse in Motion (1878): 11 frames at 12 fps
function horse(el, show) {
  let i = 0, t = 0, on = false; show(0);
  if (calm) return;
  const tick = now => { if (!on) return; if (now - t > 1000 / 12) { t = now; i = (i + 1) % 11; show(i); } requestAnimationFrame(tick); };
  seen(el, v => { if (v && !on) { on = true; requestAnimationFrame(tick); } else if (!v) on = false; });
}


{
const G = '#00be5a', K = '#0b0b0b';
// The Arisi logo set in halftone
const wd = document.querySelector('.word'), lm = new Image();
function word() {
  const W = Math.round(wd.clientWidth), H = Math.round(wd.clientHeight), d = 2, g = wd.getContext('2d'), m = document.createElement('canvas'); if (!W || !H) return;
  wd.width = W * d; wd.height = H * d; g.scale(d, d); m.width = W; m.height = H;
  const x = m.getContext('2d', { willReadFrequently: true }); x.drawImage(lm, 0, 0, W, H);
  const D = x.getImageData(0, 0, W, H).data, c = Math.max(2.6, H / 52), h = c / 2; g.fillStyle = '#f9f4e5'; g.beginPath();
  for (let j = 0, y = h / 2; y < H; j++, y += h) for (let i = j % 2 ? h : 0; i < W; i += c) if (D[(Math.floor(y) * W + Math.floor(i)) * 4 + 3] > 120) { const r = c * (.3 + .3 * (y / H)); g.moveTo(i + r, y); g.arc(i, y, r, 0, 7); }
  g.fill();
}
lm.onload = () => new ResizeObserver(word).observe(wd);
lm.src = 'home/logo_mask.png';

// Horse as green halftone on black
const hc = document.querySelector('.horse canvas'), hg = hc.getContext('2d'), nums = document.querySelector('.horse div'), im = new Image();
nums.innerHTML = Array.from({ length: 11 }, (_, i) => `<span>${i + 1}</span>`).join('');
im.onload = () => {
  const c = document.createElement('canvas'); c.width = 284 * 11; c.height = 183; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
  hc.width = 284 * 3; hc.height = 183 * 3; hg.scale(3, 3);
  horse(hc, i => {
    const D = x.getImageData(i * 284, 0, 284, 183).data; hg.fillStyle = K; hg.fillRect(0, 0, 284, 183);
    for (const pass of [0, 1]) { hg.fillStyle = pass ? G : '#3a3a3c'; hg.beginPath(); for (let j = 0, y = 1; y < 183; j++, y += 1.7) for (let a = j % 2 ? 1.7 : 0; a < 284; a += 3.4) { const v = D[(Math.floor(y) * 284 + Math.floor(a)) * 4] > 110; if (v == pass) { const r = pass ? 1.35 : .55; hg.moveTo(a + r, y); hg.arc(a, y, r, 0, 7); } } hg.fill(); }
    [...nums.children].forEach((s, k) => s.innerHTML = k === i ? `<b>${k + 1}</b>` : k + 1);
  });
};
im.src = 'home/horse.png';
}
