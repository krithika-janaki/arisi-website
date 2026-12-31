/* Drawn app scenes for the homepage. Each stands in for a screen recording; swap the .scene div for a <video> to replace it. */
{
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const css = (x, y, w, h) => `left:${x}em;top:${y}em;${w ? `width:${w}em;` : ''}${h ? `height:${h}em;` : ''}`;
const cur = `<div class="cur"><svg viewBox="0 0 24 24"><path d="M5 2.5v17l4.6-4.4 2.9 6.4 2.8-1.2-2.9-6.3h6.4z" fill="#212124" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg></div>`;
const SAY = ['Rain on the lane. Tara steps out.', 'Tara watches the rain from her window.', 'She folds a page from her notebook.', 'She holds the boat up. Big smile.'];
const shot = (x, y, img, name, hint, cls = '') => `<div class="sc ${cls}" style="${css(x, y)}"><b>${name}</b><div class="pic"><span><i>${hint}</i></span><img src="home/art/${img}.jpg" alt=""></div><div class="ft">${img[0] === 's' ? `<i>${SAY[img[1] - 1]}</i>` : '<u><i>D</i></u><s><i>Assigned</i><i>Done</i></s>'}</div></div>`;
const tile = (y, c, name, cls = '') => `<div class="tile ${cls}" style="--c:${c};${css(1.6, y, 9, 24.4)}"><b>${name}</b></div>`;
const X = [12, 33.6, 55.2, 76.8];

const scenes = {
  drop: {
    html: () => tile(3, '#4f86d9', 'Shot<br>Description') + X.map((x, i) => shot(x, 3, 's' + (i + 1), 'Shot 0' + (i + 1), 'Drop here')).join('') + tile(29.3, '#22b07d', 'Background') + X.map(x => shot(x, 29.3, 'b1', 'Background', 'Drag and drop')).join('')
      + `<div class="fin" style="${css(19, 29, 62, 25)}"><i class="a t" style="left:1.2em;top:.75em;font-weight:600">Storyboards</i>${[1, 2, 3, 4].map(i => `<div class="file" style="${css(3 + (i - 1) * 14.6, 7)}"><img src="home/art/s${i}.jpg" alt=""><i>board_0${i}.jpg</i></div>`).join('')}</div>` + cur,
    async run(s, w, go, tap) {
      const f = [...s.querySelectorAll('.file')], fin = s.querySelector('.fin');
      go(88, 50, 0); await w(500); go(29, 40); await w(850);
      for (const x of f) { x.classList.add('sel'); await w(90); }
      await w(350); s.querySelector('.cur').classList.add('dn');
      f.forEach((x, i) => { x.style.zIndex = 9 - i; x.style.transform = `translate(${-i * 14.6 + i * 1.3}em,${i * .9}em)`; }); await w(480);
      go(30, 12, 1000); f.forEach((x, i) => { x.style.transition = 'transform 1s cubic-bezier(.45,.05,.25,1),opacity .25s'; x.style.transform = `translate(${-i * 14.6 + i * 1.3}em,${i * .9 - 30}em)`; }); fin.style.background = '#f9f4e500'; fin.style.boxShadow = 'none'; fin.firstChild.style.opacity = 0; await w(1100);
      s.querySelector('.cur').classList.remove('dn'); f.forEach(x => x.style.opacity = 0);
      for (const c of [...s.querySelectorAll('.sc')].slice(0, 4)) { c.classList.add('on'); await w(230); }
      go(60, 42, 900); await w(2600);
    }
  },
  dept: {
    html: () => tile(3, '#4f86d9', 'Shot<br>Description') + X.map((x, i) => shot(x, 3, 's' + (i + 1), 'Shot 0' + (i + 1), '', 'on')).join('')
      + tile(29.3, '#22b07d', 'Background', 'hid') + X.map((x, i) => shot(x, 29.3, 'b' + (i + 1), 'Background', 'Drag and drop', 'hid')).join('')
      + `<div class="sb add" style="${css(1.6, 29.3, 9, 5)};transition:transform .45s"><i style="font-size:3em;line-height:1">+</i></div>`
      + `<div class="pop hid" style="${css(28, 14, 44, 31)}"><i class="a t" style="left:1.3em;top:1.1em;font-weight:600;font-size:2.3em">Add department</i>
      <div class="a nm" style="${css(3, 8.2, 38, 5.4)};border:.15em solid #6a685f;border-radius:.7em;background:#212124"><i class="a t" style="left:.8em;top:.75em"></i></div>
      <div class="a sb im" style="${css(3, 15.6, 18.4, 5.2)}"><i class="t">Image</i></div><div class="a sb" style="${css(22.6, 15.6, 18.4, 5.2)}"><i class="t">Video</i></div>
      <div class="a gb" style="${css(26, 23.4, 15, 5.2)}"><i class="t">Create</i></div></div>` + cur,
    async run(s, w, go, tap) {
      const p = s.querySelector('.pop'), nm = p.querySelector('.nm i'), row = [...s.querySelectorAll('.hid')].filter(e => e !== p);
      go(60, 48, 0); await w(700); go(5.5, 31); await w(850); await tap(); p.classList.remove('hid'); await w(500);
      go(40, 25, 600); await w(650); await tap(); p.querySelector('.nm').style.borderColor = '#00be5a';
      for (const ch of 'Background') { nm.textContent += ch; await w(65); }
      go(39, 32, 500); await w(560); await tap(); p.querySelector('.im').classList.add('sel'); await w(300);
      go(62, 40, 500); await w(560); await tap(); p.classList.add('hid'); await w(200);
      s.querySelector('.add').style.transform = 'translateY(30em)';
      for (const c of row) { c.classList.remove('hid'); await w(90); }
      go(70, 50, 700); await w(700); for (const c of row.slice(1)) { c.classList.add('on'); await w(260); } await w(2400);
    }
  },
  shuffle: {
    html: () => tile(3, '#4f86d9', 'Shot<br>Description') + tile(29.3, '#22b07d', 'Background')
      + X.map((x, i) => `<div class="col" style="${css(x, 0)};transition:transform .5s cubic-bezier(.2,.9,.3,1.05)">${shot(0, 3, 's' + (i + 1), ['On the lane', 'At the window', 'The fold', 'Big smile'][i], '', 'on')}${shot(0, 29.3, 'b' + (i + 1), 'Background', '', 'on')}</div>`).join('')
      + `<div class="line" style="${css(32.6, 3, 0, 50.7)};opacity:0"></div>` + cur,
    async run(s, w, go, tap) {
      const c = [...s.querySelectorAll('.col')], L = s.querySelector('.line'), k = s.querySelector('.cur'), at = (i, em, y = 0, r = 0) => c[i].style.transform = `translate(${em}em,${y}em) rotate(${r}deg)`;
      const hold = (i, on) => { c[i].style.zIndex = on ? 4 : ''; c[i].querySelectorAll('.sc').forEach(x => x.classList.toggle('lift', on)); };
      const glow = async i => { c[i].querySelectorAll('.sc').forEach(x => x.classList.add('glow')); await w(1300); c[i].querySelectorAll('.sc').forEach(x => x.classList.remove('glow')); };
      const drag = async (i, em, y, ms) => { c[i].style.transition = `transform ${ms}ms cubic-bezier(.45,.05,.25,1)`; at(i, em, y, -1.5); };
      go(60, 50, 0); await w(600); go(86, 5); await w(850); k.classList.add('dn'); hold(3, true); await drag(3, 0, 1.2, 200); await w(260);
      go(45, 7, 1100); drag(3, -41, 3, 1100); await w(650); L.style.opacity = 1; await w(600);
      k.classList.remove('dn'); L.style.opacity = 0; c[3].style.transition = ''; at(3, -43.2); at(1, 21.6); at(2, 21.6); await w(350); hold(3, false); await glow(3);
      go(22, 5, 800); await w(850); k.classList.add('dn'); hold(0, true); drag(0, 0, 1.2, 200); await w(260);
      L.style.transform = 'translateX(43.2em)'; go(66, 7, 1200); drag(0, 44, 3, 1200); await w(800); L.style.opacity = 1; await w(550);
      k.classList.remove('dn'); L.style.opacity = 0; c[0].style.transition = ''; at(0, 43.2); at(3, -64.8); at(1, 0); at(2, 21.6); await w(350); hold(0, false); await glow(0); await w(1500);
    }
  },
  artist: {
    html: () => `<div style="inset:0;background:#0d0d0e"></div><i class="t" style="left:1.3em;top:1.1em;font-weight:600">Animation <i class="g" style="font-weight:400;margin-left:.6em">Shot 06 · v03 review</i></i>
      <div class="sb dl" style="${css(68, 1.2, 18, 4.6)};background:#41413c"><i class="t">Download as ▾</i></div><div class="gb" style="${css(88, 1.2, 10, 4.6)}"><i class="t">Done</i></div>
      <img src="home/art/review.jpg" alt="" style="${css(15, 7.4, 70, 39.3)};border-radius:.6em">
      <div class="ring" style="${css(51.7, 16.6, 5.4, 5.4)};border-radius:50%;border:.25em solid #00be5a;opacity:0;transition:opacity .2s"></div>
      ${['a5', 'a4', 'a2', 'review'].map((a, i) => `<div style="${css(31.5 + i * 9.6, 48, 8.8, 6)};border-radius:.5em;overflow:hidden;${i == 3 ? 'outline:.25em solid #00be5a' : 'opacity:.55'}"><img src="home/art/${['s1', 's2', 'run', 'review'][i]}.jpg" alt="" style="width:100%;height:100%;object-fit:cover;display:block"></div>`).join('')}
      <div class="pop cm hid" style="${css(58.5, 17, 32, 11.5)}"><div class="a" style="${css(1.6, 1.6, 3.6, 3.6)};border-radius:50%;background:#ffd43b;color:#212124;display:grid;place-items:center"><i style="font-size:1.6em;font-weight:700">M</i></div><i class="a t" style="left:3.2em;top:1.15em;font-weight:600">Meera</i><i class="a t" style="left:.9em;top:3.4em">Bigger arc on the arm swing</i></div>
      <div class="pop mn hid" style="${css(62, 6.6, 24, 12)};padding:1em"><div class="mp4" style="height:4.8em;border-radius:.6em;padding:1em 1.2em;transition:background .15s"><i class="t">MP4 video</i></div><div style="height:4.8em;padding:1em 1.2em"><i class="t">TVPaint file</i></div></div>
      <div class="pop ok hid" style="${css(2.5, 45, 27, 9)};background:#f9f4e5;color:#212124;border:0"><div class="a gb" style="${css(1.8, 2.3, 4.4, 4.4)};border-radius:50%"><svg viewBox="0 0 24 24" style="width:60%;fill:none;stroke:#212124;stroke-width:3;stroke-linecap:round;stroke-linejoin:round"><path d="M12 4v12M6 11l6 6 6-6M5 21h14"/></svg></div><i class="a t" style="left:4.1em;top:1.05em;font-weight:600">Downloaded</i><i class="a" style="left:5.2em;top:3.2em;font-size:1.5em">SH06_v03_review.mp4</i></div>` + cur,
    async run(s, w, go, tap) {
      const q = c => s.querySelector(c), show = (c, v) => q(c).classList.toggle('hid', !v);
      go(80, 40, 0); await w(900); go(54.4, 19.2); await w(850); await tap(); q('.ring').style.opacity = 1; show('.cm', 1); await w(2300);
      go(77, 3.4, 900); await w(950); await tap(); show('.cm', 0); q('.ring').style.opacity = 0; show('.mn', 1); await w(600);
      go(70, 10, 450); await w(500); q('.mp4').style.background = '#145039'; await w(300); await tap(); show('.mn', 0); await w(500); show('.ok', 1); go(60, 42, 900); await w(3000);
    }
  }
};

for (const box of document.querySelectorAll('.scene')) {
  const S = scenes[box.dataset.scene]; let vis = false; box.paused = still;
  const s = document.createElement('div'); s.className = 'st'; box.append(s); s.innerHTML = S.html();
  new IntersectionObserver(e => vis = e[e.length - 1].isIntersecting, { threshold: .25 }).observe(box);
  const w = async (ms, r = 1) => { let left = ms, t = performance.now(); while (left > 0 || !vis || box.paused) { await new Promise(requestAnimationFrame); const n = performance.now(); if (vis && !box.paused) left -= Math.min(60, n - t); t = n; } };
  const go = (x, y, ms = 800) => { const c = s.querySelector('.cur'); c.style.setProperty('--d', ms + 'ms'); c.style.transform = `translate(${x}em,${y}em)`; };
  const tap = async () => { const c = s.querySelector('.cur'); c.classList.add('dn'); await w(130); c.classList.remove('dn'); await w(100); };
  (async () => { for (;;) { s.innerHTML = S.html(); go(80, 45, 0); s.offsetWidth; await w(60); await S.run(s, w, go, tap); } })();
}
}
