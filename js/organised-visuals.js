// Pictures and animations for Session 10. Loaded before organised-crime.js, which sends "ov:" events when a slider or button changes.
(function () {
  const { $, N, T, A, R, G, V, L, t, at, person, thief, phone, coin, say, tick, cross, arrow, waves, svg, wide, picturePlayer, cards, comic, still } = SCENE;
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

  const leader = thief(80, 21, .5) + arrow(62, 44, 36, 60) + arrow(80, 49, 80, 63) + arrow(98, 44, 124, 60) + [28, 80, 132].map((x) => thief(x, 78, .42)).join('');
  const tint = (id, cols) => [...$(id).children].forEach((f, i) => { const [line, back] = { ok: [G, '#edf8f1'], mid: [A, '#fff8ea'], bad: [R, '#fdf1f1'] }[cols[i]]; f.style.borderTopColor = line; f.querySelector('.pic').style.background = back; });

  /* ---------- Recap ---------- */
  cards('ovRecap', [
    [person(52, 45, { c: N }) + box(88, 24, 60, 62, N) + t(118, 42, 'Accounts', { z: 10, b: 1 }) + t(118, 59, '₹5,00,000', { z: 10, c: '#7a8696' }) + '<path d="M93 55 H143" stroke="#d64545" stroke-width="2"/>' + t(118, 77, '₹2,00,000', { z: 10, b: 1, c: RD }), 'White collar crime', '<b>Who?</b> A trusted person misuses the job.'],
    [[28, 56, 84].map((x, i) => person(x, 38, { s: .55, c: [V, T, A][i] })).join('') + move(coin(56, 82, '', .8), 56, 0) + bank(128, 48, .6, 'FAKE'), 'Economic offence', '<b>What is harmed?</b> The public\'s savings.'],
    [leader, 'Organised crime (today)', '<b>How is it run?</b> By a group, again and again.']
  ]);

  /* ---------- 2. Organised crime ---------- */
  comic('ovGang', [
    [person(60, 78, { c: V }) + at(118, 112, 1, `<ellipse rx="26" ry="8" fill="#fff" stroke="${N}" stroke-width="2"/><path d="M-14 -4 q14 -16 28 0" fill="${A}"/>`) + thief(192, 78, .9) + t(60, 152, 'One cook, one dinner') + t(188, 152, 'One pickpocket', { b: 1 }), '1. One person, one time', 'A home dinner. A pickpocket works in the same way: alone and unplanned.'],
    [[['Manager', N], ['Cook', T], ['Driver', A], ['Waiter', V]].map(([n, c], i) => person(33 + i * 58, 82, { c, s: .85, k: 'run d' + i % 3 }) + t(33 + i * 58, 146, n, { b: 1 })).join('') + say(50, 14, 140, ['Every weekend, for profit'], { l: A }), '2. The wedding caterer', 'Many roles, one plan, repeated work. This is a firm.'],
    [['Planner', 'Coder', 'Caller', 'Cashier'].map((n, i) => thief(33 + i * 58, 82, .85) + t(33 + i * 58, 146, n, { b: 1 })).join('') + move(coin(30, 32), 170), '3. The organised gang', 'The same structure as the caterer, but the product is crime.']
  ]);
  tint('ovGang', ['mid', 'ok', 'bad']);
  cards('ovSigns', [
    [leader, 'Group', 'Several people work together, with a leader or a network.'],
    [box(28, 14, 104, 82, N) + `<rect x="28" y="14" width="104" height="18" rx="6" fill="${N}"/>` + t(80, 27, 'Jan  Feb  Mar  Apr', { c: '#fff', z: 10 }) + [0, 1, 2, 3].map((i) => `<path class="blink d${i % 3}" d="M${40 + i * 23} 52 l13 13 m0 -13 l-13 13" stroke="${R}" stroke-width="4"/>`).join('') + t(80, 86, 'again and again', { b: 1 }), 'Continuity', 'The crime is repeated. It is not one sudden act.'],
    [[0, 1, 2, 3].map((i) => [...Array(i + 1)].map((_, k) => coin(32 + i * 32, 88 - k * 17, k === i ? 'floaty' : '', .9)).join('')).join(''), 'Gain', 'The main goal is money or another material benefit.'],
    [thief(36, 48, .8) + person(126, 48, { s: .8, c: A, sad: 1 }) + say(50, 6, 64, ['"Pay, or…"'], { l: R, c: RD }) + move(coin(104, 88, '', .8), -44), 'Pressure or corruption', 'Threats, violence or bribes protect the business.']
  ]);

  // Five workers of the gang; the one chosen in the demo is bright
  const drawSc = scene('ovChain', 200, '');
  const ST = [
    ['Planner', thief(0, 60) + say(-62, 8, 124, ['"Sell a false job"'], { l: R })],
    ['Data seller', thief(-26, 72, .8) + box(8, 34, 58, 76, N) + t(37, 50, 'Numbers', { z: 10, b: 1 }) + [0, 1, 2, 3].map((i) => t(37, 65 + i * 13, '98xxx…', { z: 10 })).join('')],
    ['Caller', thief(-38, 72, .8) + waves(-8, 66, R) + person(42, 72, { s: .8, c: V, sad: 1 }) + say(-66, 8, 132, ['"You got the job!"'], { l: R })],
    ['Mule', person(-34, 72, { s: .8, c: '#8a6a3a' }) + bank(36, 72, .75, 'MY ACCOUNT') + move(coin(-56, 28), 100)],
    ['Cash-out', atm(-28, 72, 1) + thief(36, 72, .8) + move(coin(-20, 118, '', .8), 46, -6)]
  ];
  on('sc', (i) => {
    drawSc(ST.map(([n, b], k) => `<g class="fade" transform="translate(${80 + k * 160} 0)" opacity="${k === i ? 1 : .3}">${k === i ? `<rect x="-77" y="2" width="154" height="170" rx="12" fill="#fff4dc" stroke="${A}" stroke-width="2.5"/>` : ''}${b}${t(0, 160, `${k + 1}. ${n}`, { b: 1, z: 13 })}</g>${k < 4 ? arrow(152 + k * 160, 187, 168 + k * 160, 187) : ''}`).join(''), `Five workers in the gang. Now showing: ${ST[i][0]}`);
    const w = $('ovChain').firstChild, s = w.firstChild; w.scrollLeft = (s.clientWidth / 5) * (i + .5) - w.clientWidth / 2;
  });

  // Market street: 20 drawn shops, each stands for 5 real shops
  const drawEx = scene('ovStreet', 235, '');
  const ORDER = [7, 13, 2, 18, 10, 5, 15, 0, 11, 8, 19, 3, 16, 6, 12, 1, 9, 17, 4, 14]; // order of closing: poorest first
  on('ex', (f) => {
    const shut = Math.round(f / 50), closed = new Set(ORDER.slice(0, shut));
    drawEx(`<path d="M0 104 H800 M0 206 H800" stroke="${L}" stroke-width="6"/>` + [...Array(20)].map((_, i) => {
      const x = 92 + (i % 10) * 69, y = i < 10 ? 60 : 162, c = closed.has(i);
      return `<g transform="translate(${x} ${y})"><rect x="-26" y="-20" width="52" height="60" fill="${c ? '#b7bfc9' : '#fff8ea'}" stroke="${c ? '#7a8696' : N}" stroke-width="2"/><path d="M-30 -20 h60 l-6 -16 h-48 z" fill="${c ? '#8d97a3' : [T, A, V, G][i % 4]}"/>${c ? `<path d="M-20 -8 H20 M-20 0 H20 M-20 8 H20" stroke="#7a8696" stroke-width="3"/>${t(0, 28, 'CLOSED', { z: 10, b: 1, c: '#39424e' })}` : person(0, 6, { s: .55, c: [T, A, V, G][i % 4], sad: f > 0 }) + (f ? move(coin(16, 32, '', .5), 10, 14, i % 5 * .4) : '')}</g>`;
    }).join('') + (f ? thief(30, 178, .62, 'run') : '') + t(400, 228, `Fee ${f ? '₹' + f.toLocaleString('en-IN') : 'zero'}: ${100 - shut * 5} shops open, ${shut * 5} closed. Each drawing stands for 5 shops.`, { z: 13, b: 1 }), `Market street with ${100 - shut * 5} shops open and ${shut * 5} closed`);
  });

  picturePlayer('ovCosmos', [
    [svg(320, 220, 'Criminals attack the bank computer system from outside', bank(235, 90, 1.5, 'Bank') + thief(60, 95, 1.1) + arrow(100, 100, 172, 100, R) + say(20, 14, 190, ['August 2018, Pune'], { b: 1 }) + t(160, 200, 'They attack the bank\'s systems, not the vault')), 'The attack begins', 'Nobody breaks a wall. Criminals attack the <strong>computer systems</strong> of the bank. <strong>Sign:</strong> a skilled group with a plan.'],
    [svg(320, 220, 'Three cloned bank cards, all copies of one card', [0, 1, 2].map((i) => `<g transform="translate(${50 + i * 55} ${24 + i * 50})"><rect width="110" height="66" rx="8" fill="${[T, V, A][i]}" stroke="#fff" stroke-width="2"/><rect y="12" width="110" height="11" fill="#16202b"/><rect x="10" y="33" width="18" height="13" rx="2" fill="#f7d774"/>${t(68, 43, i ? 'COPY' : 'REAL CARD', { c: i === 2 ? '#1b2430' : '#fff', b: 1 })}</g>`).join('')), 'Cards are cloned', 'A cloned card is a <strong>copy</strong> of somebody\'s card. Many copies are ready before the big day.'],
    [svg(320, 220, 'Cash comes out of ATMs in many countries at the same time', `<circle cx="160" cy="98" r="80" fill="#dff1fb" stroke="${T}" stroke-width="2"/><ellipse cx="160" cy="98" rx="36" ry="80" fill="none" stroke="#a9cfe0"/><path d="M80 98 H240 M92 58 H228 M92 138 H228" stroke="#a9cfe0"/>` + [[105, 65], [215, 60], [160, 105], [100, 140], [222, 138]].map(([x, y], i) => atm(x, y, .72, 'blink d' + i % 3)).join('') + t(160, 205, '28 countries, about ₹78 crore', { b: 1, z: 14 })), 'Cash-out across the world', 'People take cash from ATMs in <strong>28 countries</strong>, and about ₹2.5 crore inside India. <strong>Sign:</strong> many workers, one timetable.'],
    [svg(320, 220, 'Money moves from the Pune bank to a bank in Hong Kong', bank(65, 90, 1.1, 'Pune') + bank(255, 90, 1.1, 'Hong Kong') + arrow(110, 95, 208, 95, R) + move(coin(120, 70), 74) + move(coin(120, 70), 74, 0, 1.3) + t(160, 190, '₹13.92 crore', { b: 1, z: 15, c: RD })), 'One more transfer', 'Another <strong>₹13.92 crore</strong> goes to a bank in Hong Kong. In two days the total is about <strong>₹94 crore</strong>.'],
    [svg(320, 220, 'A court building and the figure eleven convicted', at(160, 80, 2, `<path d="M-40 -12 L0 -32 L40 -12 z" fill="${N}"/>${[-30, -10, 10, 30].map((k) => `<rect x="${k - 4}" y="-12" width="8" height="34" fill="#8a6a3a"/>`).join('')}<rect x="-42" y="22" width="84" height="7" fill="${N}"/>`) + t(160, 172, 'April 2023', { z: 13 }) + t(160, 196, '11 people convicted', { b: 1, z: 16 })), 'The court', 'Almost five years later a Pune court convicts <strong>11 people</strong>. <strong>Compare:</strong> two days to steal, years to get justice.']
  ], 6500);

  // 100 alarms: about 4 are real mules
  let open = false;
  const drawAi = scene('ovAlarm', 205, '');
  const MULE = [17, 42, 68, 91];
  const paintAi = () => {
    drawAi([...Array(100)].map((_, i) => {
      const m = open && MULE.includes(i), x = 28 + (i % 20) * 39, y = 20 + Math.floor(i / 20) * 34;
      return `<g transform="translate(${x} ${y})"><g class="${m ? 'pop' : ''}">${m ? `<circle cy="3" r="16" fill="#fde8e8" stroke="${R}" stroke-width="2.5"/>` : ''}<circle cy="-4" r="5" fill="${m ? R : open ? '#8fbfa2' : A}"/><path d="M-8 12 q0 -11 8 -11 q8 0 8 11 z" fill="${m ? R : open ? '#8fbfa2' : A}"/></g></g>`;
    }).join('') + t(400, 196, open ? 'About 4 are mules (circled in red). About 96 are honest customers.' : '100 accounts flagged by the AI. All look the same.', { z: 14, b: 1 }), open ? '100 flagged accounts: 4 are mules, 96 are honest' : '100 flagged accounts');
    $('ovAlarmBtn').textContent = open ? 'Hide the answer' : 'Show who is really a mule ▶';
  };
  $('ovAlarmBtn').onclick = () => { open = !open; paintAi(); }; paintAi();

  /* ---------- 3. Terrorism ---------- */
  // One shout, and the fear travels seat by seat
  const drawCin = scene('ovCinema', 245, '');
  const SEATS = [...Array(60)].map((_, i) => { const c = i % 15, r = Math.floor(i / 15); return { x: 64 + c * 48, y: 92 + r * 34, d: Math.max(Math.abs(c - 7), r * 1.6) }; });
  let wave = -1, tm = null;
  const paintCin = () => {
    const run = SEATS.filter((s) => s.d <= wave).length;
    drawCin(`<rect x="200" y="6" width="400" height="44" rx="4" fill="${wave < 0 ? '#dff1fb' : '#f3f3f3'}" stroke="${N}" stroke-width="3"/>${t(400, 33, wave < 0 ? 'The film is running' : 'There is no fire', { z: 15, b: 1 })}` + SEATS.map((s) => { const f = s.d <= wave; return at(s.x, s.y, 1, `<rect x="-14" y="2" width="28" height="19" rx="5" fill="#b9c4d0"/><path d="M-10 18 q0 -15 10 -15 q10 0 10 15 z" fill="${f ? R : T}"/><circle cy="-4" r="8" fill="#c98f65"/>${f ? '<circle cy="-1" r="2.6" fill="#5a2f1c"/>' : '<path d="M-3 -2 q3 3 6 0" fill="none" stroke="#5a2f1c" stroke-width="1.4"/>'}`, f ? 'run' : ''); }).join('') + (wave >= 0 ? say(370, 51, 60, ['"FIRE!"'], { l: R, b: 1, c: RD }) : '') + t(400, 236, wave < 0 ? '60 calm people' : `1 person shouted. ${run} of 60 people are now afraid.`, { z: 14, b: 1 }), wave < 0 ? 'A calm cinema audience' : `Fear has reached ${run} of 60 people`);
  };
  const cinReset = () => { clearInterval(tm); wave = -1; paintCin(); $('ovCinemaBtn').textContent = 'Someone shouts "Fire!"'; };
  $('ovCinemaBtn').onclick = () => {
    if (wave >= 0) return cinReset();
    $('ovCinemaBtn').textContent = 'Start again';
    if (still()) { wave = 7; return paintCin(); }
    wave = 0; paintCin();
    tm = setInterval(() => { wave++; paintCin(); if (wave >= 7) clearInterval(tm); }, 550);
  };
  cinReset();

  cards('ovGoal', [
    [thief(48, 50, .85) + [0, 1, 2].map((i) => coin(112, 88 - i * 18, i === 2 ? 'floaty' : '', .9)).join('') + say(70, 8, 84, ['"Stay quiet"']), 'Organised crime', 'Wants <b>money</b>. Attention is bad for business.'],
    [at(36, 56, 1, `<path d="M-12 -10 h14 l26 -16 v52 l-26 -16 h-14 z" fill="${R}"/><rect x="-10" y="10" width="9" height="18" fill="${RD}"/>`) + waves(68, 56, R) + [112, 138].map((x, i) => person(x, 52, { s: .55, sad: 1, c: [V, T][i] })).join('') + t(124, 100, 'FEAR', { b: 1, c: RD }), 'Terrorism', 'Wants <b>fear and attention</b> to force a political change.'],
    [`<circle cx="60" cy="50" r="38" fill="${A}" opacity=".55"/><circle cx="100" cy="50" r="38" fill="${R}" opacity=".45"/>` + t(42, 54, 'Money', { b: 1 }) + t(120, 54, 'Fear', { b: 1 }) + coin(80, 50, 'pop', .8) + t(80, 102, 'smuggling pays for attacks', { z: 10.5 }), 'Sometimes they meet', 'Crime can raise money for terror. Ask: what is the <b>main goal</b>?']
  ]);

  $('ovFlow').innerHTML = wide(svg(800, 290, 'Money laundering turns dirty money into money that looks clean. Terror financing takes money, sometimes from a legal source, to a violent purpose.', [
    ['Money laundering: hide where it CAME FROM', 12, RD, 'Crime', 'dirty money', 'Looks clean', 'house, shop, shares', R, G],
    ['Terror financing: hide where it is GOING', 156, RD, 'Any source', 'even a legal donation', 'Terror', 'weapons, travel', G, R]
  ].map(([h, y, c, a, a2, z, z2, c1, c2], k) => t(12, y + 12, h, { a: 'start', b: 1, z: 15 }) + box(12, y + 26, 170, 76, c1, { f: c1 === R ? '#fde8e8' : '#e2f5e9' }) + t(97, y + 60, a, { b: 1, z: 16 }) + t(97, y + 82, a2, { z: 12 }) + arrow(190, y + 64, 300, y + 64) + move(coin(205, y + 44), 74) +
    [0, 1, 2].map((i) => bank(345 + i * 55, y + 54, .62, '')).join('') + t(400, y + 98, 'many accounts and names', { z: 12 }) + arrow(496, y + 64, 608, y + 64) + move(coin(512, y + 44), 74, 0, 1.2) +
    box(618, y + 26, 170, 76, c2, { f: c2 === R ? '#fde8e8' : '#e2f5e9' }) + t(703, y + 60, z, { b: 1, z: 16 }) + t(703, y + 82, z2, { z: 12 }) + t(k ? 703 : 97, y + 120, '▲ the crime is here', { b: 1, c: RD, z: 12 })).join('')));

  const hill = (n, sad) => `<path d="M0 150 L70 60 L130 120 L210 40 L320 150 z" fill="#b8d8c2"/><rect y="148" width="320" height="72" fill="#e7efe2"/>${[30, 250].map((x) => `<rect x="${x}" y="112" width="42" height="38" fill="#fff8ea" stroke="${N}"/><path d="M${x - 5} 112 l26 -20 l26 20 z" fill="${A}"/>${t(x + 21, 135, 'HOTEL', { z: 9, b: 1 })}`).join('')}${[...Array(10)].map((_, i) => i < n ? person(25 + i * 30, 170, { s: .48, c: [T, V, A, G][i % 4], sad }) : `<circle cx="${25 + i * 30}" cy="178" r="10" fill="none" stroke="#8595a5" stroke-dasharray="3 3"/>`).join('')}`;
  const inc = (s) => say(75, 6, 170, [s], { b: 1 });
  picturePlayer('ovTown', [
    [svg(320, 220, 'A hill town with ten visitors', hill(10) + inc('Income: ₹40 crore a month')), 'A normal month', 'Each drawn visitor stands for 10% of the usual number. Hotels, taxis and shops all earn.'],
    [svg(320, 220, 'Only two of ten visitors remain', hill(2, 1) + inc('Income: ₹8 crore a month')), 'Just after the attack', 'Visitors fall by <strong>80%</strong>. Most hotels are not damaged, but their rooms are empty. This is the work of <strong>fear</strong>.'],
    [svg(320, 220, 'Six of ten visitors have returned', hill(6) + inc('Income: ₹24 crore a month')), 'Six months later', 'The repairs may be finished, but some people are still afraid. The town is still losing <strong>₹16 crore a month</strong>.'],
    [svg(320, 220, 'All ten visitors have returned', hill(10) + inc('Income: ₹40 crore a month')), 'Twelve months later', 'Life is normal again. The total income that never came: ½ × 40 × 80% × 12 = <strong>₹192 crore</strong>. The direct damage was ₹15 crore. Test this with the sliders below.']
  ], 5500);

  // Two cities: the picture follows the choice made in the security game
  const drawCity = scene('ovCity', 215, '');
  drawCity([['City A', 130, T], ['City B', 670, V]].map(([n, x, c], k) => `<g transform="translate(${x} 0)">${[[-80, 60], [-42, 95], [0, 75], [38, 110]].map(([dx, h]) => `<rect x="${dx}" y="${165 - h}" width="34" height="${h}" fill="${c}" opacity=".85"/>${[0, 1, 2].map((r) => `<rect x="${dx + 7}" y="${173 - h + r * 16}" width="7" height="8" fill="#ffe9a8"/><rect x="${dx + 20}" y="${173 - h + r * 16}" width="7" height="8" fill="#ffe9a8"/>`).join('')}`).join('')}${t(0, 188, n, { b: 1, z: 15 })}<g class="fade" id="ovSh${k}" opacity="0"><path d="M-100 172 V110 A97 97 0 0 1 94 110 V172" fill="none" stroke="${G}" stroke-width="7"/><path d="M-3 60 l20 7 v16 q0 16 -20 25 q-20 -9 -20 -25 v-16 z" fill="${G}" stroke="#fff" stroke-width="2"/><path d="M-11 84 l6 7 l12 -14" fill="none" stroke="#fff" stroke-width="4"/></g></g>`).join('') + `<path d="M235 170 H565" stroke="${L}" stroke-width="6"/><g class="glide" id="ovAtt">${thief(400, 100)}</g><text id="ovCityT" x="400" y="207" text-anchor="middle" style="font-size:14px;font-weight:700;fill:#1b2430"></text>`);
  on('sg', ([a, b]) => {
    $('ovSh0').setAttribute('opacity', a); $('ovSh1').setAttribute('opacity', b);
    $('ovAtt').style.transform = `translateX(${a === b ? 0 : a ? 130 : -130}px)`;
    const m = a === b ? (a ? 'Both protected: no easier target, but the highest total bill' : 'No protection: both cities carry the same risk') : `The attacker moves towards City ${a ? 'B' : 'A'}, the easier target`;
    $('ovCityT').textContent = m; $('ovCity').querySelector('svg').setAttribute('aria-label', m);
  });

  /* ---------- 4. Media ---------- */
  comic('ovRumour', [
    [phone(60, 84, t(0, -4, 'STOLEN', { b: 1, c: RD }), { k: 'ring' }) + person(165, 85, { c: T, sad: 1 }) + say(112, 12, 116, ['"My phone is gone"']), '1. The fact', 'One phone is stolen at 4 pm.'],
    [say(12, 10, 128, ['1 phone stolen']) + say(50, 44, 140, ['I heard 3 phones!'], { l: A }) + say(90, 78, 140, ['TEN phones gone!!'], { l: R, b: 1, c: RD }) + [36, 74].map((x, i) => person(x, 122, { s: .6, c: [V, A][i] })).join('') + waves(105, 140, R), '2. The story grows', 'Each person adds a little. Nobody checks.'],
    [person(120, 88, { c: V, sad: 1 }) + say(8, 14, 92, ['"It is him!"'], { l: R, c: RD }) + say(140, 14, 92, ['"Thief!"'], { l: R, c: RD }) + arrow(58, 42, 98, 74, R) + arrow(182, 42, 142, 74, R) + t(120, 158, 'No proof', { b: 1 }), '3. The harm', 'One student is punished by the group without proof.']
  ]);
  tint('ovRumour', ['ok', 'mid', 'bad']);

  $('ovEdit').innerHTML = wide(svg(800, 235, 'Advertisers pay the news site for attention. The harm falls on an innocent family outside this exchange.',
    box(20, 20, 520, 150, N, { f: '#f6fafc' }) + t(280, 40, 'Inside the market: everybody here gains', { b: 1, z: 14 }) +
    person(85, 85, { c: V }) + t(85, 160, 'Reader: gives time', { z: 12 }) + tv(280, 98, 1, t(0, -6, 'SHOCKING!', { b: 1, c: RD, z: 13 }) + t(0, 10, 'Click now', { z: 10 })) + t(280, 160, 'News site: gets clicks', { z: 12 }) + person(458, 85, { c: A }) + t(458, 160, 'Advertiser: pays money', { z: 12 }) +
    arrow(120, 98, 224, 98) + move(`<circle cx="130" cy="80" r="9" fill="#fff" stroke="${N}" stroke-width="2"/><path d="M130 80 v-5 M130 80 h4" stroke="${N}" stroke-width="2"/>`, 70) + arrow(422, 98, 336, 98) + move(coin(412, 78), -60) +
    `<path class="dashed" d="M280 172 V205 H640" fill="none" stroke="${R}" stroke-width="3"/><path d="M632 198 l9 7 l-9 7" fill="none" stroke="${R}" stroke-width="3"/>` + t(450, 225, 'harm that nobody in the market pays for', { b: 1, c: RD, z: 13 }) +
    box(650, 40, 135, 185, R, { f: '#fdf1f1' }) + t(717, 60, 'Outside', { b: 1, z: 14 }) + person(692, 108, { s: .8, c: T, sad: 1 }) + person(744, 108, { s: .8, c: G, sad: 1, h: '#777' }) + t(717, 178, 'Innocent family', { b: 1, z: 13 }) + t(717, 198, 'loses its good name', { z: 12 })));

  const drawLive = scene('ovLive', 235, '');
  const live = (r) => {
    drawLive(person(70, 85, { c: '#8a6a3a', cap: 1 }) + t(70, 158, 'Security forces', { b: 1, z: 13 }) + arrow(110, 95, 175, 95, r ? L : '#7a8696') + camera(220, 85, 1.2) + t(220, 158, 'Live camera', { b: 1, z: 13 }) + arrow(262, 95, 335, 95, r ? L : '#7a8696') +
      tv(400, 90, 1.15, r ? at(0, 4, .5, person(0, 0, { cap: 1, c: '#8a6a3a' }).replace('scale(1)', 'scale(.8)')) + t(0, -14, 'BRIEFING', { b: 1, z: 11 }) : t(0, -8, '● LIVE', { b: 1, c: RD, z: 13 }) + t(0, 10, 'Forces moving', { z: 10 })) + t(400, 158, 'Television', { b: 1, z: 13 }) +
      arrow(462, 75, 590, 45, G) + person(640, 42, { s: .7, c: V }) + t(715, 50, 'Public', { b: 1, z: 13 }) + arrow(462, 105, 590, 140, r ? L : R) + thief(640, 128, .7) + t(728, 132, 'People helping', { b: 1, z: 12 }) + t(728, 148, 'the attackers', { b: 1, z: 12 }) +
      (r ? cross(300, 95) + cross(526, 122) + `<path class="dashed" d="M70 170 V188 H400 V166" fill="none" stroke="${G}" stroke-width="3"/>` + t(235, 182, 'periodic briefing by one officer', { z: 12, b: 1, c: GD }) : move(`<circle cx="125" cy="95" r="7" fill="${R}"/>`, 45) + move(`<circle cx="275" cy="95" r="7" fill="${R}"/>`, 50, 0, .5) + move(`<circle cx="472" cy="108" r="7" fill="${R}"/>`, 105, 29, 1)) +
      t(400, 222, r ? 'With the 2015 rule: the public still gets news, but not live positions' : 'Live coverage: the same picture reaches everybody, including the wrong people', { b: 1, z: 14 }), r ? 'With the 2015 rule, channels carry only an officer\'s briefing' : 'Live pictures of the forces reach the public and also people helping the attackers');
    [...$('ovLiveBtns').children].forEach((b, i) => { b.classList.toggle('active', i === r); b.setAttribute('aria-pressed', i === r); });
  };
  $('ovLiveBtns').innerHTML = '<button type="button">Live coverage</button><button type="button">With the 2015 rule</button>';
  [...$('ovLiveBtns').children].forEach((b, i) => { b.onclick = () => live(i); }); live(0);

  $('ovFwd').innerHTML = wide(svg(800, 200, 'A message passes three gates before it is forwarded: Who said it, What is the proof, Who could be harmed. One bad answer means stop.',
    phone(50, 84, `${t(0, -20, 'Shocking', { b: 1, c: RD })}${t(0, -4, 'video!', { b: 1, c: RD })}${t(0, 26, 'Forward?', { z: 10 })}`, { k: 'ring' }) +
    [['Who said it?', 'a named source'], ['What is the proof?', 'a second source'], ['Who could be harmed?', 'nobody']].map(([a, b], i) => { const x = 215 + i * 185; return arrow(x - (i ? 104 : 118), 70, x - 82, 70) + box(x - 78, 32, 156, 76, A, { f: '#fff4dc', r: 12 }) + t(x, 64, a, { b: 1, z: 13 }) + t(x, 86, '✓ ' + b, { z: 12, c: GD }) + arrow(x, 112, x, 146, R) + t(x, 166, 'Not sure', { z: 12, c: RD, b: 1 }); }).join('') +
    arrow(668, 70, 710, 70, G) + tick(735, 70, 1.3) + t(735, 112, 'Forward', { b: 1, z: 14, c: GD }) + move(`<circle cx="100" cy="70" r="7" fill="${A}"/>`, 600) + `<rect x="145" y="174" width="510" height="24" rx="12" fill="${R}"/>` + t(400, 190, 'STOP: do not forward', { b: 1, c: '#fff', z: 13 })));
})();
