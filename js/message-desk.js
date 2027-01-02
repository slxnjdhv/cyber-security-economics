// New Lab 1: the message desk. A small logistic regression is trained in the browser on made-up messages.
window.DESKLAB = (function () {
  const $ = (id) => document.getElementById(id), { rs, sliders, save } = U2, D = window.DESK;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- Model: every word or clue gets points; the points give a score from 0 to 100 ---------- */
  const STOP = new Set('a an the is are was be been to of in on at by for from and or it its this that you your we our us i my me with will has have as if not no do'.split(' '));
  const words = (t) => t.toLowerCase().replace(/rs\.? ?[\d,]+/g, ' amount ').replace(/[^a-z ]/g, ' ').split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w));
  const host = (s) => (s.includes('@') ? s.split('@')[1] : s.split('/')[0]).toLowerCase();
  const isBank = (h) => h === 'tarang.bank.in';
  function clues([, from, , link]) {
    const c = [];
    if (from.startsWith('+91')) c.push('sender is a personal number');
    if (from.includes('@')) { const h = host(from); if (isBank(h)) c.push('sender ends in tarang.bank.in'); else if (h.includes('tarang')) c.push('sender only looks like the bank'); }
    if (link) { const h = host(link); c.push(isBank(h) ? 'link goes to tarang.bank.in' : h.includes('tarang') ? 'link only looks like the bank' : 'link goes to another site'); if (from.startsWith('+91')) c.push('personal number with a link'); } else c.push('no link');
    return c.map((x) => '▸ ' + x);
  }
  const feats = (m, mode) => [...new Set([...(mode !== 1 ? words(m[2]) : []), ...(mode !== 0 ? clues(m) : [])])];
  function train(rows, mode) {
    const X = rows.map((m) => feats(m, mode)), n = rows.length, w = {};
    let b = 0;
    X.forEach((f) => f.forEach((k) => { w[k] = 0; }));
    for (let e = 0; e < 400; e++) {
      const g = {}; let gb = 0;
      X.forEach((f, i) => { const err = 1 / (1 + Math.exp(-(b + f.reduce((s, k) => s + w[k], 0)))) - rows[i][4]; gb += err; f.forEach((k) => { g[k] = (g[k] || 0) + err; }); });
      b -= gb / n;
      for (const k in w) w[k] -= (g[k] || 0) / n + 0.004 * w[k];
    }
    return { w, b, mode, n };
  }
  const score = (M, m) => Math.round(100 / (1 + Math.exp(-(M.b + feats(m, M.mode).reduce((s, k) => s + (M.w[k] || 0), 0)))));
  function count(M, rows, cut) {
    const r = { tp: 0, fp: 0, fn: 0, tn: 0 };
    rows.forEach((m) => { const f = score(M, m) >= cut; r[f ? (m[4] ? 'tp' : 'fp') : (m[4] ? 'fn' : 'tn')]++; });
    r.flag = r.tp + r.fp; return r;
  }
  const costOf = (r, v) => r.flag * v.rev + r.fp * v.delay + r.fn * v.loss;
  const pct = (a, b) => b ? Math.round(a / b * 100) + '%' : 'none flagged';

  /* ---------- Step 1: ten messages by hand ---------- */
  const CASES = [
    ['SMS', '+91 9XXXX X4410', 'Dear customer, your Tarang Bank account will be closed today. Update your KYC now to keep it active.', 'tarang.bank.in.update-kyc.example/login', 1, 'Read the address from the right, before the first single slash. The owner is update-kyc.example, not the bank.'],
    ['SMS', 'TARANG-S', 'Urgent: we blocked a payment of Rs 42,000 on your card ending 7714. If this was not you, call the number on the back of your card.', '', 0, 'It sounds frightening, but it asks for nothing secret and sends you to a number that you already have.'],
    ['Email', 'accounts@kaveripapers.example', 'Hello Neha, please find attached our invoice for Rs 42,000. Kindly note the revised bank details on page 2.', '', 1, 'The mailbox was real, but a criminal had captured it. Only a call to the number in your old records can show this.'],
    ['Email', 'hr@tarang.bank.in', 'Dear team, the last date for the investment proof is 15 Jan. Late forms cannot be processed this month.', '', 0, 'The sender uses the real domain. A deadline alone is not a sign of fraud.'],
    ['SMS', '+91 9XXXX X2087', 'Hi, Rohan here. My phone is under repair, so please use this number. Could you send Rs 4,999 by UPI? I will return it tonight.', '', 1, 'A new number together with a request for money. Call the old number first.'],
    ['SMS', 'QUICKP-S', 'Delivery failed because nobody was at home. Choose a new time for your parcel.', 'quickparcel.example/track', 0, 'The sender and the link agree, and it asks for no money and no card details.'],
    ['Email', 'director.office@fastmail.example', 'I am in a board meeting. Please buy gift cards worth Rs 15,000 and send me the codes. Do not discuss this with others.', '', 1, 'An outside mailbox, a strange way to pay, and a request for secrecy.'],
    ['SMS', 'TARANG-S', 'Your OTP is 481 920. Do not share this OTP with anyone. Tarang Bank never asks for it.', '', 0, 'It has the word OTP, but it tells you not to share it.'],
    ['Email', 'no-reply@documents-hub.example', 'Dear Meera, your salary revision letter is ready. Please log in with your office account to read it.', 'documents-hub.example/open', 1, 'It is polite and has no loud words. But the bank\'s HR team would not use an outside site that collects office passwords.'],
    ['SMS', '+91 9XXXX X7731', 'Hi, Farah here. This is my new number. Please save it. See you at the library on Monday.', '', 0, 'A new number, but no request at all. Nothing can be lost.'],
  ];
  const ACT = ['Release', 'Check by another route', 'Block'], WHY = ['Sender', 'Link', 'Request', 'Pressure', 'Nothing unusual'];
  const you = CASES.map(() => ({ act: null, why: null }));
  let M = null, M2 = null, locked = false, cutNow = 50, lastCost = null, opened = false;
  const msg = (m) => `<div class="md-msg"><div class="md-top"><span class="md-ch">${m[0]}</span> <strong>From:</strong> ${esc(m[1])}</div><p>${esc(m[2])}</p>${m[3] ? `<div class="md-link">Link: ${esc(m[3])}</div>` : ''}</div>`;
  let at = 0;
  function desk() {
    const done = you.filter((y) => y.act !== null && y.why !== null).length, y = you[at];
    const group = (name, list, v) => `<div class="pill-select" role="group" aria-label="${name}">${list.map((a, i) => `<button type="button" data-${name}="${i}" class="${v === i ? 'active' : ''}" aria-pressed="${v === i}"${locked ? ' disabled' : ''}>${a}</button>`).join('')}</div>`;
    $('mdDesk').innerHTML = `<div class="md-nos">${CASES.map((c, i) => `<button type="button" data-go="${i}" aria-label="Message ${i + 1}" class="${i === at ? 'on' : ''} ${you[i].act !== null && you[i].why !== null ? 'done' : ''}">${i + 1}</button>`).join('')}</div>${msg(CASES[at])}<p class="md-q"><strong>Your decision</strong></p>${group('act', ACT, y.act)}<p class="md-q"><strong>The clue that mattered most</strong></p>${group('why', WHY, y.why)}<div class="btn-row"><button type="button" class="btn small ghost" data-go="${Math.max(0, at - 1)}">◀ Back</button><button type="button" class="btn small" data-go="${Math.min(9, at + 1)}">Next ▶</button><button type="button" class="btn small amber" id="mdLock"${done < 10 || locked ? ' disabled' : ''}>${locked ? 'Decisions locked' : `Lock my decisions (${done}/10)`}</button></div>`;
  }
  $('mdDesk').onclick = (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.id === 'mdLock') { locked = true; compare(); }
    else if (b.dataset.go) at = +b.dataset.go;
    else if (b.dataset.act) you[at].act = +b.dataset.act;
    else if (b.dataset.why) you[at].why = +b.dataset.why;
    desk();
  };

  /* ---------- Step 2: train ---------- */
  let size = 400, mode = 2;
  const SIZES = [20, 60, 150, 400], MODES = ['Words only', 'Sender and link only', 'Both'];
  KIT.pills('mdSize', SIZES.map((n) => n + ' past cases'), (i) => { size = SIZES[i]; }, 0);
  KIT.pills('mdMode', MODES, (i) => { mode = i; }, 0);
  const runs = [];
  $('mdTrain').onclick = () => {
    M = train(D.train.slice(0, size), mode); M2 = null;
    const r = count(M, D.nov, 50), ks = Object.keys(M.w).sort((a, b) => M.w[b] - M.w[a]), top = M.w[ks[0]];
    const col = (list, c) => KIT.bars(list.map((k) => [esc(k), Math.abs(M.w[k]), c, (M.w[k] > 0 ? '+' : '−') + Math.abs(M.w[k]).toFixed(1)]), Math.max(top, Math.abs(M.w[ks[ks.length - 1]])));
    $('mdWeights').innerHTML = `<div class="two"><div class="card"><h3>Pushes the score towards fraud</h3>${col(ks.filter((k) => M.w[k] > 0).slice(0, 8), 'var(--red)')}</div><div class="card"><h3>Pushes the score towards honest</h3>${col(ks.filter((k) => M.w[k] < 0).reverse().slice(0, 8), 'var(--green)')}</div></div>`;
    runs.push([size, MODES[mode], r.tp, r.fp]);
    $('mdRuns').innerHTML = `<table class="nice"><tr><th>Run</th><th>Past cases</th><th>What it reads</th><th>Frauds caught (of 40)</th><th>False alarms (of 360)</th></tr>${runs.map((x, i) => `<tr><td>${i + 1}</td><td>${x[0]}</td><td>${x[1]}</td><td>${x[2]}</td><td>${x[3]}</td></tr>`).join('')}</table>`;
    compare(); cost(); drift();
  };
  function compare() {
    if (!locked || !M) { $('mdCompare').innerHTML = `<div class="out">${locked ? 'Now train a model to see its answers next to yours.' : 'Lock your ten decisions in step 1 first. Then your answers and the model\'s answers appear here.'}</div>`; return; }
    let miss = 0, hurt = 0, chk = 0, mm = 0, mh = 0;
    const row = CASES.map((c, i) => {
      const s = score(M, c), f = s >= 50, a = you[i].act, bad = (a === 0 && c[4]) || (a === 2 && !c[4]), mb = f !== !!c[4];
      if (a === 0 && c[4]) miss++; if (a === 2 && !c[4]) hurt++; if (a === 1) chk++; if (!f && c[4]) mm++; if (f && !c[4]) mh++;
      return `<tr><td>${i + 1}</td><td class="${bad ? 'md-bad' : 'md-ok'}">${bad ? '✗' : '✓'} ${ACT[a]}</td><td class="${mb ? 'md-bad' : 'md-ok'}">${mb ? '✗' : '✓'} ${f ? 'Flag' : 'Pass'} (${s})</td><td><strong>${c[4] ? 'Fraud' : 'Honest'}.</strong> ${c[5]}</td></tr>`;
    }).join('');
    $('mdCompare').innerHTML = `<div class="table-scroll"><table class="nice"><tr><th>No.</th><th>You</th><th>Model (score)</th><th>The truth, and why</th></tr>${row}</table></div><div class="out"><strong>You:</strong> ${miss} fraud released, ${hurt} honest blocked, ${chk} sent for checking. <strong>Model:</strong> ${mm} fraud passed, ${mh} honest flagged.</div>`;
  }

  /* ---------- Step 3: cut-off and cost ---------- */
  const need = (id) => { $(id).innerHTML = '<div class="out">Train a model in step 2 first.</div>'; };
  let v = null;
  const matrix = (r, n) => `<table class="nice"><tr><th></th><th>Really fraud</th><th>Really honest</th></tr><tr><td><strong>Flagged</strong></td><td>${r.tp} caught</td><td>${r.fp} false alarms</td></tr><tr><td><strong>Passed</strong></td><td>${r.fn} missed</td><td>${r.tn} correct</td></tr></table><p class="md-small">Precision ${pct(r.tp, r.flag)} · Recall ${pct(r.tp, r.tp + r.fn)} · Accuracy ${((r.tp + r.tn) / n * 100).toFixed(1)}%</p>`;
  function cost() {
    if (!v) return;
    cutNow = v.cut;
    if (!M) { need('mdCost'); $('mdCurve').innerHTML = ''; return; }
    const r = count(M, D.nov, v.cut), c = costOf(r, v); lastCost = { r, c, v: { ...v } };
    $('mdCost').innerHTML = `${matrix(r, 400)}<div class="out"><strong>Total cost: ${rs(c)}</strong><br>Checking ${r.flag} messages ${rs(r.flag * v.rev)} + delay to honest people ${rs(r.fp * v.delay)} + missed fraud ${rs(r.fn * v.loss)}.<br>Checking time: about ${(r.flag * 10 / 60).toFixed(1)} hours. Flag nothing: ${rs(40 * v.loss)}, although "accuracy" is 90%.</div>`;
    if ($('mdCurve').innerHTML) curve();
  }
  function curve() {
    if (!M) return need('mdCurve');
    const cs = [5, 10, 15, 20, 30, 40, 50, 60, 70, 80].map((k) => { const r = count(M, D.nov, k); return [k, r, costOf(r, v)]; }), lo = Math.min(...cs.map((x) => x[2]));
    $('mdCurve').innerHTML = `<div class="table-scroll"><table class="nice"><tr><th>Cut-off</th><th>Checked</th><th>False alarms</th><th>Missed</th><th>Total cost</th></tr>${cs.map(([k, r, c]) => `<tr${c === lo ? ' class="md-best"' : ''}><td>${k}</td><td>${r.flag}</td><td>${r.fp}</td><td>${r.fn}</td><td><strong>${rs(c)}</strong>${c === lo ? ' lowest here' : ''}</td></tr>`).join('')}</table></div>`;
  }
  sliders('mdSliders', [
    { k: 'cut', label: 'Cut-off: flag a message when its score is at least ', min: 5, max: 95, step: 5, val: 50 },
    { k: 'rev', label: 'Cost to check one flagged message ', min: 10, max: 300, step: 10, val: 50, fmt: rs },
    { k: 'delay', label: 'Cost of delay to one honest sender ', min: 0, max: 500, step: 10, val: 50, fmt: rs },
    { k: 'loss', label: 'Average loss from one missed fraud ', min: 500, max: 20000, step: 500, val: 8000, fmt: rs },
  ], (x) => { v = x; cost(); drift(); });
  $('mdShow').onclick = curve;

  /* ---------- Step 4: criminals adapt ---------- */
  function drift() {
    if (!opened) return;
    if (!M) return need('mdDrift');
    const a = count(M, D.nov, cutNow), b = count(M, D.dec, cutNow), c = M2 && count(M2, D.dec, cutNow);
    const tr = (n, r) => `<tr><td>${n}</td><td>${r.tp} of 40</td><td>${r.fp}</td><td>${rs(costOf(r, v))}</td></tr>`;
    const missed = D.dec.filter((m) => m[4] && score(c ? M2 : M, m) < cutNow).slice(0, 3);
    $('mdDrift').innerHTML = `<table class="nice"><tr><th></th><th>Frauds caught</th><th>False alarms</th><th>Total cost</th></tr>${tr('November, your model', a)}${tr('December, same model', b)}${c ? tr('December, retrained model', c) : ''}</table>${missed.length ? `<p class="md-q"><strong>Some December frauds that ${c ? 'the retrained model' : 'the model'} still passed</strong></p>${missed.map(msg).join('')}` : '<div class="out ok">No fraud was missed at this cut-off. Look at the false alarms: what did that cost?</div>'}`;
  }
  $('mdDec').onclick = () => { opened = true; drift(); };
  $('mdRetrain').onclick = () => { opened = true; if (M) M2 = train(D.train.slice(0, M.n).concat(D.extra), M.mode); drift(); };

  /* ---------- Step 5: the note, and the lab record ---------- */
  $('mdSave').onclick = () => {
    const q = (id) => $(id).value.trim() || '(empty)', L = ['LAB 1: THE MESSAGE DESK', 'Name and PRN: ' + q('mdName'), 'Partner: ' + q('mdPartner'), ''];
    L.push('STEP 1. MY TEN DECISIONS', ...you.map((y, i) => `${i + 1}. ${y.act === null ? '-' : ACT[y.act]} | clue: ${y.why === null ? '-' : WHY[y.why]}`), '');
    L.push('STEP 2. TRAINING RUNS (cut-off 50, November)', ...(runs.length ? runs.map((r, i) => `${i + 1}. ${r[0]} cases, ${r[1]}: caught ${r[2]} of 40, false alarms ${r[3]}`) : ['none']), '');
    if (lastCost) L.push('STEP 3. CUT-OFF AND COST', `Cut-off ${lastCost.v.cut}; check ${rs(lastCost.v.rev)}; delay ${rs(lastCost.v.delay)}; missed fraud ${rs(lastCost.v.loss)}`, `Caught ${lastCost.r.tp}, false alarms ${lastCost.r.fp}, missed ${lastCost.r.fn}. Total cost ${rs(lastCost.c)}`, '');
    if (M && opened) { const b = count(M, D.dec, cutNow); L.push('STEP 4. DECEMBER', `Same model: caught ${b.tp} of 40, false alarms ${b.fp}`); if (M2) { const c = count(M2, D.dec, cutNow); L.push(`Retrained: caught ${c.tp} of 40, false alarms ${c.fp}`); } L.push(''); }
    L.push('STEP 5. NOTE TO THE CHIEF RISK OFFICER', 'Recommendation: ' + q('mdRec'), 'Evidence: ' + q('mdEv'), 'Who checks, and how can an honest sender complain: ' + q('mdHuman'), 'Main risk that remains: ' + q('mdRisk'));
    save('Lab1-message-desk-record.txt', '\ufeff' + L.join('\r\n'));
    $('mdSaved').textContent = 'Record saved in your Downloads folder.';
  };
  $('mdGuides').onclick = (e) => {
    const open = e.target.getAttribute('aria-pressed') !== 'true';
    document.querySelectorAll('.md-guide').forEach((d) => { d.open = open; });
    e.target.setAttribute('aria-pressed', open); e.target.textContent = open ? 'Close all guides' : 'Open all guides';
  };
  desk(); compare();
  return { train, count, costOf, score, CASES, D };
})();
