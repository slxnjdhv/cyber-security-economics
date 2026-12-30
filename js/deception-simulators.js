// Economic simulators and AI demos for the Deception module. All numbers are hypothetical teaching values.
(function () {
  const { $, rs, sliders } = U2;
  const pc = (v) => v + '%', num = (v) => Math.round(v).toLocaleString('en-IN');
  const signed = (v) => (v < 0 ? '−' : '') + rs(Math.abs(v));
  const short = (v) => { const a = Math.abs(v), s = v < 0 ? '−' : ''; return s + (a >= 1e7 ? (a / 1e7).toFixed(1) + ' cr' : a >= 1e5 ? (a / 1e5).toFixed(1) + ' lakh' : a >= 1000 ? (a / 1000).toFixed(a < 1e4 ? 1 : 0) + 'k' : a.toFixed(a && a < 10 ? 1 : 0)); };
  const money = (y) => (y < 0 ? '−' : '') + '₹' + short(Math.abs(y));
  const COLORS = ['#0a9a96', '#6b5bd2'];

  /* ---------- Line chart: up to 2 series, marker at the current slider value, hover read-out ---------- */
  function chart(host, o) {
    const W = 520, H = 270, L = 62, R = 16, T = 18, B = 46, N = 60;
    const xs = Array.from({ length: N + 1 }, (_, i) => o.min + (o.max - o.min) * i / N);
    const ys = o.series.map((s) => xs.map((x) => s.f(x)));
    let lo = Math.min(0, ...ys.flat()), hi = Math.max(0, ...ys.flat()); if (hi === lo) hi = lo + 1;
    // Round axis numbers: steps of 1, 2, 2.5 or 5 times a power of ten
    const raw = (hi - lo) / 4, mag = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 2.5, 5, 10].find((m) => m * mag >= raw * .999) * mag;
    lo = Math.floor(lo / step + 1e-9) * step; hi = Math.ceil(hi / step - 1e-9) * step;
    const X = (x) => L + (x - o.min) / (o.max - o.min) * (W - L - R), Y = (y) => T + (hi - y) / (hi - lo) * (H - T - B);
    const ticks = Array.from({ length: Math.round((hi - lo) / step) + 1 }, (_, i) => lo + step * i);
    const grid = ticks.map((t) => `<line x1="${L}" x2="${W - R}" y1="${Y(t)}" y2="${Y(t)}" stroke="#e6ebf1"/><text x="${L - 8}" y="${Y(t) + 4}" text-anchor="end">${o.fy(t)}</text>`).join('');
    const xt = [0, .5, 1].map((q) => { const v = o.min + (o.max - o.min) * q; return `<text x="${X(v)}" y="${H - B + 18}" text-anchor="${q === 0 ? 'start' : q === 1 ? 'end' : 'middle'}">${o.fx(v)}</text>`; }).join('');
    const lines = ys.map((y, i) => `<path d="M${y.map((v, j) => `${X(xs[j]).toFixed(1)} ${Y(v).toFixed(1)}`).join(' L')}" fill="none" stroke="${COLORS[i]}" stroke-width="2.5" ${i ? 'stroke-dasharray="7 4"' : ''}/>`).join('');
    const dots = o.series.map((s, i) => `<circle cx="${X(o.now)}" cy="${Y(s.f(o.now))}" r="5.5" fill="${COLORS[i]}" stroke="#fff" stroke-width="2"/>`).join('');
    host.innerHTML = (o.series.length > 1 ? `<div class="legend">${o.series.map((s, i) => `<span><i style="background:${COLORS[i]}"></i>${s.n}</span>`).join('')}</div>` : `<div class="legend"><strong>${o.series[0].n}</strong></div>`)
      + `<svg class="plot" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.series.map((s) => s.n).join(' and ')} plotted against ${o.xl}. At the current value ${o.fx(o.now)}: ${o.series.map((s) => s.n + ' ' + o.fy(s.f(o.now))).join(', ')}.">${grid}<line x1="${L}" x2="${W - R}" y1="${Y(0)}" y2="${Y(0)}" stroke="#7a8696"/>${xt}<text x="${(L + W - R) / 2}" y="${H - 6}" text-anchor="middle">${o.xl}</text>${lines}<line class="now" x1="${X(o.now)}" x2="${X(o.now)}" y1="${T}" y2="${H - B}" stroke="#7a8696" stroke-dasharray="3 3"/>${dots}<line class="cross" y1="${T}" y2="${H - B}" stroke="#1b2430" visibility="hidden"/><rect class="hit" x="${L}" y="${T}" width="${W - L - R}" height="${H - T - B}" fill="transparent"/></svg>`;
    const svg = host.querySelector('svg'), cross = host.querySelector('.cross');
    svg.onpointermove = (e) => {
      const r = svg.getBoundingClientRect(), px = (e.clientX - r.left) / r.width * W;
      const x = o.min + Math.max(0, Math.min(1, (px - L) / (W - L - R))) * (o.max - o.min);
      cross.setAttribute('x1', X(x)); cross.setAttribute('x2', X(x)); cross.setAttribute('visibility', 'visible');
      MOD.showTip(`<strong>${o.xl}: ${o.fx(x)}</strong><br>${o.series.map((s) => `${s.n}: <strong>${o.fy(s.f(x))}</strong>`).join('<br>')}`, e.clientX, e.clientY);
    };
    svg.onpointerleave = () => { cross.setAttribute('visibility', 'hidden'); MOD.hideTip(); };
  }

  /* ---------- Simulator definitions ---------- */
  const s = (k, label, min, max, step, val, fmt) => ({ k, label, min, max, step, val, fmt });
  const clip = (p) => Math.max(0, Math.min(1, p));
  // Lemons model: honest sellers need at least 700; a genuine product is worth 1,000 to a buyer, a fake 0.
  const trust = (v) => { const g = v.g / 100, fake = (1 - g) * (1 - v.e / 100); return g / (g + fake || 1); };
  const bud = [['Staff training', 1200000, 250000], ['Email protection', 800000, 150000], ['Payment monitoring', 1500000, 500000]];
  const saved = (i, x) => bud[i][1] * (1 - Math.exp(-x / bud[i][2]));
  const spendLoss = (v, x) => v.L * Math.exp(-x / 500000), best = (L) => Math.max(0, 500000 * Math.log(L / 500000));
  const conv = (v, n) => v.f * Math.exp(-.7 * n) + v.c * v.a / 100 * n;

  const SIMS = [
    { id: 'cb', t: 'Is security worth the money?', c: 'Expected value and cost-benefit analysis', q: 'A firm can buy security controls. Do they save more than they cost?',
      f: 'Net benefit = Loss × (probability before − probability after) − cost',
      sl: [s('L', 'Loss if fraud happens', 100000, 5000000, 100000, 1000000, rs), s('a', 'Probability before controls', 0, 60, 1, 20, pc), s('b', 'Probability after controls', 0, 60, 1, 5, pc), s('c', 'Yearly cost of controls', 0, 500000, 10000, 80000, rs)],
      calc: (v) => { const n = v.L * (v.a - v.b) / 100 - v.c; return { rows: [['Expected loss before', rs(v.L * v.a / 100)], ['Expected loss after', rs(v.L * v.b / 100)], ['Cost of controls', rs(v.c)], ['Highest price worth paying', rs(Math.max(0, v.L * (v.a - v.b) / 100))]], big: signed(n) + ' a year', sub: n > 0 ? 'Positive expected net benefit: buy the controls.' : n === 0 ? 'Break-even.' : 'The controls cost more than they save on average.', ok: n >= 0 }; },
      plot: { k: 'b', xl: 'Probability after controls', fx: (x) => x.toFixed(0) + '%', s: [['Net yearly benefit', (v) => v.L * (v.a - v.b) / 100 - v.c]] },
      n: 'Assumes one possible loss a year and a risk-neutral firm. Reputation and legal benefits are left out.', ask: 'How much must the controls reduce the probability to break even?' },
    { id: 'de', t: 'Does crime pay?', c: 'Becker: expected punishment', q: 'A fraudster compares the gain with the expected punishment.',
      f: 'Expected gain = (1 − p) × gain − p × punishment − cost of effort',
      sl: [s('B', 'Gain from the fraud', 10000, 1000000, 10000, 200000, rs), s('p', 'Chance of being caught and punished', 0, 100, 1, 5, pc), s('F', 'Punishment, valued in money', 0, 5000000, 50000, 1000000, rs), s('c', 'Cost of effort', 0, 200000, 5000, 20000, rs)],
      calc: (v) => { const p = v.p / 100, e = (1 - p) * v.B - p * v.F - v.c, z = (v.B - v.c) / (v.B + v.F); return { rows: [['Expected punishment (p × F)', rs(p * v.F)], ['Chance of capture that makes crime unprofitable', (100 * clip(z)).toFixed(1) + '%']], big: signed(e), sub: e > 0 ? 'Crime pays on average. Raise p or F, or cut the gain.' : 'Crime does not pay on average.', ok: e <= 0 }; },
      plot: { k: 'p', xl: 'Chance of being caught', fx: (x) => x.toFixed(0) + '%', s: [['Expected gain of the criminal', (v) => (1 - v.p / 100) * v.B - v.p / 100 * v.F - v.c]] },
      n: 'Assumes the criminal is rational, risk-neutral and loses the gain when caught. Many offenders over-value quick rewards, so certainty of capture often matters more than a long sentence.', ask: 'Steganography and spoofing change which slider? Which slider does helpline 1930 change?' },
    { id: 'tr', t: 'When does trust collapse?', c: 'Information asymmetry: market for lemons', q: 'Buyers cannot tell honest online sellers from impersonators. Honest sellers need at least ₹700; a genuine product is worth ₹1,000 to the buyer and a fake ₹0.',
      f: 'Price buyers will pay = share of genuine offers × ₹1,000',
      sl: [s('g', 'Honest sellers', 5, 100, 1, 60, pc), s('e', 'Impersonators removed by verification', 0, 100, 1, 0, pc)],
      calc: (v) => { const q = trust(v), P = 1000 * q; return { rows: [['Genuine offers after checks', (100 * q).toFixed(0) + '%'], ['Price a careful buyer will pay', rs(P)], ['Lowest price honest sellers accept', '₹700']], big: P >= 700 ? 'Market works' : 'Honest sellers leave', sub: P >= 700 ? 'The price covers the honest sellers\' cost.' : 'Buyers pay too little, honest sellers stop selling, and only fakes remain: market failure.', ok: P >= 700 }; },
      plot: { k: 'e', xl: 'Impersonators removed', fx: (x) => x.toFixed(0) + '%', fy: (y) => '₹' + Math.round(y), s: [['Price buyers will pay', (v) => 1000 * trust(v)], ['Honest sellers\' minimum', () => 700]] },
      n: 'An analogy based on Akerlof (1970). It shows why trust can fall in general; it does not describe every spoofing case.', ask: 'What is the smallest share of impersonators that must be removed to save this market?' },
    { id: 've', t: 'Should I check or just click?', c: 'Transaction costs', q: 'Verifying a message takes time. When is it rational to verify?',
      f: 'Verify if: time cost < chance of fraud × loss × share of frauds the check catches',
      sl: [s('m', 'Minutes needed to check', 1, 60, 1, 5), s('w', 'Value of one hour of your time', 50, 2000, 50, 200, rs), s('p', 'Chance the message is a fraud (per 1,000)', 0, 100, 1, 10), s('L', 'Loss if you are cheated', 1000, 500000, 1000, 20000, rs), s('e', 'Frauds caught by checking', 10, 100, 5, 90, pc)],
      calc: (v) => { const c = v.m / 60 * v.w, b = v.p / 1000 * v.L * v.e / 100; return { rows: [['Cost of checking', '₹' + c.toFixed(2)], ['Expected loss avoided', '₹' + b.toFixed(2)]], big: b > c ? 'Check first' : 'Checking costs more', sub: b > c ? 'The check costs less than the loss it prevents.' : 'People skip slow checks for small risks. Making checks faster is a policy tool.', ok: b > c }; },
      plot: { k: 'm', xl: 'Minutes needed to check', fx: (x) => x.toFixed(0), s: [['Cost of checking', (v) => v.m / 60 * v.w], ['Expected loss avoided', (v) => v.p / 1000 * v.L * v.e / 100]] },
      n: 'Leaves out stress and shared harm. A person with bounded rationality uses simple rules instead: always check when money or an OTP is asked for.', ask: 'Why do banks try to make reporting and checking possible in one click?' },
    { id: 'bu', t: 'Divide a ₹10 lakh security budget', c: 'Resource allocation: equi-marginal principle', q: 'Each control saves less and less as you spend more on it. Payment monitoring gets whatever the other two leave.',
      f: 'Best split: the last rupee saves the same amount in every use',
      sl: [s('a', 'Staff training', 0, 1000000, 10000, 100000, rs), s('b', 'Email protection', 0, 1000000, 10000, 100000, rs)],
      calc: (v) => { const x = [v.a, v.b, 1e6 - v.a - v.b]; if (x[2] < 0) return { rows: [['Over budget by', rs(-x[2])]], big: 'Over budget', sub: 'Reduce one of the two.', ok: false }; const mb = x.map((k, i) => bud[i][1] / bud[i][2] * Math.exp(-k / bud[i][2])), tot = x.reduce((t, k, i) => t + saved(i, k), 0); return { rows: x.map((k, i) => [`${bud[i][0]}: ${rs(k)}`, `last ₹1 saves ₹${mb[i].toFixed(2)}`]), big: rs(tot) + ' saved', sub: Math.max(...mb) - Math.min(...mb) < .25 ? 'Excellent: the last rupee works almost equally hard everywhere.' : `Move money towards ${bud[mb.indexOf(Math.max(...mb))][0].toLowerCase()}: its last rupee saves the most.`, ok: Math.max(...mb) - Math.min(...mb) < .25 }; },
      plot: { k: 'a', max: (v) => 1e6 - v.b, xl: 'Spending on staff training', fx: money, s: [['Total loss avoided', (v) => { const r = 1e6 - v.b - v.a; return r < 0 ? 0 : saved(0, v.a) + saved(1, v.b) + saved(2, r); }]] },
      n: 'Savings follow made-up curves with diminishing returns.', ask: 'Record your best split. Is it equal? Why not?' },
    { id: 'ex', t: 'Who should be responsible?', c: 'Externalities and regulation', q: 'When customers are cheated, the bank bears only part of the loss. How much will it spend on prevention?',
      f: 'The bank stops spending when ₹1 more saves the bank less than ₹1',
      sl: [s('L', 'Total yearly fraud loss without prevention', 1000000, 20000000, 500000, 5000000, rs), s('s', 'Share of the loss paid by the bank', 0, 100, 5, 20, pc)],
      calc: (v) => { const pb = best(Math.max(1, v.L * v.s / 100)), so = best(v.L); return { rows: [['Bank chooses to spend', rs(pb)], ['Best for society', rs(so)], ['Fraud loss at the bank\'s choice', rs(spendLoss(v, pb))], ['Fraud loss at the best level', rs(spendLoss(v, so))]], big: rs(so - pb) + ' too little', sub: so - pb < 1000 ? 'The bank bears the full loss, so its choice is also best for society.' : 'Customers\' losses are an external cost. A liability rule raises the bank\'s share and closes the gap.', ok: so - pb < 1000 }; },
      plot: { k: 's', xl: 'Share of loss paid by the bank', fx: (x) => x.toFixed(0) + '%', s: [['Spending chosen by the bank', (v) => best(Math.max(1, v.L * v.s / 100))], ['Best for society', (v) => best(v.L)]] },
      n: 'Leaves out moral hazard: if the bank pays 100%, customers may become careless. That is why real rules share the loss.', ask: 'Below which share does the bank spend nothing? Relate this to the RBI rules from 1 January 2027.' },
    { id: 'ba', t: 'Bank fraud-risk calculator', c: 'Expected financial loss', q: 'Estimate the yearly fraud loss of a bank.',
      f: 'Net loss = customers × fraud rate × average loss × (1 − recovery)',
      sl: [s('n', 'Customers', 10000, 1000000, 10000, 200000, num), s('r', 'Frauds per 10,000 customers a year', 1, 100, 1, 15), s('l', 'Average loss per fraud', 1000, 200000, 1000, 25000, rs), s('k', 'Money recovered', 0, 100, 1, 15, pc)],
      calc: (v) => { const c = v.n * v.r / 10000, g = c * v.l, n = g * (1 - v.k / 100); return { rows: [['Expected fraud cases', num(c)], ['Gross loss', rs(g)], ['Recovered', rs(g - n)], ['Net loss per customer', '₹' + (n / v.n).toFixed(2)]], big: rs(n) + ' a year', sub: 'Net expected loss. This is the most the bank should spend to remove fraud completely.', ok: true }; },
      plot: { k: 'k', xl: 'Money recovered', fx: (x) => x.toFixed(0) + '%', s: [['Net yearly loss', (v) => v.n * v.r / 10000 * v.l * (1 - v.k / 100)]] },
      n: 'An average only: real years can be much worse, so banks also keep reserves for rare large losses.', ask: 'Faster reporting raises recovery from 15% to 30%. How much is that worth to the bank?' },
    { id: 'co', t: 'Security or convenience?', c: 'Utility and trade-offs', q: 'Every extra security step stops some fraud but makes some honest customers give up.',
      f: 'Total cost = fraud loss + sales lost through extra steps',
      sl: [s('n', 'Security steps at payment', 0, 6, 1, 1), s('f', 'Fraud loss with no steps', 100000, 3000000, 100000, 1000000, rs), s('c', 'Yearly value of sales', 1000000, 20000000, 500000, 5000000, rs), s('a', 'Sales lost for each step', 0, 10, .5, 2, pc)],
      calc: (v) => { let b = 0; for (let i = 1; i <= 6; i++) if (conv(v, i) < conv(v, b)) b = i; return { rows: [['Fraud loss', rs(v.f * Math.exp(-.7 * v.n))], ['Sales lost', rs(v.c * v.a / 100 * v.n)], ['Cheapest number of steps', b]], big: rs(conv(v, v.n)) + ' total cost', sub: v.n === b ? 'This is the best balance.' : v.n < b ? 'Too little security: add a step.' : 'Too many steps: customers are leaving.', ok: v.n === b }; },
      plot: { k: 'n', xl: 'Security steps', fx: (x) => x.toFixed(x % 1 ? 1 : 0), s: [['Total cost', (v) => conv(v, v.n)], ['Fraud loss', (v) => v.f * Math.exp(-.7 * v.n)]] },
      n: 'Each step is assumed to halve fraud (about −50%).', ask: 'Many payment apps ask for more steps only when a payment looks risky. Why is this better than the same steps for all?' }
  ];
  $('sims').innerHTML = SIMS.map((m, i) => `<article class="lab-box" id="sim-${m.id}"><span class="num">SIMULATOR ${i + 1} · ${m.c.toUpperCase()}</span><h3>${m.t}</h3><p>${m.q}</p><p class="formula">${m.f}</p><div class="two"><div><div id="in-${m.id}"></div><div class="table-scroll"><table class="nice" id="tb-${m.id}"></table></div></div><div><div class="verdict" id="vd-${m.id}" aria-live="polite"></div><div class="plotbox" id="pl-${m.id}"></div></div></div><p><small><strong>Assumptions:</strong> ${m.n}</small></p><p class="ask"><strong>Think:</strong> ${m.ask}</p></article>`).join('');
  $('simNav').innerHTML = SIMS.map((m) => `<a href="#sim-${m.id}">${m.t}</a>`).join('');
  SIMS.forEach((m) => {
    sliders('in-' + m.id, m.sl, (v) => {
      const r = m.calc(v), d = m.sl.find((x) => x.k === m.plot.k);
      $('tb-' + m.id).innerHTML = r.rows.map(([a, b]) => `<tr><td>${a}</td><td><strong>${b}</strong></td></tr>`).join('');
      $('vd-' + m.id).className = 'verdict ' + (r.ok ? 'notpays' : 'pays');
      $('vd-' + m.id).innerHTML = `<span class="big">${r.big}</span>${r.sub}`;
      chart($('pl-' + m.id), { min: d.min, max: m.plot.max ? Math.max(1e4, m.plot.max(v)) : d.max, now: m.plot.max ? Math.min(v[m.plot.k], Math.max(1e4, m.plot.max(v))) : v[m.plot.k], xl: m.plot.xl, fx: m.plot.fx, fy: m.plot.fy || money, series: m.plot.s.map(([n, f]) => ({ n, f: (x) => f({ ...v, [m.plot.k]: x }) })) });
    });
  });

  /* ---------- AI demo 1: how a text model turns words into a score ---------- */
  // Hand-set weights, to show the idea only. A real model learns weights from thousands of labelled messages.
  const W = [[/\botp\b|\bpin\b|password|cvv/gi, 2.2, 'asks for a secret'], [/urgent\w*|immediately|within \d+ (?:minutes|hours)|\btoday\b|last chance/gi, 1.4, 'pressure'], [/blocked|suspended|arrest\w*|legal action|expire[sd]?/gi, 1.5, 'threat'], [/https?:\/\/\S+|click/gi, 1.0, 'link'], [/winner|prize|lottery|guaranteed|double your/gi, 1.8, 'reward'], [/\bpay\b|transfer|\bfee\b|send money/gi, 1.0, 'asks for money'], [/meeting|assignment|lecture|library|thanks|regards/gi, -1.1, 'everyday word'], [/never share|do not share/gi, -2.8, 'safety advice']];
  const esc = (x) => x.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const score = () => {
    const txt = $('nlpText').value; let z = -2.2; const found = [], marks = [];
    W.forEach(([re, w, why]) => { [...txt.matchAll(re)].forEach((m) => { z += w; found.push([m[0], w, why]); marks.push([m.index, m.index + m[0].length, w]); }); });
    marks.sort((a, b) => a[0] - b[0]);
    let html = '', at = 0;
    marks.forEach(([a, b, w]) => { if (a < at) return; html += esc(txt.slice(at, a)) + `<mark class="${w > 0 ? 'up' : 'dn'}">${esc(txt.slice(a, b))}</mark>`; at = b; });
    const p = 1 / (1 + Math.exp(-z));
    $('nlpView').innerHTML = html + esc(txt.slice(at)) || 'Type a message.';
    $('nlpWords').innerHTML = '<tr><th>Word found</th><th>Why it counts</th><th>Effect</th></tr>' + (found.map((f) => `<tr><td>${esc(f[0])}</td><td>${f[2]}</td><td>${f[1] > 0 ? '▲ raises' : '▼ lowers'} (${f[1] > 0 ? '+' : '−'}${Math.abs(f[1])})</td></tr>`).join('') || '<tr><td colspan="3">No listed words found</td></tr>');
    $('nlpOut').className = 'verdict ' + (p >= .5 ? 'pays' : 'notpays');
    $('nlpOut').innerHTML = `<span class="big">Risk score ${(p * 100).toFixed(0)}%</span>${p >= .5 ? 'Send to a human for review.' : 'Not flagged.'}`;
  };
  const EX = ['URGENT: your account is blocked. Click http://kyc-check.example and enter your OTP within 10 minutes.', 'The lecture is moved to the library today. Thanks and regards.', 'Your OTP is 482913. Never share it. The bank will not ask for it.', 'Hi, this is Dean sir. I am in a meeting. Kindly help me with something small, then I will explain.'];
  $('nlpEx').innerHTML = ['Obvious fraud', 'Normal message', 'Real bank SMS', 'Clever fraud'].map((t, i) => `<button data-e="${i}">${t}</button>`).join('');
  $('nlpEx').onclick = (e) => { const b = e.target.closest('button'); if (b) { $('nlpText').value = EX[b.dataset.e]; score(); } };
  $('nlpText').oninput = score; $('nlpText').value = EX[0]; score();

  /* ---------- AI demo 2: threshold, errors and their cost ---------- */
  const cdf = (z) => { const t = 1 / (1 + .2316419 * Math.abs(z)), d = .3989423 * Math.exp(-z * z / 2); const p = d * t * (.3193815 + t * (-.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; };
  const N = 10000;
  const conf = (v, t) => { const F = N * v.r / 100, tp = F * (1 - cdf((t - 65) / 14)), fp = (N - F) * (1 - cdf((t - 30) / 14)); return { tp, fn: F - tp, fp, tn: N - F - fp, cost: fp * v.a + (F - tp) * v.b }; };
  sliders('in-ai', [s('t', 'Flag a message when its score is at least', 0, 100, 1, 50), s('r', 'Messages that are really fraud', 1, 20, 1, 2, pc), s('a', 'Cost of one false alarm', 10, 1000, 10, 100, rs), s('b', 'Cost of one missed fraud', 500, 50000, 500, 10000, rs)], (v) => {
    const c = conf(v, v.t); let bt = 0; for (let t = 1; t <= 100; t++) if (conf(v, t).cost < conf(v, bt).cost) bt = t;
    $('tb-ai').innerHTML = `<tr><th></th><th>Really fraud</th><th>Really honest</th></tr><tr><td><strong>Flagged</strong></td><td>${num(c.tp)} caught</td><td>${num(c.fp)} false positives</td></tr><tr><td><strong>Not flagged</strong></td><td>${num(c.fn)} false negatives</td><td>${num(c.tn)} correct</td></tr>`;
    $('vd-ai').className = 'verdict ' + (Math.abs(v.t - bt) <= 2 ? 'notpays' : 'pays');
    $('vd-ai').innerHTML = `<span class="big">${rs(c.cost)} total cost</span>Accuracy ${((c.tp + c.tn) / N * 100).toFixed(1)}% · Precision ${(c.tp / (c.tp + c.fp || 1) * 100).toFixed(0)}% · Recall ${(c.tp / (c.tp + c.fn) * 100).toFixed(0)}%<br>Cheapest cut-off for these costs: <strong>${bt}</strong>. Flagging nothing gives ${(100 - v.r).toFixed(0)}% accuracy but catches no fraud.`;
    chart($('pl-ai'), { min: 20, max: 80, now: Math.max(20, Math.min(80, v.t)), xl: 'Cut-off score', fx: (x) => x.toFixed(0), fy: money, series: [{ n: 'Total cost', f: (x) => conf(v, x).cost }, { n: 'Cost of missed fraud', f: (x) => conf(v, x).fn * v.b }] });
  });
})();
