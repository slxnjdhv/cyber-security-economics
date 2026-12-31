// Pictures and animations for the Deception module: drawn scenes, comic strips, bit layers, money trail, motion on/off.
(function () {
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

  /* ---------- 1. History of hiding ---------- */
  const photo = (f, alt, credit) => `<figure class="ph"><img src="img/deception/${f}" alt="${alt}" loading="lazy"><figcaption>${credit}</figcaption></figure>`;
  picturePlayer('vzHist', [
    [svg(320, 220, 'A messenger with a message under regrown hair', person(80, 75, { c: '#a8794a', s: 1.3 }) + arrow(125, 100, 185, 100) + person(240, 75, { c: '#a8794a', s: 1.3, h: '#5a2f1c' }) + say(16, 168, 130, ['Head shaved, message', 'written on the skin']) + say(176, 168, 130, ['Hair grows back:', 'nobody can see it'])), 'About 2,500 years ago: the messenger\'s head', 'The Greek writer Herodotus tells of a ruler who had a message tattooed on a servant\'s shaved head, waited for the hair to grow, and then sent him. <strong>Cover:</strong> the hair. <strong>Weakness:</strong> very slow.'],
    [photo('wax-tablet.jpg', 'A dark wooden writing tablet that once held a layer of wax', 'Roman wax writing tablet, 75–125 CE. Photo: Mx. Granger, CC0, via Wikimedia Commons'), 'Ancient world: under the wax', 'People wrote on wax spread over wood. Herodotus also tells of a warning scratched on the <strong>wood</strong> and then covered with fresh, blank wax. The guards saw an empty tablet.'],
    [svg(320, 220, 'A letter whose invisible writing appears when it is held over a candle', `<rect x="70" y="20" width="180" height="120" fill="#fffaf0" stroke="${L}" stroke-width="2"/>${t(160, 50, 'Dear aunt, the weather', { z: 13 })}${t(160, 68, 'is lovely here.', { z: 13 })}<g class="appear">${t(160, 105, 'MEET AT THE BRIDGE', { z: 14, b: 1, c: '#a8642a' })}</g><rect x="150" y="175" width="20" height="40" fill="#f3e3b8"/><path class="flame" d="M160 146 q14 18 0 28 q-14 -10 0 -28" fill="${A}"/>`), 'Invisible ink', 'Lemon juice or milk dries without colour and turns brown when it is warmed. Spies and prisoners used such inks between the lines of ordinary letters.'],
    [photo('hollow-battery.jpg', 'An old Eveready battery displayed in a case', 'Exhibit from the Hollow Nickel Case. Photo: FBI, public domain, via Wikimedia Commons'), '1950s: hollow everyday objects', 'In 1953 a newspaper boy in New York dropped a coin and it <strong>split open</strong>. Inside was a tiny photo of a coded message. It led, years later, to the arrest of the Soviet spy known as Rudolf Abel.'],
    [photo('microdot-camera.jpg', 'A small round metal camera used to make microdots', 'Microdot camera. Photo: CIA, public domain, via Wikimedia Commons'), 'Cold War: the microdot', 'This small camera could shrink a whole page to the size of a <strong>full stop</strong>. The dot was then pasted into a normal letter.'],
    [photo('pune-hidden.png', 'Garden of Shaniwar Wada in Pune under a blue sky', 'Shaniwar Wada, Pune. Photo: Gouri Ghadge, CC BY-SA 4.0, via Wikimedia Commons; resized, hidden text added'), 'Today: a digital photo', 'This picture <strong>really contains 22,608 hidden characters</strong>. You cannot see them. In part F you will take the photo apart, layer by layer, and find them. The idea is 2,500 years old; only the cover has changed.']
  ], 7000);

  /* ---------- 2. Peel a real photo into its 8 bit layers ---------- */
  if ($('vzPlane')) {
    $('vzPlane').innerHTML = `<div class="two"><figure class="ph"><img src="img/deception/pune-original.png" width="480" height="314" alt="Garden of Shaniwar Wada in Pune" id="pvA"><figcaption>The photo as you see it. Gouri Ghadge, CC BY-SA 4.0, via Wikimedia Commons; resized</figcaption></figure><figure class="ph"><img src="img/deception/plane-8.png" width="480" height="314" alt="" id="pvB"><figcaption id="pvCap"></figcaption></figure></div>
      <div class="planebar"><label for="pvR"><strong>Layer</strong></label><input type="range" id="pvR" min="1" max="8" value="1"><strong id="pvN"></strong></div>
      <div class="btn-row"><button class="btn small amber" id="pvPlay">Play all layers</button><button class="btn small" id="pvHide" aria-pressed="false">Hide a message in the photo</button></div><div class="out" id="pvOut" aria-live="polite"></div>`;
    let hid = false, tm = null; const r = $('pvR');
    // The slider runs from the first bit (worth 128) to the last bit (worth 1)
    const draw = () => {
      const n = 9 - r.value, w = 1 << (n - 1), last = n === 1;
      $('pvN').textContent = `Bit ${r.value} of 8, worth ${w}`;
      $('pvB').src = `img/deception/plane-${last && hid ? '1-hidden' : n}.png`;
      $('pvB').alt = last && hid ? 'Last-bit layer: the top part shows regular stripes' : n >= 6 ? 'Black and white layer in which the garden is recognisable' : n >= 3 ? 'Black and white layer with only traces of the picture' : 'Black and white layer that looks like random dots';
      $('pvA').src = `img/deception/pune-${hid ? 'hidden' : 'original'}.png`;
      $('pvCap').textContent = `Only bit ${r.value} of the green values. White = 1, black = 0`;
      $('pvOut').className = 'out' + (hid && last ? ' bad' : '');
      $('pvOut').innerHTML = hid && last ? '<strong>Found it!</strong> The colour photo looks the same, but the top 40% of this layer shows stripes. They are the letters of one sentence repeated many times. This is <strong>steganalysis</strong>. If the message were encrypted first, there would be no stripes, only dots that look random.'
        : last ? 'This layer looks like <strong>random dots</strong>. It adds almost nothing to the picture, so it is a good hiding place. Now press <strong>Hide a message in the photo</strong>.'
          : n >= 6 ? 'This layer carries the <strong>main shapes</strong>. Changing it would spoil the picture.' : `The picture is fading. A change here moves the colour by only ${w} out of 255.${hid ? ' A message is hidden now: move to <strong>bit 8</strong>.' : ''}`;
    };
    const halt = () => { clearInterval(tm); tm = null; $('pvPlay').textContent = 'Play all layers'; };
    r.oninput = () => { halt(); draw(); };
    $('pvPlay').onclick = () => { if (tm) return halt(); r.value = 1; draw(); $('pvPlay').textContent = 'Stop'; tm = setInterval(() => { r.value = +r.value + 1; draw(); if (r.value === '8') halt(); }, 1500); };
    $('pvHide').onclick = () => { halt(); hid = !hid; $('pvHide').textContent = hid ? 'Remove the message' : 'Hide a message in the photo'; $('pvHide').setAttribute('aria-pressed', hid); if (hid) r.value = 8; draw(); };
    draw();
  }

  /* ---------- 3. PNG road and JPEG road ---------- */
  if ($('vzJpeg')) {
    const row = (y, bits, bad = []) => bits.map((b, i) => `<rect x="${i * 25 - 100}" y="${y}" width="22" height="24" rx="4" fill="${bad.includes(i) ? R : N}"/>${t(i * 25 - 89, y + 17, b, { c: '#fff', b: 1, z: 14 })}`).join('');
    const road = (y, name, sub, col, out, bad, res, resc) => `<rect x="20" y="${y}" width="760" height="105" rx="10" fill="#fff"/>${t(130, y + 24, 'Hidden last bits', { z: 12 })}<g transform="translate(130 ${y + 38})">${row(0, [0, 1, 0, 0, 0, 0, 0, 1])}</g>${t(130, y + 86, '= A', { b: 1, z: 15 })}
      <path class="dashed" d="M240 ${y + 50} H318 M482 ${y + 50} H560" stroke="${col}" stroke-width="3"/><circle r="8" fill="${A}"><animateMotion dur="4s" repeatCount="indefinite" path="M240 ${y + 50} H560"/></circle>
      <rect x="320" y="${y + 18}" width="160" height="66" rx="10" fill="${col}"/>${t(400, y + 48, name, { c: '#fff', b: 1, z: 19 })}${t(400, y + 68, sub, { c: '#fff', z: 12 })}
      ${t(670, y + 24, 'Last bits after saving', { z: 12 })}<g transform="translate(670 ${y + 38})">${row(0, out, bad)}</g>${t(670, y + 86, res, { b: 1, z: 15, c: resc })}`;
    $('vzJpeg').innerHTML = wide(svg(800, 240, 'Saved as PNG, the eight hidden bits stay the same and still spell A. Saved as JPEG, three bits change and the letter becomes a wrong one.', road(8, 'PNG', 'keeps every bit', G, [0, 1, 0, 0, 0, 0, 0, 1], [], '= A  Message safe', '#1d6b3d') + road(125, 'JPEG', 'rounds the colours', '#a32626', [0, 1, 1, 0, 1, 0, 1, 1], [2, 4, 6], '= k  Message destroyed', '#a32626')));
  }

  /* ---------- 4. Caller-ID spoofing ---------- */
  if ($('vzCall')) {
    const base = (i) => `${thief(80, 70, 1.1)}${t(80, 150, 'Criminal', { b: 1, z: 13 })}
      <rect x="180" y="50" width="130" height="76" rx="10" fill="${i === 1 ? '#fff4dc' : '#fff'}" stroke="${i === 1 ? A : L}" stroke-width="2.5"/>${t(245, 74, 'Internet calling', { b: 1, z: 13 })}${t(245, 92, 'service', { b: 1, z: 13 })}${t(245, 113, i ? 'Number: 1800 …' : 'Number: ?', { z: 12, c: '#a32626', b: 1 })}
      <rect x="395" y="50" width="130" height="76" rx="10" fill="${i === 2 ? '#fff4dc' : '#fff'}" stroke="${i === 2 ? A : L}" stroke-width="2.5"/>${t(460, 82, 'Telephone', { b: 1, z: 13 })}${t(460, 99, 'network', { b: 1, z: 13 })}
      ${arrow(120, 88, 174, 88, i >= 1 ? R : L)}${arrow(316, 88, 389, 88, i >= 2 ? R : L)}${arrow(531, 88, 588, 88, i >= 3 ? R : L)}
      ${phone(645, 95, i >= 3 ? `${t(0, -30, 'Incoming call', { z: 9 })}${t(0, -8, 'YOUR BANK', { b: 1, z: 11 })}${t(0, 8, '1800 …', { z: 10 })}<circle cx="-16" cy="36" r="9" fill="${R}"/><circle cx="16" cy="36" r="9" fill="${G}"/>` : t(0, 0, '10:42', { z: 16, b: 1 }), { k: i === 3 ? 'ring' : '' })}
      ${i >= 3 ? waves(695, 60, A) : ''}${person(750, 100, { c: V, sad: i === 3, s: .9 })}
      ${i === 4 ? `<path d="M740 170 C700 232 300 232 250 196" fill="none" stroke="${G}" stroke-width="3" class="dashed"/><rect x="150" y="166" width="190" height="40" rx="8" fill="#e2f5e9" stroke="${G}" stroke-width="2"/>${t(245, 191, 'Real bank: "We never called"', { b: 1, z: 12, c: '#1d6b3d' })}${t(520, 200, 'You dial the number on your card', { z: 12, c: '#1d6b3d', b: 1 })}` : ''}`;
    const txt = ['The criminal wants you to believe that <strong>your bank</strong> is calling.', 'Some internet calling services let the caller <strong>type any number</strong> to be shown. The criminal types the bank\'s number.', 'The network passes the call on together with the number it was <strong>told</strong>. Often it does not check who owns it.', 'Your phone shows the bank\'s number. It may even show the bank\'s <strong>name</strong>, because your contact list matches the number. The phone is only repeating a claim.', '<strong>What works:</strong> hang up and dial the number printed on your card. A false caller ID changes what you see on an incoming call. When <em>you</em> dial, the call goes to the real owner.'];
    $('vzCall').innerHTML = '<div></div><div class="step-out" aria-live="polite" style="margin-top:12px"></div><div class="btn-row"></div>';
    const [pic, out, bt] = $('vzCall').children;
    pic.innerHTML = wide(svg(800, 235, 'A criminal types a bank number into a calling service; the network passes it on and the victim phone shows the bank name', '<g></g>'));
    player(bt, 5, (i) => { pic.querySelector('svg').innerHTML = base(i); out.innerHTML = `<div><p><strong>Step ${i + 1} of 5.</strong> ${txt[i]}</p></div>`; const w = pic.firstChild; w.scrollTo({ left: [0, .1, .5, 1, 0][i] * (w.scrollWidth - w.clientWidth), behavior: 'smooth' }); }, 5000);
  }

  /* ---------- 5. Picture cards ---------- */
  const cards = (id, list) => { if ($(id)) $(id).innerHTML = list.map(([body, h, p]) => `<figure>${svg(160, 110, h, body, 'pic')}<figcaption><strong>${h}</strong>${p}</figcaption></figure>`).join(''); };
  cards('vzTypes', [
    [env(80, 55, '#fff', 'floaty') + say(35, 78, 90, ['From: Principal'], { l: R, c: '#a32626', b: 1 }), 'Email', 'A false From line'],
    [`<g transform="translate(80 58) scale(.72)">${phone(0, 0, t(0, -10, '+91 …', { b: 1, z: 15 }), { k: 'ring' })}</g>` + waves(118, 40, A), 'Caller ID', 'A false number on the screen'],
    [say(15, 12, 92, ['BANK: Paid ₹500'], { f: '#e2f5e9' }) + say(15, 42, 130, ['BANK: Click here now!'], { l: R, f: '#fde8e8' }) + t(80, 88, 'Same thread!', { b: 1, c: '#a32626' }), 'SMS', 'Fake and real in one thread'],
    [`<rect x="14" y="14" width="132" height="82" rx="6" fill="#fff" stroke="${N}" stroke-width="2"/><rect x="14" y="14" width="132" height="20" fill="${N}"/>${t(80, 28, 'college-fees.example', { c: '#fff', z: 10 })}<rect x="40" y="46" width="80" height="12" rx="3" fill="#e6ebf1"/><rect x="40" y="64" width="80" height="16" rx="4" fill="${T}"/>${t(80, 76, 'PAY FEES', { c: '#fff', z: 10, b: 1 })}<g class="look"><circle cx="50" cy="26" r="13" fill="none" stroke="${A}" stroke-width="4"/><path d="M59 36 l12 12" stroke="${A}" stroke-width="5"/></g>`, 'Website', 'A copied page, similar address'],
    [`<rect x="52" y="8" width="56" height="34" rx="5" fill="#fff" stroke="${R}" stroke-width="2"/>${t(80, 29, 'DNS list', { b: 1 })}<path d="M80 45 L35 80" stroke="${L}" stroke-width="3" stroke-dasharray="5 5"/><path class="dashed" d="M80 45 L125 80" stroke="${R}" stroke-width="3"/>${t(35, 97, 'Real site')}${t(125, 97, 'Fake site', { b: 1, c: '#a32626' })}`, 'DNS', 'A wrong entry in the list'],
    [`<g class="slide">${at(60, 45, 1, `<rect x="-32" y="-20" width="64" height="40" rx="5" fill="#fff" stroke="${N}" stroke-width="2"/>${t(0, -3, 'Data packet', { z: 10 })}${t(0, 12, 'From: X', { z: 11, b: 1, c: '#a32626' })}`)}</g>${t(80, 97, 'Sent by Y, says X')}`, 'IP address', 'A false source on the packet'],
    [`<path d="M10 80 Q80 55 150 85 V105 H10 z" fill="#cfe7f7"/><path d="M30 72 h26 l-5 10 h-17 z" fill="${N}"/>${t(43, 64, 'Really here', { z: 10 })}<g class="floaty"><path d="M120 66 q-13 -16 0 -28 q13 12 0 28" fill="${R}"/><circle cx="120" cy="49" r="4" fill="#fff"/></g>${t(116, 30, 'Map shows here', { z: 10, b: 1, c: '#a32626' })}`, 'GPS', 'A stronger false signal']
  ]);
  cards('vzBias', [
    [person(80, 45, { c: '#8a6a3a', cap: 1, k: 'floaty' }), 'Authority bias', '"This is the CBI"'],
    [`<path d="M80 20 V95 M55 95 H105" stroke="${N}" stroke-width="4"/><g class="tilt"><path d="M35 32 H125" stroke="${N}" stroke-width="4"/><circle cx="35" cy="50" r="17" fill="#fde8e8" stroke="${R}" stroke-width="2"/><circle cx="125" cy="50" r="12" fill="#e2f5e9" stroke="${G}" stroke-width="2"/>${t(35, 54, '−₹', { b: 1 })}${t(125, 54, '+₹', { b: 1, z: 10 })}</g>`, 'Loss aversion', '"Your account will be blocked"'],
    [`<circle cx="80" cy="52" r="34" fill="#fff" stroke="${N}" stroke-width="4"/><path d="M80 52 V30" stroke="${N}" stroke-width="4"/><g class="spin"><path d="M80 52 H103" stroke="${R}" stroke-width="4"/></g>${t(80, 104, 'Only 3 left!', { b: 1, c: '#a32626' })}`, 'Scarcity effect', '"Offer ends today"'],
    [coin(45, 50, 'pop', 1.3) + t(45, 88, '₹500 today') + `<g opacity=".45">${coin(108, 48, '', 1.3)}${coin(122, 55, '', 1.3)}</g>` + t(115, 88, '₹900 later'), 'Present bias', '"Earn from today"'],
    [[30, 63, 97, 130].map((x, i) => person(x, 42, { s: .62, c: [T, V, A, G][i], k: 'blink d' + i % 3 })).join('') + t(80, 98, '"We all earned!"', { b: 1 }), 'Social proof', '"500 members already joined"'],
    [person(60, 45, { c: V }) + say(82, 12, 74, ['"I can always', 'spot a fake"']), 'Overconfidence', 'So we stop checking'],
    [[0, 1, 2, 3, 4].map((i) => `<rect class="blink d${i % 3}" x="${18 + i * 12}" y="${14 + i * 14}" width="70" height="22" rx="4" fill="#fff" stroke="${[R, A, V, T, R][i]}" stroke-width="2"/>${t(53 + i * 12, 29 + i * 14, ['OTP?', 'Click!', 'Hurry', 'PIN?', 'Pay now'][i])}`).join(''), 'Bounded rationality', 'Too much at once, too little time'],
[person(50, 45, { c: A }) + say(74, 12, 82, ['"It will not', 'happen to me"']), 'Optimism bias', 'So we take the risk']
  ]);

  /* ---------- 6. Two ways of thinking ---------- */
  if ($('vzThink')) $('vzThink').innerHTML = wide(svg(800, 250, 'A frightening message takes the short fast road to paying the criminal; the slow road stops at three checks and ends safely', `${say(14, 98, 120, ['"Your account will', 'be blocked TODAY!"'], { f: '#fde8e8', l: R, b: 1 })}${person(175, 105, { c: V, sad: 1 })}
    <path d="M205 105 C260 45 330 50 640 50" fill="none" stroke="${R}" stroke-width="10" opacity=".25"/><path d="M205 135 C260 200 330 195 640 195" fill="none" stroke="${G}" stroke-width="10" opacity=".25"/>
    ${t(390, 34, 'SYSTEM 1: fear → tap → done in 5 seconds', { b: 1, z: 14, c: '#a32626' })}${t(400, 165, 'SYSTEM 2: slow, but it checks', { b: 1, z: 14, c: '#1d6b3d' })}
    ${['Pause', 'Ask someone', 'Call the bank'].map((s, i) => `<circle cx="${330 + i * 105}" cy="195" r="12" fill="${G}"/>${t(330 + i * 105, 200, i + 1, { c: '#fff', b: 1, z: 13 })}${t(330 + i * 105, 230, s, { z: 13 })}`).join('')}
    ${thief(695, 45, .8)}${t(765, 60, 'Money', { z: 13, b: 1, c: '#a32626' })}${t(765, 76, 'lost', { z: 13, b: 1, c: '#a32626' })}${tick(675, 195)}${t(738, 200, 'Money safe', { z: 13, b: 1, c: '#1d6b3d' })}
    <circle r="9" fill="${R}"><animateMotion dur="9s" repeatCount="indefinite" calcMode="linear" keyTimes="0;.2;1" keyPoints="0;1;1" path="M205 105 C260 45 330 50 640 50"/></circle><circle r="9" fill="${G}"><animateMotion dur="9s" repeatCount="indefinite" calcMode="linear" keyTimes="0;.9;1" keyPoints="0;1;1" path="M205 135 C260 200 330 195 640 195"/></circle>`));

  /* ---------- 7. The money trail and the 1930 call ---------- */
  if ($('vzMoney')) {
    const TOT = 100000, inr = (x) => '₹' + Math.round(x).toLocaleString('en-IN');
    // Made-up timing: first account until 20 min, split over three accounts until 40, cash withdrawn evenly from 40 to 120
    const state = (m) => { const cash = TOT * Math.max(0, Math.min(1, (m - 40) / 80)), first = TOT * Math.max(0, Math.min(1, (40 - m) / 20)); return { first: Math.min(first, TOT - cash), mid: TOT - cash - Math.min(first, TOT - cash), cash }; };
    $('vzMoney').innerHTML = `<div></div><div class="btn-row"><button class="btn small amber" id="mtGo">Start the fraud</button><button class="btn small" id="mtCall" disabled>Call 1930 now</button><button class="btn small ghost" id="mtReset">Reset</button></div><div class="out" id="mtOut" aria-live="polite"></div>`;
    let m = 0, tm = null, called = false;
    const pic = $('vzMoney').firstChild;
    pic.innerHTML = wide(svg(800, 240, 'Money moves from the victim to one mule account, then to three more, then to cash', '<g></g>'));
    const box = (x, y, a, b, on, frozen) => `<rect x="${x - 58}" y="${y - 24}" width="116" height="48" rx="9" fill="${frozen ? '#dff1fb' : on ? '#fff4dc' : '#fff'}" stroke="${frozen ? '#2a7fb8' : on ? A : L}" stroke-width="2.5"/>${t(x, y - 5, a, { b: 1, z: 13 })}${t(x, y + 13, b, { z: 13 })}`;
    const draw = () => {
      const s = state(m), fr = called;
      pic.querySelector('svg').innerHTML = `${person(70, 95, { c: V, sad: 1 })}${t(70, 168, 'Victim', { b: 1, z: 13 })}${arrow(105, 110, 160, 110, m ? R : L)}${box(225, 110, 'Mule account 1', inr(m ? s.first : 0), s.first > 0 && m, fr && s.first > 0)}
        ${[45, 110, 175].map((y, i) => arrow(286, 110, 372, y, m > 20 ? R : L) + box(435, y, 'Account ' + (i + 2), inr(s.mid / 3), s.mid > 0, fr && s.mid > 0) + arrow(496, y, 602, 110, m > 40 ? R : L)).join('')}
        ${thief(660, 85)}${t(660, 160, 'Cash: ' + inr(s.cash), { b: 1, z: 14, c: '#a32626' })}<rect x="705" y="10" width="86" height="34" rx="8" fill="${N}"/>${t(748, 33, m + ' min', { c: '#fff', b: 1, z: 16 })}
        <rect x="160" y="214" width="560" height="10" rx="5" fill="#e6ebf1"/><rect x="160" y="214" width="${560 * m / 120}" height="10" rx="5" fill="${called ? '#2a7fb8' : R}"/>`;
      // On phones the picture is wider than the screen: follow the money
      const w = pic.firstChild; w.scrollLeft = (w.scrollWidth - w.clientWidth) * Math.min(1, m / 60);
    };
    const say2 = (h, c = '') => { $('mtOut').className = 'out ' + c; $('mtOut').innerHTML = h; };
    const reset = () => { clearInterval(tm); tm = null; m = 0; called = false; $('mtGo').disabled = false; $('mtCall').disabled = true; draw(); say2('Asha has just been cheated of <strong>₹1,00,000</strong>. Press <strong>Start the fraud</strong>. When you think she has noticed it, press <strong>Call 1930 now</strong>.'); };
    $('mtGo').onclick = () => {
      $('mtGo').disabled = true; $('mtCall').disabled = false; say2('The money is moving. Watch the clock.');
      m = 5; draw();
      tm = setInterval(() => { m += 5; draw(); if (m >= 120) { clearInterval(tm); $('mtCall').disabled = true; say2('<strong>Too late.</strong> After two hours all ₹1,00,000 has left as cash. Reporting is still necessary: police may trace the people. Press Reset and call earlier.', 'bad'); } }, 700);
    };
    $('mtCall').onclick = () => { clearInterval(tm); called = true; $('mtCall').disabled = true; const s = state(m), keep = TOT - s.cash; draw(); say2(`<strong>Reported after ${m} minutes.</strong> Money still in the accounts that can be blocked: <strong>${inr(keep)}</strong>. Already gone: ${inr(s.cash)}. ${s.cash ? 'Reset and try calling earlier.' : 'She acted before any cash was taken out.'}`, s.cash ? '' : 'ok'); };
    $('mtReset').onclick = reset; reset();
  }

  /* ---------- 8. AI sorting messages (simulators page) ---------- */
  if ($('vzSort')) {
    const go = (y, c, b, n, s) => `<g opacity="0">${env(0, 0, c)}${t(0, -20, n, { z: 12, b: 1 })}<animateMotion dur="12s" begin="${b}s" repeatCount="indefinite" calcMode="linear" keyTimes="0;.2;.3;.5;1" keyPoints="0;.5;.5;1;1" path="M150 125 L400 125 L650 ${y}"/><animate attributeName="opacity" dur="12s" begin="${b}s" repeatCount="indefinite" calcMode="discrete" keyTimes="0;.52" values="1;0"/></g><g opacity="0">${t(400, 62, 'Score: ' + s, { b: 1, z: 17, c: '#fff' })}<animate attributeName="opacity" dur="12s" begin="${b}s" repeatCount="indefinite" calcMode="discrete" keyTimes="0;.2;.31" values="0;1;0"/></g>`;
    const bin = (y, h, sub, c) => `<rect x="655" y="${y - 28}" width="135" height="56" rx="9" fill="#fff" stroke="${c}" stroke-width="3"/>${t(722, y - 3, h, { b: 1, z: 14, c })}${t(722, y + 15, sub, { z: 11.5 })}`;
    $('vzSort').innerHTML = wide(svg(800, 250, 'Messages reach an AI model, receive a score and go to the inbox, to a human checker or to the blocked folder', `<rect x="14" y="85" width="130" height="80" rx="9" fill="#fff" stroke="${L}" stroke-width="2.5"/>${t(79, 121, 'New messages', { b: 1, z: 14 })}${t(79, 140, 'arrive', { z: 12 })}<path d="M150 125 H330 M470 125 L650 45 M470 125 H650 M470 125 L650 205" stroke="${L}" stroke-width="3" fill="none" stroke-dasharray="6 6"/><rect x="320" y="35" width="160" height="40" rx="8" fill="${N}"/><rect x="330" y="82" width="140" height="86" rx="12" fill="#eeebfb" stroke="${V}" stroke-width="3"/>${t(400, 187, 'AI model', { b: 1, z: 15, c: '#3d2fa0' })}${t(400, 205, 'counts risky patterns', { z: 12 })}${bin(45, 'Inbox', 'score below 30', '#1d6b3d')}${bin(125, 'Human check', 'score 30 to 80', '#8a5200')}${bin(205, 'Blocked', 'score above 80', '#a32626')}${go(45, '#c9ecd5', 0, 'Class at 10', 5)}${go(205, '#f8caca', 4, 'Send OTP now!', 96)}${go(125, '#ffe3ad', 8, 'Pay this bill', 55)}`));
  }

  /* ---------- 9. Comic strips for the nine cases ---------- */
  const C = {
    'digital-arrest': [
      [phone(75, 88, `<g transform="translate(0 -15) scale(.75)">${person(0, 0, { cap: 1, c: '#8a6a3a' })}</g>${t(0, 45, 'VIDEO CALL', { z: 9, b: 1 })}`, { k: 'ring' }) + say(122, 14, 112, ['"You are under', 'digital arrest!"'], { l: R, b: 1 }) + person(180, 105, { c: V, sad: 1 }), 'A "police officer" on video frightens the victim.'],
      [person(45, 80, { c: V, sad: 1 }) + coin(105, 60, 'coins') + arrow(80, 95, 160, 95, R) + thief(200, 75) + say(50, 135, 140, ['"Secret safe account"'], { l: R }), 'Money is moved "for checking".'],
      [person(60, 80, { c: V }) + phone(130, 88, t(0, -5, '1930', { b: 1, z: 20, c: '#1d6b3d' })) + tick(200, 60) + t(200, 100, 'Hang up'), 'No agency arrests by video. Hang up and call 1930.']],
    kyc: [
      [phone(70, 88, `<g transform="translate(-32 -40)">${say(0, 0, 64, ['Account', 'blocked', 'TODAY'], { l: R, c: '#a32626' })}</g>`, { k: 'ring' }) + person(175, 85, { c: '#a34a7a', h: '#8d8d8d', sad: 1 }), 'An SMS gives a same-day deadline.'],
      [`<rect x="12" y="20" width="128" height="120" rx="7" fill="#fff" stroke="${R}" stroke-width="2.5"/>${t(76, 38, 'kyc-check.example', { z: 11, b: 1, c: '#a32626' })}${['User ID', 'Password', 'OTP'].map((s, i) => `<rect x="26" y="${50 + i * 28}" width="100" height="20" rx="4" fill="#e6ebf1"/>${t(76, 64 + i * 28, s)}`).join('')}` + arrow(142, 85, 172, 85, R) + thief(206, 75, .95), 'A copied page collects the password and OTP.'],
      [phone(75, 88, `${t(0, -20, 'Bank app', { b: 1 })}<rect x="-26" y="0" width="52" height="20" rx="5" fill="${G}"/>${t(0, 14, 'KYC: OK', { c: '#fff', z: 10, b: 1 })}`) + tick(150, 50) + person(190, 95, { c: '#a34a7a', h: '#8d8d8d' }), 'Open the bank\'s own app. Do not use the link.']],
    upi: [
      [thief(55, 80) + say(88, 14, 142, ['"Enter your PIN to', 'RECEIVE ₹3,000"'], { l: R, b: 1 }) + person(185, 95, { c: T }), 'The "buyer" explains it wrongly.'],
      [phone(70, 88, `${t(0, -34, 'PAY', { b: 1, z: 15, c: '#a32626' })}${t(0, -14, '₹3,000', { b: 1, z: 14 })}${t(0, 12, 'PIN  ••••', { z: 12 })}`) + coin(135, 70, 'coins') + arrow(118, 95, 165, 95, R) + thief(203, 75, .95), 'The screen says PAY. The money goes out.'],
      [say(20, 25, 200, ['PIN = money goes OUT', 'No PIN is needed to receive'], { f: '#e2f5e9', l: G, b: 1 }) + person(90, 112, { c: T, s: .9 }) + tick(155, 115), 'Read the word on the screen first.']],
    investment: [
      [say(12, 14, 150, ['Riya: I made ₹40,000!'], { f: '#e2f5e9' }) + say(40, 48, 150, ['Dev: Best teacher!'], { f: '#e2f5e9' }) + say(12, 82, 150, ['Expert: Join today'], { f: '#fff4dc' }) + thief(205, 105, .75) + t(100, 140, 'All written by one person', { b: 1, c: '#a32626' }), 'Fake members praise a fake expert.'],
      [`<path d="M25 140 V25 M25 140 H215" stroke="${N}" stroke-width="2.5"/><path class="drawline" pathLength="100" d="M25 130 L70 108 L105 112 L150 65 L205 30" fill="none" stroke="${G}" stroke-width="4"/>${t(105, 32, 'Your profit: +210%', { b: 1, c: '#1d6b3d' })}` + say(88, 88, 140, ['Pay 20% "tax" first'], { l: R, c: '#a32626', b: 1 }), 'The profit is a drawing. The "tax" is real money.'],
      [`<rect x="25" y="25" width="140" height="105" rx="8" fill="#fff" stroke="${N}" stroke-width="2.5"/>${t(95, 48, 'SEBI website', { b: 1, z: 13 })}${t(95, 74, 'Registered broker?', {})}${t(95, 104, 'NOT FOUND', { b: 1, z: 15, c: '#a32626' })}` + cross(195, 78), 'Check the registration before paying.']],
    recruitment: [
      [phone(70, 88, `${t(0, -34, 'Data entry', { b: 1 })}${t(0, -12, '₹90,000', { b: 1, z: 14, c: '#1d6b3d' })}${t(0, 8, 'per month', { z: 10 })}${t(0, 32, 'Chat only', { z: 10 })}`) + person(180, 85, { c: T }) + say(132, 12, 98, ['"Easy money!"']), 'High pay, low skill, interview by chat.'],
      [`<g class="fly"><path d="M20 45 l42 -8 l10 -14 h7 l-4 13 l22 -3 q10 0 8 5 l-26 8 l-12 18 h-7 l5 -16 l-30 5 z" fill="${N}"/></g><rect x="120" y="70" width="105" height="70" fill="#dbe1e8"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${120 + i * 17.5} 58 V140" stroke="${N}" stroke-width="3"/>`).join('')}<path d="M116 72 H230" stroke="${N}" stroke-width="3"/>` + person(172, 98, { s: .75, sad: 1, c: T }) + t(65, 130, 'Passport taken', { b: 1, c: '#a32626' }), 'Workers are held and forced to cheat others.'],
      [`<rect x="25" y="25" width="140" height="105" rx="8" fill="#fff" stroke="${G}" stroke-width="2.5"/>${t(95, 48, 'eMigrate portal', { b: 1, z: 13 })}${t(95, 74, 'Registered agent?')}${t(95, 96, 'Correct work visa?')}` + tick(195, 78), 'Check the agent and the visa before travel.']],
    scholarship: [
      [env(70, 60, '#fff4dc', 'floaty') + say(18, 88, 105, ['₹60,000 award!', 'You are selected'], { b: 1 }) + person(180, 85, { c: V }) + say(130, 10, 100, ['"I never applied…"']), 'Selected without applying: the first sign.'],
      [person(45, 80, { c: V }) + coin(105, 62, 'coins') + t(115, 38, '₹1,499 by 6 pm', { b: 1, c: '#a32626' }) + arrow(80, 95, 160, 95, R) + thief(200, 75), 'A small "fee" is the real aim.'],
      [`<rect x="25" y="25" width="150" height="105" rx="8" fill="#fff" stroke="${G}" stroke-width="2.5"/>${t(100, 48, 'scholarships.gov.in', { b: 1 })}${t(100, 76, 'or your college office')}${t(100, 108, 'Fee to receive? NO', { b: 1, c: '#a32626' })}` + tick(203, 78), 'A real scholarship does not ask for a fee.']],
    loan: [
      [t(70, 24, 'Loan: ₹5,000', { b: 1, z: 13 }) + `<rect x="40" y="73" width="60" height="67" fill="${T}"/><rect x="40" y="35" width="60" height="38" fill="${R}" class="blink d0"/>${t(70, 58, '₹1,800', { c: '#fff', b: 1 })}${t(70, 110, '₹3,200', { c: '#fff', b: 1 })}${t(165, 58, 'hidden charges', { c: '#a32626', b: 1 })}${t(165, 110, 'money received')}`, 'He gets ₹3,200 but must repay ₹5,000.'],
      [phone(65, 88, `${t(0, -30, 'Contacts', { b: 1 })}${[0, 1, 2].map((i) => `<circle cx="-20" cy="${-8 + i * 20}" r="6" fill="${[V, A, T][i]}"/><rect x="-8" y="${-11 + i * 20}" width="34" height="6" rx="3" fill="#b9c4d0"/>`).join('')}`) + arrow(110, 85, 160, 85, R) + thief(200, 75) + say(98, 138, 135, ['"Pay or we message all"'], { l: R, c: '#a32626' }), 'The app copies contacts and threatens him.'],
      [phone(70, 88, `${t(0, -34, 'Allow contacts?', { z: 9.5 })}<rect x="-28" y="-20" width="56" height="20" rx="5" fill="${G}"/>${t(0, -6, "Don't allow", { c: '#fff', z: 9.5, b: 1 })}<rect x="-28" y="8" width="56" height="20" rx="5" fill="#e6ebf1"/>${t(0, 22, 'Allow', { z: 9.5 })}`) + tick(160, 50) + t(172, 95, 'Check the RBI list') + t(172, 112, 'Save evidence'), 'Refuse the permission. Do not pay under threat.']],
    'ai-voice': [
      [phone(60, 88, `<g transform="translate(0 -18) scale(.7)">${person(0, 0, { c: A })}</g>${t(0, 44, 'Public video', { z: 9 })}`) + arrow(104, 88, 138, 88) + voice(180, 70, V) + t(182, 112, 'AI copies', { b: 1 }) + t(182, 127, 'the voice', { b: 1 }), 'AI learns a voice from public videos.'],
      [thief(45, 85, .9) + voice(110, 85, R) + person(195, 90, { c: N, h: '#777', sad: 1 }) + say(48, 12, 145, ['"Papa, accident! Send', '₹50,000 now!"'], { l: R, b: 1 }), 'The father hears his "daughter".'],
      [person(45, 85, { c: N, h: '#777' }) + arrow(80, 92, 160, 92, G) + person(195, 85, { c: A }) + say(62, 18, 120, ['"What is our', 'safe word?"'], { l: G, b: 1 }) + tick(120, 122, .8), 'He calls her usual number and asks for the word.']],
    deepfake: [
      [`<rect x="15" y="15" width="210" height="125" rx="8" fill="${N}"/>${[[22, 22], [122, 22], [22, 80], [122, 80]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="96" height="53" rx="4" fill="${i === 3 ? '#dff1fb' : '#f3dede'}"/><g transform="translate(${x + 26} ${y + 20}) scale(.6)">${person(0, 0, { c: [V, T, A, G][i], k: i === 3 ? '' : 'glitch' })}</g>${t(x + 68, y + 30, i === 3 ? 'Employee' : 'FAKE', { z: 10, b: 1, c: i === 3 ? '#1b2430' : '#a32626' })}`).join('')}`, 'Everyone else on the call is artificial.'],
      [person(40, 85, { c: G }) + [0, 1, 2].map((i) => coin(88 + i * 22, 62, 'coins d' + i, .85)).join('') + arrow(75, 98, 160, 98, R) + thief(200, 80) + t(120, 153, '15 transfers, 5 accounts', { b: 1, c: '#a32626' }), 'About US$25 million leaves the firm.'],
      [person(50, 80, { c: G }) + person(110, 80, { c: V }) + t(80, 150, 'Two people approve', { b: 1 }) + phone(180, 80, `${t(0, -5, 'Call back', { b: 1 })}${t(0, 12, 'known number', { z: 9 })}`) + tick(218, 25, .8), 'A second person and a call-back stop it.']]
  };
  const label = ['The hook', 'The trick', 'How to stop it'];
  Object.keys(C).forEach((id) => {
    const sec = $(id); if (!sec) return;
    const d = document.createElement('div'); d.className = 'comic';
    d.innerHTML = C[id].map(([body, cap], i) => `<figure class="c${i}">${svg(240, 165, cap, body, 'pic')}<figcaption><strong>${i + 1}. ${label[i]}</strong>${cap}</figcaption></figure>`).join('');
    sec.querySelector('.section-head').after(d);
    if ('IntersectionObserver' in window) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { d.classList.add('play'); o.disconnect(); } }, { threshold: .3 }).observe(d);
  });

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
})();
