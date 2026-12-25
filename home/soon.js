/* Coming-soon illustrations: each scene is drawn plain on a small canvas, then printed as halftone dots,
   the same way the homepage footer prints the running horse. 12 drawings a second. */
{
const W = 640, H = 360, GREEN = '#00be5a', CREAM = '#f9f4e5', INK = '#212124', FAINT = '#3a3a3c';
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const out = document.querySelector('.art'), g = out.getContext('2d');
const plain = document.createElement('canvas'); plain.width = W; plain.height = H;
const s = plain.getContext('2d', { willReadFrequently: true });
const TAU = Math.PI * 2;

const shape = (paint, points) => { s.fillStyle = paint; s.beginPath(); points.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath(); s.fill(); };
const disc = (paint, x, y, rx, ry = rx, a = 0) => { s.fillStyle = paint; s.beginPath(); s.ellipse(x, y, rx, ry, a, 0, TAU); s.fill(); };
const box = (paint, x, y, w, h, r = 0) => { s.fillStyle = paint; s.beginPath(); s.roundRect(x, y, w, h, r); s.fill(); };

const ANT = new Path2D('M53.95,46.8c-.04-.08-.09-.13-.16-.14-.05-.01-.1,0-.15.03-3.91,2.18-7.35,2.99-10.23,2.42-1.87-.38-3.48-1.43-4.93-3.19l-.27-.33.42.06c2.81.41,5.29.23,7.81-.57,3.37-1.16,5.71-3.58,6.95-7.19.05-.19.06-.32.01-.39-.04-.07-.15-.13-.32-.17-3.16-.92-6.43-.92-9,0-2.71,1.02-5.05,2.96-7.15,5.91l-.15.21-.13-.23c-.42-.76-.84-1.58-1.35-2.67l-.07-.14.14-.07c8.57-4.6,14.5-14.02,16.26-25.86.12-.75-.05-1.13-.61-1.32-8.5-3.04-18.45-3.16-26.63-.34l-.21.07v-.22c-.06-2.52.47-5.03,1.62-7.69.04-.11.07-.24-.22-.39l-1.25-.53c-.17-.08-.2-.05-.28.06-1.4,3.31-1.97,6.38-1.72,9.37v.12s-.1.05-.1.05c-1.32.56-2.51,1.16-3.62,1.82-.17.1-.34.22-.51.33l-.41.27-.08-.16c-1.27-2.52-1.76-5.28-1.51-8.43.02-.11,0-.19-.03-.24-.04-.04-.09-.07-.17-.07l-1.32-.06c-.31,0-.31.1-.31.14-.3,3.76.29,6.96,1.81,9.8l.06.12-.11.08c-6.99,5.48-11.53,14.63-12.78,25.78-.06.71.19,1.1.76,1.2,10.49,2.15,20.04,1.21,29.21-2.87l.15-.07.07.15c.43.95.85,1.79,1.28,2.57l.11.2-.22.04c-3.37.68-6.31,1.57-8.06,2.45-1.37.71-3.48,3.03-4.87,4.57-.33.36-.61.67-.83.9-.71.78-2.75.42-3.94-.02-.04-.01-.08-.01-.12-.01-.12,0-.23.05-.29.13l-.25.31c-.07.11,0,.27.11.38l3.7,2.98c.07.07.15.08.19.07.07,0,.14-.04.17-.09,3.51-4.39,5.52-6.46,7.17-7.41,1.5-.85,4.21-1.63,8.31-2.38l.1-.02.06.09c2,2.86,4.25,4.47,6.89,4.92,2.52.43,5.51.03,8.89-1.19,1.05-.39,2.74.57,3.98,1.46.32.26.46.13.51.08l.24-.24q.12-.12.03-.29l-2.69-4.13ZM19.17,17.65c.23-.15.46-.3.69-.44.79-.46,1.65-.9,2.69-1.38l.18-.08.05.19c.25,1.05.61,2.12,1.07,3.15l.07.16-.16.06c-.06.02-.13.04-.19.06-.09.03-.18.05-.26.09-.66.31-1.26.75-1.77,1.32l-.11.13-.12-.12c-.93-.92-1.73-1.86-2.38-2.78l-.1-.14.35-.23ZM33.17,39.1c-6.03,2.82-11.92,4.19-18.32,4.19-2.98,0-6.08-.3-9.35-.88l-.15-.03.02-.16c1.4-10.04,5.59-18.26,11.81-23.16l.13-.1.1.13c.83,1.12,1.86,2.19,3.05,3.21l.09.08-.04.11c-.65,1.59-.6,3.38.12,4.92,1.34,2.73,4.74,3.88,7.74,2.61,1.45-.62,2.58-1.82,3.11-3.29.53-1.48.42-3.1-.32-4.56-.99-2.06-3.16-3.33-5.53-3.23h-.12s-.04-.11-.04-.11c-.47-1.26-.8-2.45-1-3.64l-.02-.13.13-.05c7.57-2.83,16.82-2.93,24.74-.25l.13.04-.02.14c-1.87,11.41-7.79,20.22-16.24,24.17Z M44.61,17.51l-1.66-.24c-.07-.02-.12,0-.16.02-.05.04-.07.1-.07.18-.71,7.75-4.15,13.7-9.95,17.23l-.15.09-1.08-2.23.12-.08c4.76-3.21,7.05-8.71,6.61-15.9,0-.2-.1-.33-.26-.33l-1.73.06c-.16,0-.26.11-.26.26.55,7.14-1.75,12.42-6.49,14.86-5.06,2.61-12.01,1.38-16.83-.65-.09-.04-.16-.04-.21-.02-.06.03-.12.1-.17.23l-.6,1.44c-.09.22-.06.25.1.33,6.58,2.58,12.99,2.94,17.56.99l.14-.06,1.13,2.15-.16.07c-5.55,2.51-12.59,3.04-19.32,1.47-.06-.01-.1-.02-.14-.02-.04,0-.08,0-.1.02-.02,0-.06.03-.09.17l-.36,1.44c-.05.26.02.31.17.34,7.88,1.9,15.96,1.05,22.2-2.32,6.73-3.57,11.1-10.56,12-19.18,0-.22-.07-.27-.23-.31Z');
const ant = (paint, x, y, size) => { s.save(); s.translate(x - size / 2, y - size / 2); s.scale(size / 60, size / 60); s.fillStyle = paint; s.fill(ANT); s.restore(); };

const horses = new Image();
const horse = i => { // one drawing of the horse, ink on nothing
  const c = document.createElement('canvas'); c.width = 284; c.height = 183;
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(horses, -284 * i, 0);
  const d = x.getImageData(0, 0, 284, 183), p = d.data;
  for (let k = 0; k < p.length; k += 4) { p[k + 3] = p[k] > 110 ? 255 : 0; p[k] = p[k + 1] = p[k + 2] = 0; }
  x.putImageData(d, 0, 0); return c;
};
let drawings;

const SCENES = {
  // The bouncing ball, with the drawings before it still showing through
  features: { frames: 30, still: 17, draw(f) {
    const at = t => {
      const hops = [[0, 11, 215], [11, 21, 140], [21, 30, 80]], [a, b, h] = hops.find(([, e]) => t < e) || hops[2];
      const u = (t - a) / (b - a), y = 268 - h * 4 * u * (1 - u), speed = Math.abs(1 - 2 * u);
      const land = u < .02, dir = Math.atan2(-(h * 4 * (1 - 2 * u)) / (b - a), 19.5);
      return { x: 30 + t * 19.8, y: land ? 281 : y, rx: land ? 37 : 27 + speed * 6, ry: land ? 16 : 27 - speed * 4, a: land ? 0 : dir };
    };
    box('#fff', 0, 297, W, 5);
    for (let t = 0; t < f; t++) { const b = at(t), v = Math.round(60 + 95 * Math.max(0, 1 - (f - t) / 16)); s.strokeStyle = `rgb(0,${v},0)`; s.lineWidth = 5; s.beginPath(); s.ellipse(b.x, b.y, b.rx - 3, b.ry - 3, b.a, 0, TAU); s.stroke(); }
    const b = at(f); disc('#000', b.x, b.y, b.rx + 6, b.ry + 6, b.a); disc('#0f0', b.x, b.y, b.rx, b.ry, b.a);
  } },

  // A projector counting down on an empty screen
  cases: { frames: 36, still: 6, draw(f) {
    const turn = f * TAU / 36, sweep = (f % 12) / 12, flick = f % 3 ? 74 : 60;
    shape(`rgb(${flick},${flick},${flick})`, [[262, 205], [262, 217], [402, 318], [402, 42]]);
    box('#fff', 402, 34, 214, 292, 6);
    s.save(); s.beginPath(); s.rect(402, 34, 214, 292); s.clip();
    s.fillStyle = 'rgb(150,150,150)'; s.beginPath(); s.moveTo(509, 180); s.arc(509, 180, 260, -TAU / 4, -TAU / 4 + sweep * TAU); s.closePath(); s.fill(); s.restore();
    s.strokeStyle = '#000'; s.lineWidth = 6; for (const r of [96, 82]) { s.beginPath(); s.arc(509, 180, r, 0, TAU); s.stroke(); }
    s.fillStyle = '#000'; s.font = '800 150px Inter,Arial,sans-serif'; s.textAlign = 'center'; s.textBaseline = 'alphabetic'; s.fillText(3 - Math.floor(f / 12), 509, 234);
    for (const [x, y, r] of [[86, 92, 60], [196, 108, 46]]) {
      disc('#0f0', x, y, r); for (let k = 0; k < 5; k++) { const a = turn * 5 / 5 + k * TAU / 5; disc('#000', x + Math.cos(a) * r * .58, y + Math.sin(a) * r * .58, r * .23); } disc('#000', x, y, r * .13);
    }
    box('#fff', 62, 162, 160, 98, 10); box('#fff', 222, 190, 30, 42, 4); box('#0f0', 252, 184, 12, 54, 3);
    for (let k = 0; k < 4; k++) box('#000', 84, 186 + k * 14, 52, 6, 3);
    disc('#000', 182, 211, 22); disc('#0f0', 182, 211, 12);
    shape('#fff', [[104, 260], [122, 260], [92, 326], [74, 326]]); shape('#fff', [[164, 260], [182, 260], [212, 326], [194, 326]]); 
  } },

  // Cinema tickets coming off the roll, one ant each
  pricing: { frames: 24, still: 8, draw(f) {
    const step = 190, go = f / 24 * step, top = 128, tall = 128;
    for (let k = -1; k < 4; k++) {
      const x = 128 + go + k * step; if (x > W) continue;
      const paint = '#fff';
      box(paint, x + 3, top, step - 6, tall, 4);
      s.strokeStyle = '#000'; s.lineWidth = 4; s.strokeRect(x + 17, top + 14, step - 34, tall - 28);
      for (const y of [top, top + tall]) for (const e of [x, x + step]) disc('#000', e, y, 13);
      ant('#000', x + step / 2, top + tall / 2, 84);
    }
    box('#000', 0, 0, 128, H);
    disc('#000', 128, 192, 122); disc('#0f0', 128, 192, 112);
    s.strokeStyle = '#000'; s.lineWidth = 4;
    for (const r of [94, 77, 60]) { s.beginPath(); s.arc(128, 192, r, 0, TAU); s.stroke(); }
    disc('#000', 128, 192, 42); disc('#fff', 128, 192, 32);
    const a = f / 24 * TAU; for (let k = 0; k < 3; k++) box('#000', 128 + Math.cos(a + k * TAU / 3) * 18 - 5, 192 + Math.sin(a + k * TAU / 3) * 18 - 5, 10, 10, 5);
  } },

  // A flipbook: every page turned is the next drawing
  changelog: { frames: 44, still: 6, draw(f) {
    const n = Math.floor(f / 4), u = (f % 4) / 4, L = 60, R = 580, M = 320, T = 78, B = 288;
    const page = (i, x, w, lift = 0) => { if (Math.abs(w) < 12) return; s.save(); s.beginPath(); s.rect(Math.min(x, x + w), 0, Math.abs(w), H); s.clip(); s.transform(w / 260, -lift / 260, 0, 1, x, T); s.drawImage(drawings[i % 11], 10, 24, 240, 155); s.restore(); };
    for (let k = 3; k; k--) { box('#0f0', L - k * 7, T + k * 8, 260, B - T, 3); box('#0f0', M + k * 7, T + k * 8, 260, B - T, 3); box('#000', L - k * 7 + 3, T + k * 8 - 3, 260, B - T, 3); box('#000', M + k * 7 - 3, T + k * 8 - 3, 260, B - T, 3); }
    box('#fff', L, T, 260, B - T, 3); box('#fff', M, T, 260, B - T, 3);
    page(n + 1, M, 260); page(n, L, 260);
    box('#000', M - 2, T, 4, B - T);
    if (u) { // the page in the air
      const a = u * Math.PI, w = Math.cos(a) * 260, lift = Math.sin(a) * 62;
      shape('#000', [[M, T - 5], [M + w + Math.sign(w) * 6, T - lift - 7], [M + w + Math.sign(w) * 6, B - lift + 5], [M, B + 5]]);
      shape('rgb(205,205,205)', [[M, T], [M + w, T - lift], [M + w, B - lift], [M, B]]);
    }
  } },
};

const scene = SCENES[out.dataset.scene];
let f = calm ? scene.still : 0;

function print() {
  const w = out.clientWidth, h = out.clientHeight, d = Math.min(2, devicePixelRatio || 1); if (!w) return;
  if (out.width !== Math.round(w * d)) { out.width = Math.round(w * d); out.height = Math.round(h * d); }
  g.setTransform(d, 0, 0, d, 0, 0); g.fillStyle = INK; g.fillRect(0, 0, w, h);
  s.fillStyle = '#000'; s.fillRect(0, 0, W, H); scene.draw(f);
  const D = s.getImageData(0, 0, W, H).data, k = W / w, c = Math.max(3.6, w / 170), half = c / 2, sets = { [FAINT]: [], [GREEN]: [], [CREAM]: [] };
  for (let j = 0, y = half / 2; y < h; j++, y += half) for (let x = j % 2 ? half : 0; x < w; x += c) {
    const p = (Math.min(H - 1, Math.floor(y * k)) * W + Math.min(W - 1, Math.floor(x * k))) * 4, v = D[p + 1] / 255;
    if (v < .12) sets[FAINT].push(x, y, c * .15); else sets[D[p] > D[p + 1] * .5 ? CREAM : GREEN].push(x, y, c * (.14 + .32 * v));
  }
  for (const [paint, dots] of Object.entries(sets)) { g.fillStyle = paint; g.beginPath(); for (let i = 0; i < dots.length; i += 3) { g.moveTo(dots[i] + dots[i + 2], dots[i + 1]); g.arc(dots[i], dots[i + 1], dots[i + 2], 0, 7); } g.fill(); }
}

let on = false, last = 0;
const tick = now => { if (!on) return; if (now - last >= 1000 / 12) { last = now; f = (f + 1) % scene.frames; print(); } requestAnimationFrame(tick); };
const start = () => {
  if (horses.width) drawings = Array.from({ length: 11 }, (_, i) => horse(i));
  new ResizeObserver(print).observe(out);
  if (!calm) new IntersectionObserver(es => { const v = es[es.length - 1].isIntersecting; if (v && !on) { on = true; requestAnimationFrame(tick); } else if (!v) on = false; }).observe(out);
};
const font = document.fonts.load('800 150px Inter').catch(() => {});
if (out.dataset.scene === 'changelog') { horses.onload = start; horses.src = out.dataset.horse; } else font.then(start);
}
