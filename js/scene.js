// Shared drawing tools for picture-based lessons: people, phones, coins, arrows, a Back/Next/Play picture story and an animations on/off button.
const SCENE = (function () {
  const $ = (id) => document.getElementById(id);
  const N = '#0d2b45', T = '#0e8a87', A = '#f0a020', R = '#d64545', G = '#2e9d5b', V = '#6b5bd2', L = '#c8d1db';

  /* ---------- Small drawings, each centred on (x, y) ---------- */
  const t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" style="font-size:${o.z || 11}px;fill:${o.c || '#1b2430'};font-weight:${o.b ? 700 : 400}">${s}</text>`;
  const at = (x, y, s, body, cls) => `<g transform="translate(${x} ${y}) scale(${s})">${cls ? `<g class="${cls}">${body}</g>` : body}</g>`;
  const person = (x, y, o = {}) => at(x, y, o.s || 1, `<path d="M-24 52 q0 -34 24 -34 q24 0 24 34 z" fill="${o.c || T}"/><rect x="-5" y="10" width="10" height="12" fill="#b9825a"/><circle r="15" fill="#c98f65"/><path d="M-15 -1 q0 -17 15 -17 q15 0 15 17 q-6 -8 -15 -8 q-9 0 -15 8" fill="${o.h || '#2b2320'}"/><circle cx="-5" cy="1" r="1.7"/><circle cx="5" cy="1" r="1.7"/>${o.sad ? '<path d="M-5 9 q5 -5 10 0" fill="none" stroke="#5a2f1c" stroke-width="1.6"/><path class="sweat" d="M17 -8 q5 7 0 9 q-5 -2 0 -9" fill="#5aa9e6"/>' : '<path d="M-5 6 q5 5 10 0" fill="none" stroke="#5a2f1c" stroke-width="1.6"/>'}${o.cap ? `<path d="M-17 -8 q17 -18 34 0 z" fill="#8a6a3a"/><rect x="-18" y="-9" width="36" height="4" rx="2" fill="#6d5228"/>` : ''}`, o.k);
  const thief = (x, y, s = 1, k = '') => at(x, y, s, `<path d="M-26 52 q0 -36 26 -36 q26 0 26 36 z" fill="#39424e"/><path d="M-19 14 q-4 -36 19 -36 q23 0 19 36 z" fill="#39424e"/><ellipse cy="1" rx="12" ry="14" fill="#c98f65"/><rect x="-13" y="-5" width="26" height="8" rx="4" fill="#111"/><circle cx="-5" cy="-1" r="1.8" fill="#fff"/><circle cx="5" cy="-1" r="1.8" fill="#fff"/><path d="M-4 9 q5 3 8 -1" fill="none" stroke="#5a2f1c" stroke-width="1.6"/>`, k);
  const phone = (x, y, body, o = {}) => `<g transform="translate(${x} ${y})"><g class="${o.k || ''}"><rect x="-40" y="-68" width="80" height="136" rx="10" fill="${N}"/><rect x="-35" y="-58" width="70" height="114" rx="4" fill="${o.f || '#eaf1f6'}"/>${body}</g></g>`;
  const coin = (x, y, k = '', s = 1) => at(x, y, s, `<circle r="11" fill="#f7b733" stroke="#b97a08" stroke-width="2"/>${t(0, 4.5, '₹', { z: 13, b: 1, c: '#5c3c00' })}`, k);
  const say = (x, y, w, lines, o = {}) => `<g><rect x="${x}" y="${y}" width="${w}" height="${lines.length * 14 + 10}" rx="8" fill="${o.f || '#fff'}" stroke="${o.l || L}" stroke-width="1.5"/>${lines.map((l, i) => t(x + w / 2, y + 17 + i * 14, l, { c: o.c, b: o.b })).join('')}</g>`;
  const tick = (x, y, s = 1) => at(x, y, s, `<circle r="15" fill="${G}"/><path d="M-7 0 l5 6 l9 -11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`, 'pop');
  const cross = (x, y, s = 1) => at(x, y, s, `<circle r="15" fill="${R}"/><path d="M-6 -6 l12 12 M6 -6 l-12 12" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`, 'pop');
  const env = (x, y, c = '#fff', k = '') => at(x, y, 1, `<rect x="-20" y="-13" width="40" height="26" rx="3" fill="${c}" stroke="${N}" stroke-width="2"/><path d="M-20 -11 L0 4 L20 -11" fill="none" stroke="${N}" stroke-width="2"/>`, k);
  const arrow = (x1, y1, x2, y2, c = '#7a8696') => { const a = Math.atan2(y2 - y1, x2 - x1), p = (d) => `${x2 - 9 * Math.cos(a + d)} ${y2 - 9 * Math.sin(a + d)}`; return `<path class="dashed" d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="2.5" fill="none"/><path d="M${p(.5)} L${x2} ${y2} L${p(-.5)}" stroke="${c}" stroke-width="2.5" fill="none"/>`; };
  const waves = (x, y, c) => `<g transform="translate(${x} ${y})" fill="none" stroke="${c}" stroke-width="3">${[8, 15, 22].map((r, i) => `<path class="blink d${i}" d="M${r * .7} ${-r * .7} A${r} ${r} 0 0 1 ${r * .7} ${r * .7}"/>`).join('')}</g>`;
  const voice = (x, y, c) => `<g transform="translate(${x} ${y})">${[10, 22, 32, 18, 28, 14, 24, 9].map((h, i) => `<rect class="vbar d${i % 3}" x="${i * 8 - 32}" y="${-h / 2}" width="5" height="${h}" rx="2.5" fill="${c}"/>`).join('')}</g>`;
  const svg = (w, h, label, body, cls = 'scene') => `<svg class="${cls}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;
  const wide = (s) => `<div class="scene-wrap" tabindex="0" role="group" aria-label="Diagram, scroll sideways on a small screen">${s}</div>`;

  /* ---------- Player: Back / Next / Play ---------- */
  function player(host, count, render, ms) {
    let i = 0, timer = null;
    host.innerHTML = '<button class="btn small ghost">◀ Back</button><button class="btn small">Next ▶</button><button class="btn small amber">Play</button>';
    const [back, next, play] = host.children;
    const stop = () => { clearInterval(timer); timer = null; play.textContent = 'Play'; };
    const go = (n) => { i = Math.max(0, Math.min(count - 1, n)); render(i); back.disabled = i === 0; next.disabled = i === count - 1; if (i === count - 1) stop(); };
    back.onclick = () => { stop(); go(i - 1); };
    next.onclick = () => { stop(); go(i + 1); };
    play.onclick = () => { if (timer) return stop(); go(i === count - 1 ? 0 : i + 1); timer = setInterval(() => go(i + 1), ms); play.textContent = 'Pause'; };
    go(0);
    return (n) => { stop(); go(n); };
  }
  function picturePlayer(id, steps, ms) {
    const h = $(id); if (!h) return;
    h.innerHTML = '<div class="picrow"><div class="picbox"></div><div class="step-out" aria-live="polite"></div></div><div class="btn-row"></div>';
    const [pic, out] = h.firstChild.children;
    player(h.lastChild, steps.length, (i) => { pic.innerHTML = steps[i][0]; out.innerHTML = `<div><small class="num">STEP ${i + 1} OF ${steps.length}</small><h3>${steps[i][1]}</h3><p>${steps[i][2]}</p></div>`; }, ms);
  }

  /* ---------- Picture cards and three-part comic strips ---------- */
  const cards = (id, list) => { if ($(id)) $(id).innerHTML = list.map(([body, h, p]) => `<figure>${svg(160, 110, h, body, 'pic')}<figcaption><strong>${h}</strong>${p}</figcaption></figure>`).join(''); };
  function comic(id, list) {
    const d = $(id); if (!d) return;
    d.className = 'comic';
    d.innerHTML = list.map(([body, h, p], i) => `<figure class="c${i}">${svg(240, 165, h, body, 'pic')}<figcaption><strong>${h}</strong>${p}</figcaption></figure>`).join('');
    if ('IntersectionObserver' in window) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { d.classList.add('play'); o.disconnect(); } }, { threshold: .3 }).observe(d);
  }
  /* ---------- Bigger pieces: moving things, boxes, a bank, a screen. on() listens for "ov:" events sent by the demos ---------- */
  const RD = '#a32626', GD = '#1d6b3d';
  const on = (name, fn) => document.addEventListener('ov:' + name, (e) => fn(e.detail));
  // A coin (or any drawing) that travels dx, dy and then starts again
  const move = (body, dx, dy = 0, delay = 0) => `<g class="mv" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${delay}s">${body}</g>`;
  const box = (x, y, w, h, c, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 6}" fill="${o.f || '#fff'}" stroke="${c}" stroke-width="2"/>`;
  const bank = (x, y, s, name = 'BANK') => at(x, y, s, `<path d="M-36 -14 L0 -36 L36 -14 z" fill="${N}"/><rect x="-32" y="-14" width="64" height="8" fill="${N}"/>${[-24, -8, 8, 24].map((k) => `<rect x="${k - 4}" y="-6" width="8" height="30" fill="#7d92a8"/>`).join('')}<rect x="-36" y="24" width="72" height="8" fill="${N}"/>${t(0, 46, name, { b: 1 })}`);
  const atm = (x, y, s, k) => at(x, y, s, `<rect x="-22" y="-32" width="44" height="64" rx="5" fill="#33506b"/><rect x="-15" y="-25" width="30" height="18" rx="2" fill="#cfe7f7"/>${t(0, -12, 'ATM', { z: 10, b: 1 })}<rect x="-13" y="2" width="26" height="5" fill="#0d1a26"/><rect x="-10" y="6" width="20" height="13" fill="#9fd3ae" stroke="${G}" class="${k || 'floaty'}"/>`);
  const tv = (x, y, s, body) => at(x, y, s, `<rect x="-46" y="-32" width="92" height="60" rx="6" fill="${N}"/><rect x="-40" y="-26" width="80" height="48" rx="3" fill="#eaf1f6"/>${body}<path d="M-14 28 h28 l6 9 h-40 z" fill="${N}"/>`);
  const camera = (x, y, s) => at(x, y, s, `<rect x="-24" y="-14" width="36" height="26" rx="4" fill="#39424e"/><path d="M12 -6 l14 -8 v26 l-14 -8 z" fill="#39424e"/><path d="M-6 12 L-18 42 M-6 12 L6 42" stroke="#39424e" stroke-width="4"/><circle class="blink" cx="-16" cy="-7" r="4" fill="${R}"/>`);
  const scene = (id, h, label) => { $(id).innerHTML = wide(svg(800, h, label, '')); const s = $(id).querySelector('svg'); return (body, l) => { s.innerHTML = body; if (l) s.setAttribute('aria-label', l); }; };
  const emit = (name, detail) => document.dispatchEvent(new CustomEvent('ov:' + name, { detail }));
  const still = () => document.body.classList.contains('still') || matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Motion on/off for the whole page (also follows the computer's "reduce motion" setting) ---------- */
  const right = document.querySelector('.modnav .right');
  if (right) {
    const get = () => { try { return localStorage.getItem('t3831-still'); } catch (e) { return null; } };
    const b = document.createElement('button');
    const set = (still) => {
      document.body.classList.toggle('still', still);
      document.querySelectorAll('svg').forEach((s) => { if (s.pauseAnimations) still ? s.pauseAnimations() : s.unpauseAnimations(); });
      b.textContent = still ? 'Animations: off' : 'Animations: on'; b.setAttribute('aria-pressed', !still);
    };
    const saved = get();
    set(saved === null ? matchMedia('(prefers-reduced-motion: reduce)').matches : saved === '1');
    b.onclick = () => { const s = !document.body.classList.contains('still'); set(s); try { localStorage.setItem('t3831-still', s ? '1' : '0'); } catch (e) { /* private mode */ } };
    right.insertBefore(b, $('modeBtn'));
  }
  return { $, N, T, A, R, G, V, L, t, at, person, thief, phone, coin, say, tick, cross, env, arrow, waves, voice, svg, wide, player, picturePlayer, cards, comic, still, RD, GD, on, emit, move, box, bank, atm, tv, camera, scene };
})();
