// Pictures and animations for Session 11. Load before attack-families.js, which sends "ov:" events when a control changes.
// Card pictures are also used on the study notes page, so every picture checks that its place exists.
(function () {
  const { $, N, T, A, R, G, V, L, t, at, person, thief, phone, coin, say, tick, cross, env, arrow, waves, svg, wide, picturePlayer, cards, still, RD, GD, on, move, box, bank, tv, scene } = SCENE;
  const num = (n) => Math.round(n).toLocaleString('en-IN');
  const shop = (x, y, s, c = T) => at(x, y, s, `<rect x="-30" y="-20" width="60" height="52" fill="#fff8ea" stroke="${N}" stroke-width="2"/><path d="M-35 -20 h70 l-7 -16 h-56 z" fill="${c}"/><rect x="-8" y="2" width="18" height="30" fill="#8a6a3a"/>`);
  const pc = (x, y, s, body, c = N) => at(x, y, s, `<rect x="-46" y="-34" width="92" height="62" rx="5" fill="${c}"/><rect x="-40" y="-28" width="80" height="50" fill="#eaf1f6"/>${body}<rect x="-10" y="28" width="20" height="8" fill="${c}"/><rect x="-26" y="36" width="52" height="5" rx="2" fill="${c}"/>`);
  const lock = (x, y, s, c = A) => at(x, y, s, `<path d="M-9 -4 v-8 q0 -10 9 -10 q9 0 9 10 v8" fill="none" stroke="${N}" stroke-width="4"/><rect x="-14" y="-5" width="28" height="22" rx="4" fill="${c}" stroke="${N}" stroke-width="2"/><circle cy="4" r="3" fill="${N}"/>`);

  /* ---------- Five families, hats, phishing types ---------- */
  cards('avShop', [
    [shop(104, 58, 1) + thief(38, 58, .6, 'run') + arrow(58, 74, 92, 74, R), '1. Break in', 'Hacking and cracking'],
    [shop(122, 58, .9) + [18, 40, 62, 84].map((x, i) => person(x, 62, { s: .5, c: '#7a8696', k: 'run d' + i % 3 })).join('') + t(56, 24, 'nobody can enter', { z: 10, b: 1, c: RD }), '2. Block', 'DoS and email bombs'],
    [`<rect width="160" height="110" fill="#22364a"/><circle cx="136" cy="20" r="9" fill="#ffe9a8"/>` + shop(72, 62, 1.1) + thief(74, 58, .34) + `<circle class="blink" cx="122" cy="72" r="14" fill="#fff" stroke="${R}" stroke-width="2"/><path d="M122 72 v-8 M122 72 h6" stroke="${N}" stroke-width="2"/>`, '3. Hide and wait', 'Virus, logic bomb and time bomb'],
    [box(44, 12, 74, 84, N) + t(81, 30, 'BILL', { b: 1 }) + t(81, 54, '₹9,500', { c: '#7a8696' }) + `<path d="M57 50 H105" stroke="${R}" stroke-width="2.5"/>` + t(81, 80, '₹5,900', { b: 1, c: RD, z: 14 }) + `<g class="slide"><path d="M118 66 l22 -26 l8 7 l-22 26 l-11 4 z" fill="${A}" stroke="${N}"/></g>`, '4. Change data', 'Data diddling and salami attack'],
    [thief(30, 55, .65) + waves(56, 46, R) + person(130, 58, { s: .7, c: V }) + say(48, 6, 84, ['"I am the bank"'], { l: R }) + move(coin(108, 92, '', .7), -54), '5. Trick a person', 'Phishing']
  ]);
  cards('avHats', [['White hat', '#fff', 'Has written permission. Finds and reports weaknesses.', tick(128, 82, .8), G], ['Grey hat', '#9aa5b1', 'No permission. May report the weakness, but still breaks the rule.', at(128, 82, .8, `<circle r="15" fill="${A}"/>${t(0, 6, '?', { z: 18, b: 1 })}`), A], ['Black hat (cracker)', '#1b2430', 'No permission. Wants theft, damage or fame.', cross(128, 82, .8), R]].map(([h, c, p, m]) => [person(76, 52, { c: '#33506b' }) + `<g class="floaty"><path d="M54 40 v-22 q22 -8 44 0 v22 z" fill="${c}" stroke="${N}" stroke-width="2"/><ellipse cx="76" cy="41" rx="36" ry="6" fill="${c}" stroke="${N}" stroke-width="2"/></g>` + m, h, p]));
  cards('avTypes', [
    [person(116, 46, { s: .8, c: V }) + env(40, 40, '#fff', 'slide') + say(10, 64, 84, ['"Hi Asha, your', 'exam on Friday"']), 'Spear phishing', 'Written for one chosen person'],
    [person(80, 46, { c: N, h: '#777' }) + `<path d="M80 66 l-5 9 l5 20 l5 -20 z" fill="${R}"/>` + say(102, 10, 54, ['Director']), 'Whaling', 'Aimed at a senior person'],
    [`<g transform="translate(48 58) scale(.7)">${phone(0, 0, t(0, -10, 'SMS', { b: 1, z: 15 }), { k: 'ring' })}</g>` + say(82, 26, 72, ['Pay ₹20 or', 'lose parcel'], { l: R }), 'Smishing', 'By SMS or chat'],
    [`<g transform="translate(48 58) scale(.7)">${phone(0, 0, t(0, -10, 'CALL', { b: 1, z: 15 }), { k: 'ring' })}</g>` + waves(82, 50, R) + thief(128, 54, .7), 'Vishing', 'By voice call'],
    [box(46, 14, 68, 68, N) + [[54, 22], [92, 22], [54, 60]].map(([x, y]) => `<rect x="${x}" y="${y}" width="14" height="14" fill="none" stroke="${N}" stroke-width="4"/>`).join('') + [[76, 24], [82, 34], [74, 46], [90, 46], [100, 56], [80, 60], [92, 68], [102, 72], [60, 44]].map(([x, y]) => `<rect x="${x}" y="${y}" width="6" height="6" fill="${N}"/>`).join('') + t(80, 100, 'false sticker on top', { z: 10.5, b: 1, c: RD }), 'Quishing', 'By a false QR code']
  ]);

  /* ---------- DoS: requests travel to the server ---------- */
  if ($('avDos')) {
    const draw = scene('avDos', 235, '');
    on('dos', (v) => {
      const over = v.share < .7, nBad = Math.min(24, Math.ceil(v.f / 210)), nPass = Math.min(8, Math.ceil(v.bad / 210));
      const wait = over ? Math.min(10, Math.ceil((1 - v.share) * 10)) : 0;
      draw(t(70, 20, 'Real users', { b: 1, z: 13 }) + [0, 1, 2, 3].map((i) => person(34 + i * 28, 48, { s: .5, c: T, sad: over })).join('') + t(70, 110, 'Captured devices', { b: 1, z: 13, c: RD }) +
        [...Array(nBad)].map((_, i) => `<rect class="blink d${i % 3}" x="${18 + (i % 8) * 14}" y="${122 + Math.floor(i / 8) * 20}" width="10" height="14" rx="2" fill="${R}"/>`).join('') + (nBad ? '' : t(70, 140, 'none', { z: 12 })) +
        [0, 1].map((i) => move(`<circle cx="150" cy="56" r="6" fill="${T}"/>`, over ? 210 : 390, over ? 50 : 34, i * 1.3)).join('') +
        [...Array(Math.min(5, nBad))].map((_, i) => move(`<circle cx="150" cy="${130 + i * 12}" r="6" fill="${R}"/>`, i < nPass ? 340 : 125, i < nPass ? -30 : 0, i * .45)).join('') +
        box(290, 40, 62, 140, A, { f: '#fdebc8', r: 8 }) + t(321, 104, 'Filter', { b: 1, z: 13 }) + t(321, 122, `stops ${v.b}%`, { z: 11 }) +
        [...Array(wait)].map((_, i) => person(392 + (i % 5) * 24, 66 + Math.floor(i / 5) * 58, { s: .42, c: T, sad: 1 })).join('') + (wait ? t(440, 180, 'real users are waiting', { b: 1, z: 12, c: RD }) : '') +
        at(620, 100, 1.4, `<rect x="-42" y="-52" width="84" height="100" rx="8" fill="${over ? '#f8caca' : '#c9ecd5'}" stroke="${N}" stroke-width="2.5" class="${over ? 'glitch' : ''}"/>${[0, 1, 2].map((i) => `<rect x="-32" y="${-40 + i * 20}" width="64" height="13" rx="3" fill="#33506b"/><circle class="blink d${i}" cx="24" cy="${-33.5 + i * 20}" r="3" fill="${over ? R : '#7ee2a8'}"/>`).join('')}${t(0, 34, over ? 'OVERLOADED' : 'WORKING', { b: 1, z: 11, c: over ? RD : GD })}`) +
        t(400, 224, `Arriving: 200 real + ${num(v.bad)} false requests. The server can answer ${num(v.c)} each second.`, { b: 1, z: 14 }), over ? 'The server is overloaded and real users wait' : 'The server is working and real users are served');
    });
  }

  /* ---------- What wakes the hidden code? ---------- */
  if ($('avTrig')) {
    const draw = scene('avTrig', 200, '');
    const file = (x, y, bad, k = '') => at(x, y, 1, `<path d="M-18 -24 h24 l12 12 v36 h-36 z" fill="${bad ? '#fde8e8' : '#fff'}" stroke="${bad ? R : N}" stroke-width="2"/>${bad ? `<circle cy="4" r="8" fill="${R}"/>${[0, 60, 120].map((d) => `<path transform="rotate(${d} 0 4)" d="M0 -8 V16" stroke="${R}" stroke-width="2.5"/>`).join('')}` : `<path d="M-10 0 h20 M-10 8 h20 M-10 16 h14" stroke="#9aa5b1" stroke-width="2"/>`}`, k);
    const step = (x, n, s) => t(x, 188, `${n}. ${s}`, { b: 1, z: 13 });
    const P = [
      person(80, 80, { c: V }) + file(150, 90, 1, 'pop') + arrow(190, 90, 265, 90, R) + pc(330, 85, 1.2, file(0, 0, 1)) + arrow(400, 90, 470, 90, R) + [0, 1, 2, 3, 4, 5].map((i) => file(520 + (i % 3) * 90, 56 + Math.floor(i / 3) * 74, 1, 'blink d' + i % 3)).join('') + step(110, 1, 'You open a file') + step(330, 2, 'The code runs') + step(610, 3, 'It copies itself'),
      box(40, 24, 170, 130, N) + t(125, 46, 'Salary list', { b: 1, z: 14 }) + ['Meera', 'Imran', 'Rohan'].map((n, i) => t(125, 74 + i * 26, n, { z: 13, c: i === 2 ? '#9aa5b1' : '#1b2430' })).join('') + `<path d="M92 122 H158" stroke="${R}" stroke-width="3"/>` + arrow(225, 90, 330, 90, R) + box(345, 50, 140, 80, A, { f: '#fff4dc', r: 10 }) + t(415, 84, 'IF name is gone', { b: 1, z: 13 }) + t(415, 104, 'THEN delete files', { b: 1, z: 13, c: RD }) + arrow(500, 90, 590, 90, R) + pc(675, 85, 1.3, t(0, 0, 'FILES', { b: 1 }) + t(0, 14, 'DELETED', { b: 1, c: RD }) , R) + step(125, 1, 'A condition changes') + step(415, 2, 'The hidden rule is true') + step(675, 3, 'Damage'),
      `<g transform="translate(45 38)"><circle cx="80" cy="52" r="52" fill="#fff" stroke="${N}" stroke-width="5"/><path d="M80 52 V22" stroke="${N}" stroke-width="4"/><g class="spin"><path d="M80 52 H115" stroke="${R}" stroke-width="4"/></g></g>` + arrow(200, 90, 300, 90, R) + box(320, 34, 150, 112, N) + `<rect x="320" y="34" width="150" height="26" rx="6" fill="${R}"/>` + t(395, 52, 'MARCH', { b: 1, c: '#fff', z: 13 }) + t(395, 112, '31', { b: 1, z: 40 }) + arrow(490, 90, 590, 90, R) + pc(675, 85, 1.3, t(0, 0, 'ACCOUNTS', { b: 1 }) + t(0, 14, 'LOCKED', { b: 1, c: RD }), R) + step(125, 1, 'Time passes') + step(395, 2, 'The date arrives') + step(675, 3, 'Damage'),
      thief(80, 75, 1) + [0, 1, 2, 3, 4, 5].map((i) => move(env(170, 50 + (i % 3) * 38), 200, (1 - i % 3) * 14, i * .42)).join('') + box(420, 24, 190, 134, N) + t(515, 44, 'Inbox (9,412)', { b: 1, z: 13 }) + [0, 1, 2, 3, 4].map((i) => `<rect x="434" y="${54 + i * 19}" width="162" height="15" rx="3" fill="${i === 3 ? '#fdebc8' : '#e6ebf1'}" stroke="${i === 3 ? A : 'none'}" stroke-width="2"/>` + t(515, 65.5 + i * 19, i === 3 ? 'BANK: ₹80,000 paid' : 'Newsletter welcome!', { z: 10.5, b: i === 3 })).join('') + `<g class="look"><circle cx="610" cy="118" r="20" fill="none" stroke="${A}" stroke-width="5"/></g>` + person(715, 80, { c: T, sad: 1 }) + step(80, 1, 'A flood is sent') + step(515, 2, 'The real alert is hidden') + step(715, 3, 'You miss it')
    ];
    const LB = ['Virus: opening a file runs the code, and it copies itself', 'Logic bomb: a name leaves the salary list and files are deleted', 'Time bomb: the date arrives and accounts are locked', 'Email bomb: a real bank alert is lost among thousands of messages'];
    on('bomb', (i) => draw(P[i], LB[i]));
  }

  /* ---------- Data diddling, step by step ---------- */
  picturePlayer('avDid', [
    [svg(320, 220, 'A paper bill for 9,500 rupees', box(95, 25, 130, 150, N) + t(160, 55, 'PRINTER INK', { b: 1, z: 13 }) + t(160, 110, '₹9,500', { b: 1, z: 26 }) + t(160, 200, 'The paper is correct')), 'The true bill', 'A shop buys printer ink for <strong>₹9,500</strong>. The paper bill is correct.'],
    [svg(320, 220, 'A clerk types 5,900 in place of 9,500', person(70, 95, { c: V, s: 1.2 }) + arrow(115, 110, 165, 110, R) + pc(240, 95, 1.3, t(0, -8, 'Amount', { z: 10 }) + t(0, 12, '5,900', { b: 1, z: 18, c: RD, k: 'pop' })) + t(160, 200, 'Changed before the computer sees it', { b: 1 })), 'The change', 'A dishonest clerk types <strong>5,900</strong>. No password is broken and no virus is used.'],
    [svg(320, 220, 'The computer adds the numbers correctly but the total is wrong', pc(160, 90, 2, ['4,200', '5,900', '1,850', '12,400'].map((s, i) => t(-6, -18 + i * 9, s, { z: 8, c: i === 1 ? RD : '#1b2430', b: i === 1 })).join('') + `<path d="M-26 12 H14" stroke="${N}"/>` + t(-6, 20, '24,350', { z: 8.5, b: 1 })) + t(160, 205, 'Correct sum, wrong input', { b: 1 })), 'The computer is honest', 'It adds perfectly, but one input is false. Computer people say: <strong>garbage in, garbage out</strong>.'],
    [svg(320, 220, 'The paper total and the computer total are different', box(20, 40, 120, 80, G, { f: '#e2f5e9' }) + t(80, 68, 'Paper total') + t(80, 98, '₹27,950', { b: 1, z: 18 }) + box(180, 40, 120, 80, R, { f: '#fde8e8' }) + t(240, 68, 'Computer total') + t(240, 98, '₹24,350', { b: 1, z: 18 }) + at(160, 80, 1.1, `<circle r="15" fill="${A}"/>${t(0, 6, '≠', { z: 18, b: 1 })}`, 'pop') + t(160, 160, 'Difference: ₹3,600', { b: 1, z: 16, c: RD }) + t(160, 185, '3,600 ÷ 9 = 400: two digits may be exchanged')), 'The control total', 'A <strong>second person</strong> adds the paper bills. The totals differ, so someone looks closer. A useful trick: when two neighbouring digits are exchanged, the difference always divides by 9.']
  ], 6000);

  /* ---------- Salami: many small slices fill one jar ---------- */
  if ($('avSal')) {
    const draw = scene('avSal', 225, '');
    on('sal', (v) => {
      const tot = v.a * v.n * v.m, h = Math.max(4, Math.min(118, 118 * Math.log10(1 + tot / 1e4) / Math.log10(1 + 3.6e5)));
      const angry = v.a > 2;
      draw([...Array(24)].map((_, i) => person(30 + (i % 12) * 40, 40 + Math.floor(i / 12) * 78, { s: .55, c: [T, V, A, G][i % 4], sad: angry })).join('') + [0, 1, 2, 3, 4, 5].map((i) => move(coin(60 + i * 76, 76 + (i % 2) * 78, '', .4 + Math.min(.6, v.a / 25)), 560 - i * 76, i % 2 ? -44 : 14, i * .4)).join('') +
        thief(745, 70, .8) + `<path d="M590 44 V178 q0 12 12 12 h86 q12 0 12 -12 V44" fill="#fff" fill-opacity=".7" stroke="${N}" stroke-width="3"/><rect class="fade" x="594" y="${186 - h}" width="102" height="${h}" rx="8" fill="#f7b733"/>` + t(645, 210, 'all slices together', { b: 1, z: 12 }) +
        t(270, 190, `Each customer loses ₹${(v.a * v.m).toFixed(2)} in ${v.m} month${v.m > 1 ? 's' : ''}: ${angry ? 'some will notice' : 'almost nobody notices'}`, { b: 1, z: 14 }) + t(270, 210, `${num(v.n)} accounts are drawn here as 24 people`, { z: 12 }), 'Small amounts from many customers fill one large jar');
    });
  }

  /* ---------- Four questions for any message ---------- */
  const msg = (k) => { const hi = (i, x, y, w, h) => i === k ? `<rect class="blink" x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="none" stroke="${R}" stroke-width="3.5"/>` : ''; return svg(320, 220, 'A false bank message with one clue marked', box(12, 10, 296, 172, N) + t(24, 34, 'From: Sahyadri Bank', { a: 'start', b: 1 }) + t(24, 50, 'alerts@sahyadribank.kyc-update.test', { a: 'start' }) + `<path d="M12 62 H308" stroke="${L}"/>` + t(24, 84, 'Dear customer,', { a: 'start' }) + t(24, 104, 'Your account closes in 2 HOURS.', { a: 'start', b: 1 }) + t(24, 124, 'Enter your PIN and OTP to keep it open.', { a: 'start' }) + `<rect x="100" y="140" width="120" height="28" rx="6" fill="${T}"/>` + t(160, 158, 'UPDATE NOW', { b: 1, c: '#fff' }) + hi(0, 18, 38, 200, 18) + hi(1, 18, 111, 220, 19) + hi(2, 18, 91, 190, 19) + hi(3, 94, 135, 132, 38) + t(160, 206, ['WHO?', 'WHAT?', 'WHY the hurry?', 'HOW can I check?'][k], { b: 1, z: 18, c: RD })); };
  picturePlayer('avAsk', [
    [msg(0), 'Who really sent it?', 'The name says "Sahyadri Bank". The address belongs to <strong>kyc-update.test</strong>. The name is easy to fake, so read the address.'],
    [msg(1), 'What does it ask for?', 'A PIN and an OTP are <strong>secrets</strong>. A real bank does not ask for them in a message.'],
    [msg(2), 'Why the hurry?', 'Fear and a short time stop you from thinking. <strong>Hurry is a tool</strong>, not a service.'],
    [msg(3), 'How can you check?', 'Do not press the button. Open the bank\'s app yourself or call the number on your card. This is <strong>another route</strong>.']
  ], 6000);

  /* ---------- Reading a web address ---------- */
  const url = (k) => svg(320, 220, 'How to read a web address', `<rect x="8" y="50" width="304" height="46" rx="8" fill="#fff" stroke="${N}" stroke-width="2"/>` + `<text y="78" style="font-size:12.5px;font-family:Consolas,monospace">${[['https://', 16, '#7a8696'], ['mybank.example.', 74, k > 1 ? '#b3bcc6' : '#1b2430'], ['pay-now.test', 178, k > 0 ? RD : '#1b2430'], ['/', 262, '#1b2430'], ['login', 270, k > 0 ? '#b3bcc6' : '#1b2430']].map(([s, x, c]) => `<tspan x="${x}" fill="${c}"${c === RD ? ' font-weight="700"' : ''}>${s}</tspan>`).join('')}</text>` +
    (k === 0 ? `<g class="pop"><circle cx="266" cy="74" r="12" fill="none" stroke="${R}" stroke-width="3"/></g>` + t(236, 124, 'first single slash', { b: 1, c: RD }) : k === 1 ? arrow(262, 112, 182, 112, R) + t(222, 134, 'read backwards', { b: 1, c: RD }) : t(120, 124, 'only decoration', { c: '#7a8696' }) + t(232, 124, 'the real owner', { b: 1, c: RD })) + (k === 2 ? cross(160, 170, 1.3) : ''));
  picturePlayer('avUrl', [
    [url(0), 'Find the first single slash', 'Ignore the two slashes after <strong>https:</strong>. Look for the first slash that stands alone.'],
    [url(1), 'Read backwards from it', 'The part just before it is <strong>pay-now.test</strong>. This is the registered name.'],
    [url(2), 'Decide who the owner is', 'The owner is pay-now.test. The words "mybank.example" in front prove nothing. It is like writing "Bank" on a cardboard box. <small>Some endings have two parts, such as .bank.in and .co.in. Then read three parts: name.bank.in.</small>']
  ], 6000);

  /* ---------- Phishing funnel ---------- */
  if ($('avPc')) {
    const draw = scene('avPc', 205, '');
    on('pc', (v) => draw(
      `<path d="M150 30 L300 62 V128 L150 160 z M340 66 L500 84 V106 L340 124 z" fill="#e6ebf1"/>` + thief(80, 78, 1.1) + t(80, 165, 'Sent', { z: 13 }) + t(80, 186, num(v.n), { b: 1, z: 17 }) +
      [0, 1, 2, 3, 4].map((i) => move(env(165, 55 + i * 20), i === 2 || v.f < 40 ? 300 : 120, (2 - i) * 10, i * .5)).join('') + box(302, 48, 36, 94, A, { f: '#fdebc8' }) + t(320, 165, `Filter stops ${v.f}%`, { z: 13 }) +
      [0, 1, 2, 3, 4, 5].map((i) => person(530 + (i % 3) * 32, 66 + Math.floor(i / 3) * 44, { s: .48, c: [T, V, A][i % 3] })).join('') + t(562, 165, 'Reach a person', { z: 13 }) + t(562, 186, num(v.got), { b: 1, z: 17 }) + arrow(632, 95, 678, 95, R) + person(725, 78, { c: T, sad: 1 }) + move(coin(712, 45, '', .8), 40, -14) + t(725, 165, 'Fall for it', { z: 13 }) + t(725, 186, num(v.vic), { b: 1, z: 17, c: RD }), `${num(v.n)} messages sent, ${num(v.got)} reach a person, ${num(v.vic)} people fall for it`));
  }

  /* ---------- One supplier, many banks ---------- */
  if ($('avHub')) {
    const draw = scene('avHub', 290, '');
    let off = false;
    const paint = () => {
      const pos = [...Array(12)].map((_, i) => [70 + (i % 6) * 132, i < 6 ? 34 : 206]);
      draw(pos.map(([x, y], i) => `<path ${off ? '' : 'class="dashed"'} d="M400 ${i < 6 ? 112 : 160} L${x} ${i < 6 ? 84 : 176}" stroke="${off ? '#d9a5a5' : G}" stroke-width="2.5"/>`).join('') + pos.map(([x, y]) => `<g opacity="${off ? .4 : 1}">${bank(x, y, .7, '')}</g>${off ? t(x, y + 42, 'no UPI, no ATM', { z: 10.5, b: 1, c: RD }) : ''}`).join('') + `<g class="${off ? 'glitch' : ''}">${box(310, 110, 180, 52, off ? R : G, { f: off ? '#f8caca' : '#e2f5e9', r: 10 })}</g>` + t(400, 132, 'One technology supplier', { b: 1, z: 13 }) + t(400, 151, off ? 'ransomware: disconnected' : 'working', { z: 12, c: off ? RD : GD, b: 1 }) + t(400, 280, off ? 'The banks were not broken into, but their customers could not pay' : 'Each drawn bank stands for about 25 small banks', { b: 1, z: 13 }), off ? 'The shared supplier is cut off and all banks lose service' : 'Many small banks depend on one supplier');
      $('avHubBtn').textContent = off ? 'Repair the supplier' : 'Attack hits the supplier ▶';
    };
    $('avHubBtn').onclick = () => { off = !off; paint(); }; paint();
  }
})();
