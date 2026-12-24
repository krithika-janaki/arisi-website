/* Shared by both versions: video cards, waitlist form, falling sticky notes, Muybridge horse */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const seen = (el, cb) => new IntersectionObserver(es => cb(es[es.length - 1].isIntersecting), { rootMargin: '80px' }).observe(el);

// Play buttons
for (const box of document.querySelectorAll('.vid')) {
  const v = box.querySelector('video'), b = box.querySelector('button');
  b.addEventListener('click', () => {
    document.querySelectorAll('video').forEach(o => o !== v && o.pause());
    v.controls = true; b.hidden = true; v.play().catch(() => { b.hidden = false; });
  });
  v.addEventListener('ended', () => { v.controls = false; b.hidden = false; v.load(); });
}

// Waitlist: the same sheet the current homepage writes to. Only sends from the live site.
const WAITLIST = 'https://script.google.com/macros/s/AKfycbyed4uwgDV2vz9HGeaAOgQsp095vDoSzHNFk7eZGbmO9aSW1MGyqagiFe5c2p2hNm4cDg/exec?email=';
document.querySelector('form').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.currentTarget, email = f.querySelector('input').value.trim();
  if (!email) return;
  if (/(^|\.)getarisi\.com$/.test(location.hostname)) fetch(WAITLIST + encodeURIComponent(email), { mode: 'no-cors' });
  f.hidden = true; document.querySelector('.joined').hidden = false;
});

// What the notes say. Each one is used once; a note swept off the page gives its words back.
const NOTES = `Blink holds 2 frames too long, SH_012|Arjun: SH_020 is v3, not v4|Rain layer missing in SC_04|Who has the SC_02 layout?|Kabir wants the boat bigger|Send Leela the new boards|SH_031 cut. Tell Divya|Lamp should flicker, SH_007|Drive link expired again|Retake: hand pops, SH_018|Farhan out till Monday|BG for SC_05 is in Downloads|Two files called final_v2|Ask Nikhil about grain|SH_044 is 96 frames, not 72|Boots are red, not brown|Client call, 4 pm|Rename SC_03 files|Which tab is the real one?|Puddle reflection, SH_009|SH_015 waiting on layout|Don't use the old palette|Invoice for November|Eyeline is off, SH_026|SC_06 moved to Seq 02|Animatic v5 is out|Meera has the hard drive|SH_002 approved on WhatsApp|Approved by whom?|Hood shape changed, SH_011|Add 8 frames to SH_033|Dropdown is broken again|Clean Up starts Thursday|Scratch audio, SC_01|SH_027 has no owner|Paper boat has 3 folds|Export at 24, not 25 fps|Divya: tree is too green|Row 48 got deleted|Smear on 2s, SH_019|SC_04 boards re-uploaded|Storage is 98% full|SH_038 is blocked|Shadow side is wrong, SH_005|Festival deadline, 26 Feb|Send MP4, not MOV|Check SH_022 against SH_023|Leela on SC_07 next|Window light, SH_014|Teaser needs 6 shots|Someone sorted column C|SH_036: lose the umbrella|Kabir's notes, voice msg 3|New hire needs access|Line weight, SH_029|Is SH_010 a retake or new?|Backup before Friday|SC_02 is one shot short|Colour key for night|Frame 34 has a gap|SH_041 feels slow|Reply to Arjun!|Overlap on the plaits, SH_016|BG_12 is the wrong size|Merge the two trackers|Nikhil has v6, sheet says v4|Lip sync, SH_028|Water loop, 12 drawings|SH_006 done? Really done?|Pay the sound studio|Ref photos, monsoon lane|SC_08 has no BG list|Weekly review, 11 am|Camera shake, 4 frames|Fix the fps column|SH_035 starts too early|Titles need a font licence|Shot list v9 is live|Not that v9|Ink bleeds on SH_021|Farhan needs SH_013 by noon|Tail end of SC_05|Leela: field guide is off|Ask for one more week|Scan pages 14 to 20|SH_030 to Kabir tonight|Formula says #REF!|Boat drifts left, SH_024|Steps are 4, not 5|Snack run|SC_01 locked. Don't touch|Someone touched SC_01|Hold the last pose, SH_040|Chat export for notes|SH_037: door opens inward|Divya asked twice|Raincoat highlight, SH_008|Sunday render, who's in?|Update 11 status cells|SH_017 looks great, ship it|Add SH_021a and SH_021b|Layout pass 2, SC_06|File is view only|Request access, again|SH_042 swap with SH_043|Tara's face, use sheet 3|Exposure sheet, page 2|Kabir on a flight till 6|SH_025 needs in-betweens|Which Drive folder?|Night BG for SC_03|SH_032 has two artists|Nobody has SH_034|Ripples on 3s, SH_039|Call the printer|Poster needs layers|Smile is too wide, SH_004|Copy tab for Scene 09|Dates are in US format|SH_001 opens on black|Missing: 3 PSDs|Old link in pinned msg|Tell Farhan it moved|Sound says 1:58, we say 2:04|SH_045 is new since lunch|Ask Meera, she'll know|Count the shots again|SC_07 boards by Tuesday|Wrong boat in SH_023|Comp notes in the email|Which email?|SH_003 needs a cleaner arc|Print the schedule|Schedule changed|Tablet pen is missing|SH_046: cut on the splash|Render died at 71%|Kabir likes take 2|Take 2 of what?|End credits spelling|Move review to Friday`.split('|');

