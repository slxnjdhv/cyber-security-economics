// Demos for "Foundations of Cyber Security": risk chain, cost-benefit, login steps, password maths, login methods, least privilege.
(function () {
  const { $, rs, classify, sliders } = U2;

  /* ---------- Small helpers ---------- */
  function pills(id, names, onPick, start) {
    $(id).innerHTML = names.map((n, i) => `<button type="button" data-i="${i}">${n}</button>`).join('');
    const pick = (i) => { [...$(id).children].forEach((b, n) => { b.classList.toggle('active', n === i); b.setAttribute('aria-pressed', n === i); }); onPick(i); };
    $(id).onclick = (e) => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); };
    pick(start || 0);
  }
  // Clickable flow of steps with Back and Next
  function flow(id, names, text) {
    let i = 0;
    $(id + 'Flow').innerHTML = names.map((n, k) => `<button type="button"><small>${k + 1}</small>${n}</button>`).join('');
    $(id + 'Btns').innerHTML = '<button type="button" class="btn small ghost">◀ Back</button><button type="button" class="btn small">Next ▶</button>';
    const [back, next] = $(id + 'Btns').children, bs = [...$(id + 'Flow').children];
    const go = (n) => {
      i = Math.max(0, Math.min(names.length - 1, n));
      bs.forEach((b, k) => { b.classList.toggle('on', k === i); b.classList.toggle('done', k < i); });
      $(id + 'Out').innerHTML = text(i);
      back.disabled = i === 0; next.disabled = i === names.length - 1;
    };
    bs.forEach((b, k) => { b.onclick = () => go(k); });
    back.onclick = () => go(i - 1); next.onclick = () => go(i + 1);
    go(0);
    return go;
  }

  /* ---------- Games ---------- */
  classify('ciaGame', ['Confidentiality', 'Integrity', 'Availability'], [
    { t: 'A nurse reads the file of a famous patient without any reason.', a: 0, why: 'Someone without a need <strong>saw</strong> the data.' },
    { t: 'Too much false traffic keeps a railway booking site down for two hours.', a: 2, why: 'Real users could <strong>not use</strong> it.' },
    { t: 'A clerk secretly changes a supplier\'s bank account number.', a: 1, why: 'The data is <strong>no longer correct</strong>.' },
    { t: 'A pen drive with student phone numbers is lost in a bus.', a: 0, why: 'Strangers may now <strong>see</strong> the data. No criminal was needed.' },
    { t: 'Ransomware locks all files, and there is no backup. Nothing was copied out.', a: 2, why: 'The owner cannot <strong>use</strong> the files. Many gangs also steal the data, which breaks confidentiality too.' }
  ]);
  classify('ctlGame', ['Preventive', 'Detective', 'Corrective', 'Deterrent'], [
    { t: 'The bank sends an alert: "New login from Delhi."', a: 1, why: 'It <strong>notices</strong> the event.' },
    { t: 'The account locks after five wrong passwords.', a: 0, why: 'It <strong>stops</strong> further guessing.' },
    { t: 'The IT team restores yesterday\'s backup.', a: 2, why: 'It <strong>repairs</strong> the damage.' },
    { t: 'The login page says: "Misuse will be reported to the police."', a: 3, why: 'It <strong>discourages</strong> the attempt, but cannot stop it.' }
  ]);
  classify('mfaGame', ['Real MFA', 'Not MFA'], [
    { t: 'Password + PIN', a: 1, why: 'Both are things you <strong>know</strong>.' },
    { t: 'ATM card + PIN', a: 0, why: 'Something you <strong>have</strong> + something you <strong>know</strong>.' },
    { t: 'Password + code from an app on your phone', a: 0, why: '<strong>Know</strong> + <strong>have</strong>.' },
    { t: 'Fingerprint + face scan', a: 1, why: 'Both are things you <strong>are</strong>.' }
  ]);
  classify('acGame', ['DAC', 'MAC', 'RBAC', 'ABAC'], [
    { t: 'You choose who can view your holiday album.', a: 0, why: 'The <strong>owner</strong> decides.' },
    { t: 'All librarians can issue books because they are librarians.', a: 2, why: 'The right comes from the <strong>role</strong>.' },
    { t: 'An army file marked "Secret" opens only for people cleared for "Secret". Even its author cannot share it freely.', a: 1, why: 'A <strong>central label rule</strong> decides, not the owner.' },
    { t: 'A manager can approve refunds only from a company laptop, between 9 am and 6 pm.', a: 3, why: 'Several <strong>conditions</strong> decide.' }
  ]);

  /* ---------- Threat to harm chain ---------- */
  const CH = [
    ['Hostel room', ['A thief is in the area.', 'The door lock is broken.', 'The thief opens the door at night.', 'A laptop worth ₹50,000 and all the notes are gone.', 'New lock (preventive), CCTV (detective), copy of the notes online (corrective).']],
    ['College fees', ['A gang sends fake fee messages.', 'Students cannot tell the real fee page from a copy.', 'A student pays on the false page.', '₹40,000 is lost, and other students stop trusting real messages.', 'One official payment link (preventive), daily check of payments (detective), quick call to 1930 (corrective).']],
    ['Small clinic', ['A ransomware gang searches for old systems.', 'The billing computer has not been updated for a year.', 'The gang enters through the old software and locks the files.', 'Three days without billing, and patient records may be exposed.', 'Regular updates (preventive), alerts for unusual activity (detective), tested offline backup (corrective).']],
    ['Flood', ['Heavy monsoon rain. There is no criminal here.', 'The server room is in the basement.', 'Water enters the room. This is an event, not an attack.', 'The computers are damaged and the website is down for a week.', 'Move servers upstairs (preventive), water sensor (detective), backup in another city (corrective).']]
  ];
  let ch = 0;
  const NM = ['Threat', 'Vulnerability', 'Attack or event', 'Harm', 'Controls'];
  const goCh = flow('ch', NM, (i) => `<p><strong>${NM[i]}:</strong> ${CH[ch][1][i]}</p>`);
  pills('chPick', CH.map((c) => c[0]), (i) => { ch = i; goCh(0); });

  /* ---------- Cost and benefit ---------- */
  const pc = (n) => n + '%';
  sliders('cbIn', [
    { k: 'loss', label: 'Loss if an account is hacked: ', min: 100000, max: 2000000, step: 50000, val: 800000, fmt: rs },
    { k: 'p0', label: 'Yearly chance before: ', min: 1, max: 40, step: 1, val: 15, fmt: pc },
    { k: 'p1', label: 'Yearly chance after: ', min: 0, max: 40, step: 1, val: 3, fmt: pc },
    { k: 'cost', label: 'Yearly cost of the control: ', min: 0, max: 300000, step: 5000, val: 40000, fmt: rs }
  ], (v) => {
    const saved = Math.round(v.loss * (v.p0 - v.p1) / 100), net = saved - v.cost;
    const sg = (n) => (n < 0 ? '−' : '') + rs(Math.abs(n));
    const msg = v.p1 > v.p0 ? 'The chance after is higher than before. This control makes things worse.' : net > 0 ? 'Buy it. It saves more than it costs.' : net === 0 ? 'Break-even: the firm is indifferent.' : 'Do not buy at this price. Look for a cheaper control.';
    $('cbOut').innerHTML = `<table class="nice"><tr><td>Expected loss before</td><td><strong>${rs(v.loss * v.p0 / 100)}</strong></td></tr><tr><td>Expected loss after</td><td><strong>${rs(v.loss * v.p1 / 100)}</strong></td></tr><tr><td>Loss avoided</td><td><strong>${sg(saved)}</strong></td></tr><tr><td>Cost of the control</td><td><strong>${rs(v.cost)}</strong></td></tr><tr><td>Net benefit</td><td><strong>${sg(net)}</strong></td></tr></table><div class="out ${net > 0 ? 'ok' : net < 0 ? 'bad' : ''}"><strong>${msg}</strong></div>`;
  });

  /* ---------- Login steps ---------- */
  const LG = [
    ['Identification', '"I am Riya."', 'Riya types her user ID. This is only a claim. Anyone can type it.'],
    ['Authentication', '"Here is my proof."', 'She enters a password and then a code from her phone. The system checks both.'],
    ['Authorisation', '"This is what you may do."', 'The system looks up her rights. She can see her own marks, but cannot change them.'],
    ['Accountability', '"This is what you did."', 'The log stores the user, time, device and action. Later nobody can easily say "it was not me".']
  ];
  flow('lg', LG.map((l) => l[0]), (i) => `<p><strong>${LG[i][1]}</strong></p><p>${LG[i][2]}</p>`);

  /* ---------- Password maths (works in log10, so large numbers are safe) ---------- */
  const SETS = [['Digits', 10], ['Small letters', 26], ['Letters and digits', 62], ['All keyboard characters', 94]];
  const HOW = [['On the website, 100 tries an hour', 100 / 3600, 'The website limits wrong attempts.'], ['Stolen file, slow hash', 1e5, 'The thief has the password file, but each guess is slow (100,000 a second).'], ['Stolen file, fast hash', 1e10, 'The thief has the file and the site used a weak method (10 billion guesses a second).']];
  let len = 8, set = 1, how = 2, ready = false;
  const big = (l) => (l < 7 ? Math.round(10 ** l).toLocaleString('en-IN') : `about ${(10 ** (l % 1)).toFixed(1)} × 10<sup>${Math.floor(l)}</sup>`);
  const time = (l) => { // l = log10(seconds)
    if (l < 0) return 'less than 1 second';
    const Y = Math.log10(31557600);
    if (l >= Y + 6) return `about 10<sup>${Math.round(l - Y)}</sup> years`;
    const s = 10 ** l, u = [['year', 31557600], ['day', 86400], ['hour', 3600], ['minute', 60], ['second', 1]].find((x) => s >= x[1]);
    const n = s / u[1], r = n < 10 ? +n.toFixed(1) : Math.round(n);
    return `${r.toLocaleString('en-IN')} ${u[0]}${r === 1 ? '' : 's'}`;
  };
  const paintPw = () => {
    if (!ready) return;
    const n = len * Math.log10(SETS[set][1]), t = n + Math.log10(0.5) - Math.log10(HOW[how][1]);
    const Y = Math.log10(31557600), lvl = t < Math.log10(86400 * 30) ? 'bad' : t > Y + 2 ? 'ok' : '';
    $('pwOut').innerHTML = `<p>Possible passwords:<br><span class="big-num" style="font-size:1.6rem">${big(n)}</span></p><p>Average time to guess:<br><span class="big-num" style="font-size:1.6rem">${time(t)}</span></p><div class="out ${lvl}">${lvl === 'bad' ? '<strong>Weak here.</strong>' : lvl === 'ok' ? '<strong>Strong here.</strong>' : '<strong>Medium.</strong>'} ${HOW[how][2]}</div>`;
  };
  sliders('pwIn', [{ k: 'n', label: 'Length: ', min: 4, max: 20, step: 1, val: 8, fmt: (n) => n + ' characters' }], (v) => { len = v.n; paintPw(); });
  pills('pwSet', SETS.map((s) => `${s[0]} (${s[1]})`), (i) => { set = i; paintPw(); }, 1);
  pills('pwHow', HOW.map((h) => h[0]), (i) => { how = i; paintPw(); }, 2);
  ready = true; paintPw();

  /* ---------- Login method against attack ---------- */
  const ATT = ['Guessing the password', 'Using a password leaked from another site', 'Fake website that copies what you type', 'SIM swap', 'Phone or key is stolen'];
  // 1 = stopped, 0 = gets through, 2 = depends
  const MET = [
    ['Password only', [2, 0, 0, 1, 1], ['Only if it is long and random', 'If you reuse the password', 'The thief gets the password', 'No SIM is used to log in', 'The password is not on the phone, unless it is saved there']],
    ['Password + SMS OTP', [1, 1, 0, 2, 2], ['The OTP is still needed', 'The OTP is still needed', 'The fake page asks for the OTP too', 'The OTP goes to the thief, who still needs the password', 'The thief still needs the password']],
    ['Password + app code', [1, 1, 0, 1, 2], ['The code is still needed', 'The code is still needed', 'The fake page asks for the code too', 'The code is made in the app, not sent to the SIM', 'The thief still needs the password']],
    ['Passkey', [1, 1, 1, 1, 2], ['There is no password', 'There is no password', 'It does not work on a false address', 'No SIM is used', 'The thief must still unlock the device']]
  ];
  pills('mfPick', MET.map((m) => m[0]), (i) => {
    const L = ['✗ Gets through', '✓ Stopped', '◐ Partly'], C = ['#8a1f1f', '#1d6b3d', '#7a4a00'];
    $('mfOut').innerHTML = `<div class="table-scroll"><table class="nice"><tr><th>Attack</th><th>Result</th><th>Why</th></tr>${ATT.map((a, k) => { const r = MET[i][1][k]; return `<tr><td>${a}</td><td style="white-space:nowrap;color:${C[r]}"><strong>${L[r]}</strong></td><td>${MET[i][2][k]}</td></tr>`; }).join('')}</table></div><p style="margin:12px 0 0">For any method, also protect the <strong>"forgot password"</strong> route. A strong door does not help if the window is open.</p>`;
  }, 1);

  /* ---------- Least privilege ---------- */
  const RES = ['Product list', 'Customer addresses', 'Refund system', 'Salary file', 'Bank payments'];
  const WHO = [['Delivery helper', [1, 1, 0, 0, 0]], ['Customer support', [1, 1, 1, 0, 0]], ['Accountant', [0, 0, 1, 1, 1]], ['Intern', [1, 0, 0, 0, 0]]];
  let rule = 0, who = 0;
  const paintLp = () => {
    const can = RES.map((_, k) => (rule === 0 ? 1 : WHO[who][1][k])), n = can.reduce((a, b) => a + b, 0);
    $('lpOut').innerHTML = `<div class="badges">${RES.map((r, k) => `<span class="${can[k] ? 'fail' : 'pass'}">${can[k] ? '✗ Exposed' : '✓ Safe'}: ${r}</span>`).join('')}</div><div class="out ${n === 5 ? 'bad' : n < 3 ? 'ok' : ''}"><strong>The thief reaches ${n} of 5 systems.</strong> ${rule === 0 ? 'One weak account opens everything.' : who === 2 ? 'Powerful accounts still need extra care: MFA, and a second person to approve payments.' : 'The damage stays small, because the account could do only its own job.'}</div>`;
  };
  pills('lpRule', ['Everyone can open everything', 'Access by role (least privilege)'], (i) => { rule = i; paintLp(); });
  pills('lpWho', WHO.map((w) => w[0]), (i) => { who = i; paintLp(); });
})();
