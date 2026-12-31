/* Sign in and Sign up open a "Coming soon" popup until launch. At launch: turn the [data-soon] buttons back into links and delete this file. */
{
const css = document.createElement('style');
css.textContent = `[data-soon]{border:0;cursor:pointer;font-family:inherit}
.soon{width:calc(100% - 2rem);max-width:28rem;padding:56px 24px;border:1px solid rgba(249,244,229,.1);border-radius:.75rem;background:#2d2d30;color:#f9f4e5;box-shadow:0 24px 60px -16px #000;text-align:center;font-family:Inter,"Segoe UI",Arial,sans-serif}
.soon::backdrop{background:rgba(11,11,11,.7);backdrop-filter:blur(4px)}
.soon h2{margin:0;font-size:36px;font-weight:700;letter-spacing:-.035em;line-height:1.05;color:inherit}
.soon button{position:absolute;top:8px;right:8px;width:44px;height:44px;display:grid;place-items:center;border:0;border-radius:.75rem;background:none;color:inherit;cursor:pointer}.soon button:hover{background:#41413c}
.soon button:focus-visible{outline:none;box-shadow:0 0 0 3px rgba(12,165,186,.6)}
.soon svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
.soon[open]{animation:soon .12s ease-out}@keyframes soon{from{opacity:0;transform:scale(.95)}}@media(prefers-reduced-motion:reduce){.soon[open]{animation:none}}
html:has(.soon[open]){overflow:hidden;scrollbar-gutter:stable}`;
document.head.append(css);
const box = document.createElement('dialog'); box.className = 'soon'; box.setAttribute('aria-labelledby', 'soon-title');
box.innerHTML = '<h2 id="soon-title">Coming soon</h2><button type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
document.body.append(box);
for (const b of document.querySelectorAll('[data-soon]')) b.addEventListener('click', () => box.showModal());
box.querySelector('button').addEventListener('click', () => box.close());
box.addEventListener('click', e => { if (e.target !== box) return; const r = box.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) box.close(); });
}