// Post-its: fall slowly, pile up and stay. The pointer sweeps them; only ones pushed off the sides leave.
function stickyNotes(section, canvas, colors) {
  const { Engine, Bodies, Body, Composite } = Matter, g = canvas.getContext('2d'), ink = '#212124';
  const engine = Engine.create({ gravity: { y: .42 }, positionIterations: 8 });
  const pool = NOTES.map((t, i) => [Math.sin(i * 91.7) * 1e4 % 1, t]).sort((a, b) => a[0] - b[0]).map(a => a[1]);
  let W, H, D, floor, notes = [], on = false, last = 0, due = 0, acc = 0, n = 0;
  const broom = Bodies.circle(-900, -900, 50, { isStatic: true, friction: .1 });
  const ptr = { tx: 0, ty: 0, live: false };
  Composite.add(engine.world, broom);
  const size = () => Math.max(50, Math.min(64, W * .044));
  function fit() {
    const r = section.getBoundingClientRect(); D = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height; canvas.width = W * D; canvas.height = H * D; g.setTransform(D, 0, 0, D, 0, 0);
    if (floor) Composite.remove(engine.world, floor);
    floor = Bodies.rectangle(W / 2, H + 58, W * 4, 120, { isStatic: true, friction: 1 });
    Composite.add(engine.world, floor);
  }
  // Room under the words: once the pile reaches it, no more fall until some are swept away
  const room = () => { const s = size(), t = section.querySelector('.txt').getBoundingClientRect().bottom - section.getBoundingClientRect().top; const stacked = W < 800 ? H - (section.querySelector('.vid').getBoundingClientRect().bottom - section.getBoundingClientRect().top) : H - t; return Math.min(NOTES.length, Math.round(W * (stacked - 30) / (s * s * 1.5))); };

  // One post-it: sticky edge flat at the top, bottom curling up off the page
  function paint(s, bg, text) {
    const c = document.createElement('canvas'), P = 14, S = s + P * 2, k = Math.max(2, D); c.width = c.height = S * k;
    const x = c.getContext('2d'); x.scale(k, k); x.translate(P, P);
    const shape = (lift = 0) => { x.beginPath(); x.moveTo(0, 0); x.lineTo(s, 0); x.quadraticCurveTo(s * 1.005, s * .55, s * .965, s * .9 + lift); x.quadraticCurveTo(s * .5, s * 1.045 + lift, s * .012, s * .985 + lift); x.quadraticCurveTo(-s * .008, s * .5, 0, 0); x.closePath(); };
    x.save(); x.filter = `blur(${s * .045}px)`; x.fillStyle = 'rgba(20,18,14,.34)'; x.beginPath(); x.moveTo(s * .04, s * .5); x.lineTo(s * .97, s * .5); x.lineTo(s * 1.0, s * 1.0); x.quadraticCurveTo(s * .5, s * 1.02, s * .02, s * 1.045); x.closePath(); x.fill(); x.restore();
    shape(); x.fillStyle = bg; x.fill(); x.save(); x.clip();
    const l = x.createLinearGradient(0, 0, s * .12, s); l.addColorStop(0, 'rgba(33,33,36,.07)'); l.addColorStop(.17, 'rgba(33,33,36,.015)'); l.addColorStop(.62, 'rgba(255,255,255,0)'); l.addColorStop(.86, 'rgba(255,255,255,.5)'); l.addColorStop(1, 'rgba(33,33,36,.1)');
    x.fillStyle = l; x.fillRect(-2, -2, s + 4, s * 1.1); x.restore();
    x.fillStyle = ink; x.textBaseline = 'middle'; x.textAlign = 'left';
    let f = s * .152, lines;
    for (; ; f *= .95) { x.font = `500 ${f}px Inter, "Segoe UI", Arial, sans-serif`; lines = []; let cur = ''; for (const w of text.split(' ')) { const t = cur ? cur + ' ' + w : w; if (x.measureText(t).width > s * .84 && cur) { lines.push(cur); cur = w; } else cur = t; } lines.push(cur); if (lines.length * f * 1.2 <= s * .74 && lines.every(q => x.measureText(q).width <= s * .86)) break; }
    lines.forEach((q, i) => x.fillText(q, s * .08, s * .16 + i * f * 1.2));
    return { c, S };
  }
  function drop(y = -50) {
    const text = pool.shift(); if (!text) return;
    const s = size() * (.94 + Math.random() * .12);
    const b = Bodies.rectangle(s + Math.random() * (W - 2 * s), y, s * .98, s * .98, { angle: Math.random() * 1.1 - .55, friction: .6, frictionStatic: .8, frictionAir: .03 + Math.random() * .02, restitution: 0, density: .0008, chamfer: { radius: 2 } });
    Body.setAngularVelocity(b, Math.random() * .05 - .025);
    b.note = { text, img: paint(s, colors[n++ % colors.length], text), f: 1 };
    notes.push(b); Composite.add(engine.world, b);
  }
  function step(ms) {
    if (ptr.live) {
      const lim = v => Math.max(-26, Math.min(26, v)), vx = lim((ptr.tx - broom.position.x) * .5), vy = lim((ptr.ty - broom.position.y) * .5);
      Body.setVelocity(broom, { x: vx, y: vy }); Body.setPosition(broom, { x: broom.position.x + vx, y: broom.position.y + vy });
    }
    Engine.update(engine, ms);
    notes = notes.filter(b => {
      const { x, y } = b.position, gone = x < -70 || x > W + 70 || y > H + 200;
      if (gone) { Composite.remove(engine.world, b); pool.push(b.note.text); }
      return !gone;
    });
  }
  function draw() {
    g.clearRect(0, 0, W, H);
    const S = section.getBoundingClientRect(), T = section.querySelector('.txt').getBoundingClientRect(), x0 = T.left - S.left - 36, x1 = T.right - S.left + 10, y0 = T.top - S.top - 36, y1 = T.bottom - S.top + 30;
    for (const b of notes) {
      const { img, text } = b.note, p = b.position;
      b.note.f += ((p.x > x0 && p.x < x1 && p.y > y0 && p.y < y1 ? .15 : 1) - b.note.f) * .14;      // fade while passing behind the words
      g.save(); g.globalAlpha = b.note.f; g.translate(p.x, p.y); g.rotate(b.angle); g.drawImage(img.c, -img.S / 2, -img.S / 2, img.S, img.S); g.restore();
    }
  }
  function tick(now) {
    if (!on) return;
    acc += Math.min(60, now - last); last = now;
    while (acc >= 16.6) { step(16.6); acc -= 16.6; }
    if (now > due) { if (notes.length < room()) drop(); due = now + 1100; }
    draw(); requestAnimationFrame(tick);
  }
  const start = () => {
    fit();
    const first = calm ? room() * .6 : 7;
    for (let i = 0; i < first; i++) { drop(H * .5); for (let k = 0; k < 40; k++) step(16.6); }
    for (let k = 0; k < 260; k++) step(16.6);
    for (const b of notes) b.note.f = 1;
    draw();
    new ResizeObserver(() => { const h = H; fit(); if (h !== H) for (const b of notes) Body.translate(b, { x: 0, y: H - h }); draw(); }).observe(section);
    section.addEventListener('pointermove', e => { const r = section.getBoundingClientRect(); ptr.tx = e.clientX - r.left; ptr.ty = e.clientY - r.top; if (!ptr.live) { ptr.live = true; Body.setPosition(broom, { x: ptr.tx, y: ptr.ty }); } });
    section.addEventListener('pointerleave', () => { ptr.live = false; Body.setVelocity(broom, { x: 0, y: 0 }); Body.setPosition(broom, { x: -900, y: -900 }); });
    if (!calm) seen(section, v => { if (v && !on) { on = true; last = performance.now(); requestAnimationFrame(tick); } else if (!v) on = false; });
  };
  document.fonts.load('500 10px Inter').then(start, start);
}

// Muybridge, The Horse in Motion (1878): 11 frames at 12 fps
function horse(el, show) {
  let i = 0, t = 0, on = false; show(0);
  if (calm) return;
  const tick = now => { if (!on) return; if (now - t > 1000 / 12) { t = now; i = (i + 1) % 11; show(i); } requestAnimationFrame(tick); };
  seen(el, v => { if (v && !on) { on = true; requestAnimationFrame(tick); } else if (!v) on = false; });
}
