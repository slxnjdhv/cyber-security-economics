// Session 12 (Lab 1): pictures, "be the decoder", cost of checking, call-back game, class timer and lab record.
// The photo lab, the email game and the feelings game come from hidden-deception.js.
(function () {
  const { $, N, T, A, R, G, V, L, t, at, person, thief, phone, coin, say, tick, cross, env, arrow, waves, voice, svg, picturePlayer, cards, comic, RD, GD, move, box, tv, scene } = SCENE;
  const { rs, sliders, save } = U2;
  const lock = (x, y, s, c = A) => at(x, y, s, `<path d="M-9 -4 v-8 q0 -10 9 -10 q9 0 9 10 v8" fill="none" stroke="${N}" stroke-width="4"/><rect x="-14" y="-5" width="28" height="22" rx="4" fill="${c}" stroke="${N}" stroke-width="2"/><circle cy="4" r="3" fill="${N}"/>`);
  const photo = (x, y, s, k) => at(x, y, s, `<rect x="-42" y="-30" width="84" height="60" fill="#fff" stroke="${N}" stroke-width="2"/><rect x="-37" y="-25" width="74" height="50" fill="#fbd38a"/><circle cx="14" cy="-4" r="11" fill="#f0803c"/><path d="M-37 25 V8 L-16 -8 L2 10 L16 2 L37 16 V25 z" fill="#35566e"/>`, k);
  const cake = (x, y, s) => at(x, y, s, `<rect x="-34" y="-8" width="68" height="32" rx="5" fill="#e9b872" stroke="#8a5a2a" stroke-width="2"/><path d="M-34 -4 q8 12 17 0 q8 12 17 0 q8 12 17 0 q8 12 17 0 v-8 h-68 z" fill="#fff" stroke="#8a5a2a"/><rect x="-2" y="-28" width="4" height="16" fill="${V}"/><circle class="blink" cy="-31" r="4" fill="${A}"/>`);
  const note = (x, y, s, k) => at(x, y, s, `<rect x="-16" y="-11" width="32" height="22" fill="#fffbe0" stroke="${R}" stroke-width="2"/><path d="M-10 -4 h20 M-10 3 h14" stroke="${R}" stroke-width="2"/>`, k);

  /* ---------- Three disguises, and lock or hide ---------- */
  comic('hvMask', [
    [photo(80, 70, 1.3) + `<g class="appear">${note(92, 88, .8)}</g><g class="look"><circle cx="170" cy="76" r="24" fill="none" stroke="${A}" stroke-width="6"/><path d="M187 94 l18 18" stroke="${A}" stroke-width="8" stroke-linecap="round"/></g>` + t(120, 150, '"Only a holiday photo"', { z: 13 }), '1. Hide the message', 'Steganography. You see the photo, but not the secret inside it.'],
    [thief(68, 76, 1.1) + `<g transform="translate(168 78) scale(.85)">${phone(0, 0, t(0, -30, 'Calling', { z: 13 }) + t(0, -8, 'MY BANK', { b: 1, z: 13 }) + at(0, 26, 1, `<circle r="13" fill="${G}"/>`), { k: 'ring' })}</g>` + arrow(106, 78, 128, 78, R), '2. Hide the identity', 'Spoofing. The screen shows a false name, number or address.'],
    [person(74, 76, { s: 1.1, c: '#33506b' }) + say(112, 14, 116, ['"I want to help', 'you, dear friend"']) + `<g class="appear">${say(112, 74, 116, ['(I want your', 'money)'], { l: R, c: RD, f: '#fde8e8' })}</g>`, '3. Hide the intention', 'Social engineering. A friendly story hides a bad plan.']
  ]);
  cards('hvBox', [
    [box(44, 24, 72, 60, N, { f: '#dfe7ee' }) + lock(80, 56, 1.1) + t(80, 102, 'You see it. You cannot read it.', { z: 10 }), 'Cryptography: a locked box', 'Hides the meaning'],
    [cake(80, 56, 1.3) + `<g class="appear">${note(80, 66, .7)}</g>` + t(80, 102, 'You do not know it is there.', { z: 10 }), 'Steganography: a note in a cake', 'Hides the existence'],
    [cake(80, 56, 1.3) + `<g class="appear">${lock(80, 64, .8)}</g>` + t(80, 102, 'Hidden and locked.', { z: 10 }), 'Both together', 'First lock the message, then hide it']
  ]);

  /* ---------- From a photo to one letter ---------- */
  const row = (y, bits, last) => [...bits].map((b, i) => `<rect x="${36 + i * 32}" y="${y}" width="28" height="30" rx="5" fill="${last && i === 7 ? '#fdebc8' : '#fff'}" stroke="${last && i === 7 ? A : L}" stroke-width="2"/>` + t(50 + i * 32, y + 21, b, { z: 16, b: 1 })).join('');
  picturePlayer('hvPix', [
    [svg(320, 220, 'A photo is zoomed until square dots appear', photo(88, 100, 1.6) + `<rect x="104" y="80" width="18" height="18" fill="none" stroke="${R}" stroke-width="3"/>` + arrow(160, 100, 196, 100, R) + ['#f0803c', '#f3904f', '#fbd38a', '#f0803c', '#ef7a33', '#fbd38a', '#e86f2a', '#f0803c', '#f7b066'].map((c, i) => `<rect x="${204 + i % 3 * 34}" y="${50 + Math.floor(i / 3) * 34}" width="33" height="33" fill="${c}"/>`).join('') + t(255, 176, 'pixels', { b: 1, z: 14 })), 'A photo is made of dots', 'Zoom in far enough and you see small squares. Each one is a <strong>pixel</strong>.'],
    [svg(320, 220, 'One orange pixel is three numbers: red 240, green 128, blue 60', `<rect x="112" y="18" width="96" height="76" rx="6" fill="rgb(240,128,60)" stroke="${N}" stroke-width="2"/>` + [['Red', 240, R], ['Green', 128, G], ['Blue', 60, '#2b6cb0']].map(([n, v, c], i) => arrow(160, 98, 64 + i * 96, 130, c) + `<rect x="${24 + i * 96}" y="136" width="80" height="54" rx="8" fill="${c}"/>` + t(64 + i * 96, 157, n, { c: '#fff', z: 12 }) + t(64 + i * 96, 179, v, { c: '#fff', b: 1, z: 18 })).join('')), 'A dot is three numbers', 'How much red, green and blue? Each number is between <strong>0 and 255</strong>.'],
    [svg(320, 220, 'The last bit of 240 is changed and the number becomes 241; the two colours look the same', t(160, 28, '240 in the computer:', { z: 14 }) + row(40, '11110000', 1) + t(160, 94, 'change only the last bit: 241', { z: 14 }) + row(104, '11110001', 1) + `<rect x="60" y="152" width="100" height="42" fill="rgb(240,128,60)"/><rect x="160" y="152" width="100" height="42" fill="rgb(241,128,60)"/>` + t(110, 212, '240', { b: 1, z: 13 }) + t(210, 212, '241', { b: 1, z: 13 })), 'The last digit is almost worthless', 'Changing the <strong>last bit</strong> moves the colour by only 1 step in 255. Your eye cannot see it. Think of changing ₹240 to ₹241.'],
    [svg(320, 220, 'Eight last bits together make one letter', [0, 1, 0, 0, 1, 1, 1, 1].map((b, i) => `<rect x="${20 + i * 36}" y="30" width="30" height="46" rx="5" fill="hsl(${22 + i * 4},85%,${58 + i * 2}%)"/>` + `<g class="floaty" style="animation-delay:-${i * .2}s">${t(35 + i * 36, 104, b, { b: 1, z: 20, c: RD })}</g>`).join('') + arrow(160, 116, 160, 146, R) + box(124, 150, 72, 56, A, { f: '#fff4dc' }) + t(160, 191, 'O', { b: 1, z: 36 })), 'Eight last bits make one letter', 'An <strong>even</strong> number ends in bit 0. An <strong>odd</strong> number ends in bit 1. Read eight of them and you have a letter.']
  ], 6500);

  /* ---------- Be the decoder ---------- */
  if ($('decode')) {
    const W = [['O', [100, 73, 52, 90, 61, 33, 87, 15]], ['K', [44, 121, 60, 18, 97, 30, 55, 203]]], P = [128, 64, 32, 16, 8, 4, 2, 1];
    let k = 0, bit = [], done = false;
    $('decode').innerHTML = '<p style="margin-top:0">Eight colour numbers hide one letter. Tap each tile: choose <strong>0</strong> if the number is even and <strong>1</strong> if it is odd.</p><div class="hv-tiles"></div><div class="btn-row"><button type="button" class="btn small">Read the letter</button><button type="button" class="btn small ghost">Next letter ▶</button></div><div class="out" aria-live="polite"></div>';
    const [, tiles, br, out] = $('decode').children, [read, next] = br.children;
    const draw = () => { tiles.innerHTML = W[k][1].map((n, i) => `<button type="button" data-i="${i}" class="${bit[i] === undefined ? '' : 'on'}" style="--h:${15 + n % 60}" aria-label="Number ${n}, bit ${bit[i] ?? 'not chosen'}"><span>${n}</span><b>${bit[i] ?? '?'}</b></button>`).join(''); };
    const start = (n) => { k = n; bit = []; done = false; next.disabled = true; next.textContent = k ? 'Start again' : 'Next letter ▶'; out.className = 'out'; out.textContent = `Letter ${k + 1} of ${W.length}. The hidden word has two letters.`; draw(); };
    tiles.onclick = (e) => { const b = e.target.closest('button'); if (!b || done) return; const i = +b.dataset.i; bit[i] = bit[i] === undefined ? 0 : 1 - bit[i]; draw(); tiles.children[i].focus(); };
    read.onclick = () => {
      const left = P.filter((_, i) => bit[i] === undefined).length, wrong = W[k][1].filter((n, i) => bit[i] !== n % 2).length;
      if (left || wrong) { out.className = 'out bad'; out.innerHTML = left ? `Choose a bit for ${left} more tile${left > 1 ? 's' : ''}.` : `<strong>${wrong} tile${wrong > 1 ? 's are' : ' is'} wrong.</strong> Divide by 2. If something is left over, the number is odd.`; return; }
      done = true; next.disabled = false; const v = P.filter((_, i) => bit[i]);
      out.className = 'out ok'; out.innerHTML = `<strong>The letter is ${W[k][0]}.</strong> The bits are ${bit.join('')}. Their values are ${v.join(' + ')} = <strong>${v.reduce((a, b) => a + b)}</strong>, which is the code number of ${W[k][0]}.${k ? ' The hidden word is <strong>OK</strong>. The lab tool below does the same with thousands of numbers.' : ''}`;
    };
    next.onclick = () => start(k ? 0 : 1);
    start(0);
  }

  /* ---------- Three checks on one envelope ---------- */
  const letter = (from, seal, c = '#fffdf5') => `<rect x="60" y="54" width="200" height="118" rx="6" fill="${c}" stroke="${N}" stroke-width="2.5"/>` + t(74, 78, 'From:', { a: 'start', z: 12 }) + t(74, 98, from, { a: 'start', b: 1, z: 14 }) + `<rect x="212" y="66" width="36" height="42" fill="#cfe7f7" stroke="${N}" stroke-dasharray="3 2"/>` + (seal ? `<circle cx="160" cy="146" r="17" fill="${R}"/>` + t(160, 151, 'SEAL', { c: '#fff', b: 1, z: 10 }) : '');
  picturePlayer('hvPost', [
    [svg(320, 220, 'A thief writes the name My Bank on an envelope', letter('MY BANK') + thief(40, 150, .9) + `<g class="slide"><path d="M150 102 l22 -26 l8 7 l-22 26 l-11 4 z" fill="${A}" stroke="${N}"/></g>` + t(180, 200, 'Anyone can write any name', { b: 1, z: 14, c: RD })), 'The problem: the sender writes the name', 'On paper, anyone can write "My Bank" as the sender. Email was designed in the same way. That is why <strong>spoofing</strong> is cheap.'],
    [svg(320, 220, 'SPF checks which post office sent the letter', letter('MY BANK') + `<g class="pop"><circle cx="230" cy="87" r="26" fill="none" stroke="${R}" stroke-width="4"/></g>` + t(160, 30, 'Which post office sent it?', { b: 1, z: 15 }) + t(160, 202, 'Is it on the bank\'s approved list?', { z: 13 })), 'SPF: the post office list', 'The bank publishes a list of servers that may send its mail. <strong>SPF</strong> checks whether the sending server is on the list.'],
    [svg(320, 220, 'DKIM checks the wax seal', letter('MY BANK', 1) + `<g class="look"><circle cx="160" cy="146" r="28" fill="none" stroke="${A}" stroke-width="5"/></g>` + t(160, 30, 'Is the seal unbroken?', { b: 1, z: 15 }) + t(160, 202, 'Was the letter changed on the way?', { z: 13 })), 'DKIM: the wax seal', 'The sending domain adds a digital seal. <strong>DKIM</strong> shows that the sealed content was not changed on the way.'],
    [svg(320, 220, 'DMARC compares the visible name with the checked name', letter('MY BANK', 1) + arrow(210, 146, 150, 104, G) + tick(285, 140, 1) + t(160, 30, 'Do the names match?', { b: 1, z: 15 }) + t(160, 202, 'If not: deliver, quarantine or reject', { z: 13 })), 'DMARC: compare the names', '<strong>DMARC</strong> asks whether the checked name matches the name <strong>you see</strong>. It also tells the receiver what to do with a failed letter.'],
    [svg(320, 220, 'A letter from MY BANNK passes all checks but is still a fraud', letter('MY BANNK', 1, '#fff4f4') + [0, 1, 2].map((i) => tick(90 + i * 34, 192, .7)).join('') + thief(286, 150, .8) + t(160, 30, 'All checks pass. Read the name again!', { b: 1, z: 14, c: RD })), 'What the checks cannot do', 'Here the criminal owns the name <strong>My Bannk</strong>. The seal is real and every check passes. The checks prove the <strong>domain</strong>. They do not prove that the sender is <strong>honest</strong>.']
  ], 7000);

  /* ---------- Social engineering in four steps ---------- */
  picturePlayer('hvFour', [
    [svg(320, 220, 'A thief reads public posts about Asha', thief(66, 100, 1.2) + tv(214, 92, 1.7, t(0, -10, 'Asha, Pune', { b: 1, z: 11 }) + t(0, 4, 'Kaveri Traders', { z: 9.5 }) + t(0, 16, 'boss: Mr Rao', { z: 9.5 })) + `<g class="look"><circle cx="190" cy="92" r="22" fill="none" stroke="${A}" stroke-width="5"/></g>` + t(160, 200, 'Cost to the criminal: a few minutes', { b: 1, z: 13 })), '1. Watch', 'The criminal collects public facts: your name, your office and your manager\'s name.'],
    [svg(320, 220, 'The thief calls and uses the facts to sound real', thief(56, 110, 1) + waves(92, 84, R) + person(264, 110, { c: V }) + say(92, 16, 160, ['"Hi Asha! Mr Rao asked', 'me to call you."']) + t(160, 200, 'True facts make a false story believable', { b: 1, z: 13 })), '2. Win trust', 'Small true facts make the caller sound real. This prepared story is a <strong>pretext</strong>.'],
    [svg(320, 220, 'The thief demands payment in ten minutes', `<g class="blink"><circle cx="160" cy="70" r="40" fill="#fde8e8" stroke="${R}" stroke-width="4"/></g>` + t(160, 68, '10', { b: 1, z: 26, c: RD }) + t(160, 86, 'minutes', { z: 11 }) + thief(56, 120, 1) + person(264, 120, { c: V, sad: 1 }) + move(coin(228, 160), -130) + t(160, 206, 'No time to think, no time to check', { b: 1, z: 13 })), '3. Push', 'Now comes hurry, fear or reward. The aim is to stop you from <strong>checking</strong>.'],
    [svg(320, 220, 'The money moves through several accounts and the caller is gone', [60, 150, 240].map((x, i) => box(x - 30, 70, 60, 44, i ? R : N) + t(x, 97, ['You', 'Mule 1', 'Mule 2'][i], { b: 1, z: 13 })).join('') + move(coin(96, 92, '', .8), 20) + move(coin(186, 92, '', .8), 20, 0, .8) + arrow(272, 92, 306, 92, R) + say(80, 140, 160, ['"This number does', 'not exist"']) + t(160, 206, 'Every minute makes recovery harder', { b: 1, z: 13 })), '4. Vanish', 'The money moves through other people\'s accounts. This is why you must call <strong>1930</strong> and your bank at once.']
  ], 6500);

  /* ---------- What does checking cost? ---------- */
  if ($('hvCost')) {
    const draw = scene('hvCost', 240, ''), WAGE = 180, DAYS = 250;
    // Hypothetical teaching values: checking all finds 95% of the frauds; checking only risky requests (8% of mail) finds 85%.
    sliders('costIn', [
      { k: 'e', label: 'Outside emails a day', min: 20, max: 300, step: 20, val: 60 },
      { k: 'm', label: 'Minutes to check one email', min: 1, max: 6, step: 1, val: 2 },
      { k: 'p', label: 'Chance of one successful fraud a year, without checks', min: 1, max: 40, step: 1, val: 10, fmt: (v) => v + '%' },
      { k: 'l', label: 'Loss from one fraud', min: 200000, max: 5000000, step: 200000, val: 1200000, fmt: rs }
    ], (v) => {
      const rules = [['Check nothing', 0, 0, R], ['Check every email', 1, .95, V], ['Check only risky requests', .08, .85, G]].map(([n, part, find, c]) => {
        const mins = v.e * v.m * part, work = mins / 60 * WAGE * DAYS, loss = v.p / 100 * (1 - find) * v.l;
        return { n, c, part, mins, work, loss, sum: work + loss };
      });
      const max = Math.max(...rules.map((r) => r.sum)), best = rules.reduce((a, b) => (b.sum < a.sum ? b : a));
      const time = (m) => (m < 60 ? `${Math.round(m)} min` : `${(m / 60).toFixed(1)} hours`);
      draw(rules.map((r, i) => {
        const x = 135 + i * 265, n = r.part ? Math.max(1, Math.round(r.part * v.e / 25)) : 0;
        return box(x - 125, 8, 250, 224, r === best ? G : L, { f: r === best ? '#edf8f1' : '#fff', r: 12 }) + t(x, 32, r.n, { b: 1, z: 15 }) + person(x - 70, 84, { s: .9, c: r.c, sad: r.mins > 240 }) + [...Array(Math.min(12, n))].map((_, k) => env(x + 10 + (k % 3) * 40, 60 + Math.floor(k / 3) * 24)).join('') + (n ? '' : t(x + 45, 88, 'no checking', { z: 13 })) + t(x, 170, `Work: ${time(r.mins)} a day`, { z: 13, c: r.mins > 480 ? RD : '' }) + t(x, 192, `Yearly cost ${rs(r.sum)}`, { b: 1, z: 14 }) + (r === best ? t(x, 218, '★ lowest cost', { b: 1, z: 14, c: GD }) : '');
      }).join(''), rules.map((r) => `${r.n}: ${rs(r.sum)} a year`).join('. '));
      $('costOut').innerHTML = rules.map((r) => KIT.bars([[r.n, r.sum, r.c, rs(r.sum)]], max) + `<p style="margin:-4px 0 12px;font-size:.88rem">Staff time ${rs(r.work)} + expected loss ${rs(r.loss)}</p>`).join('') + `<div class="out ok"><strong>${best.n}</strong> costs least here.</div>`;
    });
  }

  /* ---------- The sunset photo ---------- */
  picturePlayer('hvSun', [
    [svg(320, 220, 'An engineer selects secret turbine files', person(66, 96, { s: 1.2, c: '#33506b' }) + tv(214, 92, 1.7, t(0, -8, 'TURBINE', { b: 1, z: 12 }) + t(0, 8, 'SECRET FILES', { z: 10, c: RD })) + t(160, 200, 'He may read the files. He may not take them.', { z: 13, b: 1 })), 'He was an insider', 'The engineer worked at GE Power in New York State, on sealing technology for turbines. He had normal access to company computers.'],
    [svg(320, 220, 'The files go inside a sunset photo', note(60, 60, 1.3) + note(60, 104, 1.3) + move(note(60, 82, .9), 90) + photo(220, 84, 1.8) + t(160, 188, 'secret files + sunset = still a sunset', { b: 1, z: 14 })), 'He hid the files in a picture', 'US prosecutors said that he placed the data files inside the code of a digital photo of a <strong>sunset</strong>.'],
    [svg(320, 220, 'The photo is emailed to a private account', photo(66, 90, 1.1) + arrow(120, 90, 200, 90, R) + env(156, 62, '#fff', 'slide') + box(212, 56, 92, 68, N) + t(258, 86, 'private', { z: 13 }) + t(258, 104, 'mailbox', { z: 13 }) + t(160, 180, 'A guard sees only a holiday photo', { b: 1, z: 14 })), 'He emailed it to himself', 'A filter that searches for secret words finds nothing in a photo. The firm must also ask: <strong>why</strong> is this person sending it, and <strong>where</strong>?'],
    [svg(320, 220, 'A court scale and a 24 month sentence', `<path d="M160 40 V150 M100 60 H220 M120 150 H200" stroke="${N}" stroke-width="6" stroke-linecap="round"/><path d="M76 104 L100 60 L124 104 z M196 104 L220 60 L244 104 z" fill="#fdebc8" stroke="${N}" stroke-width="2"/>` + t(160, 186, '24 months in prison', { b: 1, z: 17, c: RD })), 'The result', 'A jury convicted him of conspiracy to commit economic espionage. The sentence was <strong>24 months</strong> in prison and a US$7,500 fine.']
  ], 6500);

  /* ---------- Mission 5: the call at 4:50 pm ---------- */
  if ($('callGame')) KIT.scenario('callGame', [
    { t: 'It is 4:50 pm. A caller has <strong>exactly your director\'s voice</strong>: "I am in a meeting. Pay ₹4,80,000 to our new supplier before 5 pm. Tell nobody yet." What do you do?', o: [
      ['Pay. I know this voice.', 480000, 'AI can copy a voice from public videos. A voice is no longer proof.'],
      ['Ask the caller two questions about the office, then pay.', 480000, 'The criminal has already read the company website and social media.'],
      ['End the call and ring the director on the number saved in my phone.', 0, 'You use <strong>another route</strong>, which the caller does not control.']] },
    { t: 'The director does not answer. Now a video call comes from an unknown number. The face looks right, but the picture is poor. "Quick, please!"', o: [
      ['Wait. A new supplier needs a second person to approve.', 0, 'A fixed rule protects you, even when the story is very good.'],
      ['Pay half now and half tomorrow.', 240000, 'Half of a fraud is still a loss.'],
      ['Pay. Now I have heard the voice and seen the face.', 480000, 'Both came from the same caller. That is one route, not two.']] },
    { t: 'You did not pay. Then a colleague says: "I got the same call. I paid ₹90,000 ten minutes ago." What is first?', o: [
      ['Write a full report for tomorrow\'s meeting.', 90000, 'By tomorrow the money may be gone. Write the report after the calls.'],
      ['Call the caller back and ask for the money.', 90000, 'This warns the criminal and wastes time.'],
      ['Call the bank and 1930 now. Save the number and the time.', 0, 'Fast reporting gives the best chance to stop the money.']] }
  ], (l) => (l ? 'Find the moment when a second route was missing. Then try again.' : '<strong>No loss.</strong> You used another route, a second person and a fast report.'));

  /* ---------- Class timer (faculty mode) ---------- */
  if ($('hvTimer')) {
    $('hvTimer').innerHTML = '<strong class="hv-clock" role="timer">00:00</strong> ' + [5, 6, 12, 15].map((m) => `<button type="button" class="btn small ghost" data-m="${m}">${m} min</button>`).join(' ') + ' <button type="button" class="btn small" data-m="0">Stop</button>';
    const c = $('hvTimer').firstChild; let end = 0, tm = null;
    const show = () => { const s = Math.max(0, Math.round((end - Date.now()) / 1000)); c.textContent = s ? `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}` : 'Time is up'; if (!s) clearInterval(tm); };
    $('hvTimer').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; clearInterval(tm); if (b.dataset.m === '0') { c.textContent = '00:00'; return; } end = Date.now() + b.dataset.m * 60000; show(); tm = setInterval(show, 500); };
  }

  /* ---------- Lab record: results are copied from the tools. Nothing is stored or sent ---------- */
  if ($('record')) {
    const yn = ['Yes', 'No', 'Not sure'];
    const ROWS = [['Will you see a difference after hiding?', yn], ['Can the message be read from the new picture (before JPEG)?', yn], ['Can the message be read after JPEG?', yn], ['Can you read your partner\'s picture?', yn], ['How many of the six emails will you classify correctly?', ['0 to 2', '3 or 4', '5 or 6']]];
    const got = ROWS.map(() => '');
    $('record').innerHTML = `<div class="table-scroll"><table class="nice"><tr><th>Question</th><th>My guess (before)</th><th>Result (filled in by the tool)</th></tr>${ROWS.map((r, i) => `<tr><td>${r[0]}</td><td><select id="g${i}" aria-label="My guess: ${r[0]}"><option value="">Choose</option>${r[1].map((o) => `<option>${o}</option>`).join('')}</select></td><td id="res${i}">Not done yet</td></tr>`).join('')}</table></div>
      ${['Why did the message survive or not survive in each file type?', 'Which email was hardest, and which clue decided it?', 'Which rule for checking emails would you advise a small college office to use? Give one number from the economics demo.'].map((q, i) => `<label class="f" for="w${i}">${i + 1}. ${q}</label><textarea id="w${i}" rows="3"></textarea>`).join('')}
      <div class="btn-row"><button type="button" class="btn" id="recSave">Save my record (text file)</button> <a class="btn ghost" href="downloads/deception-lab-manual.pdf" download>Paper lab record (PDF)</a></div><p><small>This record is not stored or sent. Save it before you close the page.</small></p>`;
    const put = (i, s) => { got[i] = s; $('res' + i).textContent = s; };
    const watch = (id, fn) => new MutationObserver(() => fn($(id).textContent.replace(/\s+/g, ' ').trim())).observe($(id), { childList: true, subtree: true, characterData: true });
    watch('stegoOut', (s) => { if (s.startsWith('Message hidden')) put(0, s.replace('Message hidden. ', '')); });
    watch('revealOut', (s) => { const ok = s.startsWith('Hidden message found'), no = s.startsWith('No readable'), i = s.includes('right-hand picture') ? 1 : s.includes('JPEG compression') ? 2 : s.includes('uploaded file') ? 3 : -1; if (i > 0 && (ok || no)) put(i, ok ? 'Message found' : 'No readable message'); });
    watch('mailGame', (s) => { const m = s.match(/You classified (\d) of 6/); if (m) put(4, `${m[1]} of 6 correct`); });
    $('recSave').onclick = () => save('lab-1-record.txt', ['T3831 Lab 1: Hide a message, then catch a fake', 'Name and PRN: ', '', ...ROWS.map((r, i) => `${r[0]}\r\n  My guess: ${$('g' + i).value || '-'}\r\n  Result: ${got[i] || 'not done'}`), '', ...[0, 1, 2].map((i) => `Answer ${i + 1}: ${$('w' + i).value || '-'}`)].join('\r\n'));
  }

  /* ---------- Keywords ---------- */
  showWords([
    ['Steganography', 'Hide a message', 'Hiding a message inside something normal.', 'A note baked inside a cake.', 'Embedding data in a cover file, so that its existence is not noticed.'],
    ['Cover and stego file', 'Hide a message', 'The normal file before, and after, the secret is added.', 'The cake before and after the note goes in.', 'The carrier file, and the carrier that contains the embedded data.'],
    ['Pixel', 'Hide a message', 'One coloured dot of a picture.', 'One tile in a mosaic.', 'The smallest picture element, normally stored as red, green and blue values from 0 to 255.'],
    ['Least significant bit', 'Hide a message', 'The last bit of a number. It has the smallest value.', 'The last rupee in ₹2,41,501.', 'The bit worth 1 in a binary number. LSB steganography replaces it with message bits.'],
    ['PNG and JPEG', 'Hide a message', 'PNG keeps every pixel. JPEG throws small details away.', 'A photocopy against a quick sketch.', 'Lossless and lossy image compression.'],
    ['Spoofing', 'Hide an identity', 'Showing a false name, number or address.', 'A false name plate on a door.', 'Falsifying the source of a call, message, website or network packet.'],
    ['Domain', 'Hide an identity', 'The name after @ in an email address.', 'The company name on an ID card.', 'A registered name in the Domain Name System, such as mybank.example.'],
    ['Lookalike domain', 'Hide an identity', 'A name that is almost the same as a real one.', 'A shop called "Adidass".', 'A registered domain that imitates another by a small change in spelling.'],
    ['SPF', 'Hide an identity', 'A list of servers that may send a domain\'s mail.', 'A list of approved post offices.', 'Sender Policy Framework: checks the sending server for the Return-Path domain.'],
    ['DKIM', 'Hide an identity', 'A digital seal on an email.', 'A wax seal on a letter.', 'DomainKeys Identified Mail: a digital signature made by a domain.'],
    ['DMARC', 'Hide an identity', 'Checks that the name you see matches the checked name.', 'Comparing the face with the ID card.', 'A policy that needs SPF or DKIM to pass in alignment with the visible From domain.'],
    ['Social engineering', 'Hide an intention', 'Tricking a person in place of breaking a computer.', 'Asking for the key in place of breaking the lock.', 'Manipulating people so that they give information, access or money.'],
    ['Pretext', 'Hide an intention', 'A prepared false story.', 'An actor\'s script.', 'An invented situation that gives the attacker a reason to ask.'],
    ['Deepfake', 'Hide an intention', 'A false voice, photo or video made with AI.', 'A perfect mask.', 'Synthetic media that imitates a real person.'],
    ['Call back', 'Hide an intention', 'Checking by using a number you already have.', 'Ringing the shop yourself before you pay.', 'Out-of-band verification: confirming a request by an independent route.'],
    ['Verification cost', 'Economics', 'Time and money spent on checking.', 'Counting your change.', 'A transaction cost paid to reduce information asymmetry.'],
    ['Risk-based check', 'Economics', 'Checking the risky cases more than the normal ones.', 'A guard opens only the large bags.', 'Placing control effort where the expected loss avoided is highest.']
  ]);
})();
