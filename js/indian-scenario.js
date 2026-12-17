// Interactive parts of the "Indian Scenario of Cybercrimes" page.
(function () {
  const $ = (id) => document.getElementById(id);
  const bullets = (arr) => `<ul class="pts">${arr.map((x) => `<li>${x}</li>`).join('')}</ul>`;
  const fade = (el) => { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = 'fadeUp .4s'; };
  const econBox = (title, pts) => `<div class="callout econ" style="margin:10px 0 0"><strong class="tag">${title}</strong>${bullets(pts)}</div>`;
  const inr = (n) => Math.round(n).toLocaleString('en-IN');
  const onView = (el, fn) => new IntersectionObserver((es, o) => { if (es.some((e) => e.isIntersecting)) { fn(); o.disconnect(); } }, { threshold: .3 }).observe(el);

  /* ---------- Trend chart 2016–2024 ---------- */
  const data = [[2016, 12317], [2017, 21796], [2018, 27248], [2019, 44735], [2020, 50035], [2021, 52974], [2022, 65893], [2023, 86420], [2024, 101928]];
  const notes = {
    2016: 'Base year: <strong>cheap 4G data</strong> and <strong>UPI</strong> launch; demonetisation pushes digital payments.',
    2017: 'Millions of <strong>first-time users</strong> come online.',
    2018: 'Growth in <strong>online cheating</strong> and card fraud.',
    2019: 'A big jump as <strong>UPI spreads</strong> and fraud hubs grow.',
    2020: '<strong>COVID-19</strong>: work, school and shopping move online.',
    2021: 'Slower growth, but a <strong>higher level</strong>.',
    2022: '<strong>Loan-app, job and investment</strong> scams spread.',
    2023: 'A <strong>31% jump</strong>; Karnataka and Telangana lead; fraud is 69% of cases.',
    2024: 'Crosses <strong>1 lakh</strong> for the first time, while <strong>total crime fell</strong>. Fraud is <strong>72.6%</strong>; Telangana tops with 27,230 cases.'
  };
  const svg = $('trendSvg');
  if (svg) {
    const max = 110000, x0 = 70, w = 660, y0 = 290, h = 240, bw = w / data.length;
    let html = '';
    [0, 25000, 50000, 75000, 100000].forEach((t) => {
      const y = y0 - (t / max) * h;
      html += `<line x1="${x0}" x2="${x0 + w}" y1="${y}" y2="${y}" stroke="#e6ebf0"/><text x="${x0 - 10}" y="${y + 4}" text-anchor="end" font-size="12" fill="#7a8696">${inr(t)}</text>`;
    });
    data.forEach(([yr, v], i) => {
      const bh = (v / max) * h, x = x0 + i * bw + bw * 0.16, bwid = bw * 0.68;
      const last = i === data.length - 1;
      html += `<g class="bar-g" data-i="${i}"><rect x="${x}" width="${bwid}" y="${y0}" height="0" data-y="${y0 - bh}" data-h="${bh}" rx="5" fill="${last ? '#d64545' : '#0e8a87'}"/>` +
        `<text x="${x + bwid / 2}" y="${y0 - bh - 8}" text-anchor="middle" font-size="12" font-weight="700" fill="#1b2430" opacity="0" class="vlab">${inr(v)}</text>` +
        `<text x="${x + bwid / 2}" y="${y0 + 20}" text-anchor="middle" font-size="13" fill="#4a5666">${yr}</text></g>`;
    });
    html += `<line x1="${x0}" x2="${x0 + w}" y1="${y0}" y2="${y0}" stroke="#9aa7b5"/>`;
    html += `<text x="${x0}" y="22" font-size="14" font-weight="700" fill="#0d2b45">Cybercrime cases registered in India (NCRB)</text>`;
    svg.innerHTML = html;
    const show = (i) => {
      svg.querySelectorAll('.bar-g').forEach((g) => g.classList.toggle('on', +g.dataset.i === i));
      const [yr, v] = data[i];
      const prev = i > 0 ? data[i - 1][1] : null;
      const g = prev ? ((v / prev - 1) * 100).toFixed(0) : null;
      $('trendInfo').innerHTML = bullets([
        `<strong>${yr}: ${inr(v)} cases</strong>` + (g !== null ? ` (<strong>+${g}%</strong> on ${yr - 1})` : ''),
        `<strong>${(v / data[0][1]).toFixed(1)} times</strong> the 2016 level.`,
        notes[yr]
      ]);
    };
    svg.querySelectorAll('.bar-g').forEach((g) => {
      g.addEventListener('click', () => show(+g.dataset.i));
      g.addEventListener('mouseenter', () => show(+g.dataset.i));
    });
    show(data.length - 1);
    onView(svg, () => svg.querySelectorAll('.bar-g').forEach((g, i) => {
      const r = g.querySelector('rect');
      setTimeout(() => { r.setAttribute('y', r.dataset.y); r.setAttribute('height', r.dataset.h); g.querySelector('.vlab').setAttribute('opacity', 1); }, i * 110);
    }));
  }

  /* ---------- Where: victims vs offenders ---------- */
  const states = [['Telangana', 27230, '#d64545'], ['Karnataka', 21993, '#f0a020'], ['Uttar Pradesh', 11073, '#1f6fb2'], ['Maharashtra', 9922, '#6b5bd2'], ['Rest of India', 31710, '#9aa7b5']];
  const hotspots = [
    { n: 'Jamtara and Deoghar (Jharkhand)', s: 'The original "phishing capital"', pts: ['Became known in the 2010s for <strong>phone-based bank fraud</strong>: fake KYC calls, OTP theft.', 'Skills spread <strong>village to village</strong>, through relatives and friends.'], econ: '<strong>Low local wages</strong> and <strong>few jobs</strong> → low opportunity cost; <strong>knowledge spillovers</strong> create a cluster.' },
    { n: 'Nuh / Mewat (Haryana)', s: 'Sextortion and OLX-type fraud', pts: ['Known for <strong>fake sales</strong> on online marketplaces and <strong>sextortion</strong> calls.', 'A major police raid in 2023, involving <strong>thousands of officers</strong>, led to <strong>many arrests</strong>.'], econ: 'Enforcement is <strong>far from the victims</strong> (often in other states), so <strong>p is low</strong>.' },
    { n: 'Bharatpur, Alwar and Mathura belt', s: 'Rajasthan–UP border', pts: ['Called the <strong>"new Jamtara"</strong> by police; fake army/customer-care calls and sextortion.', 'Offenders use <strong>SIMs and accounts</strong> registered in other states.'], econ: 'Fraud moves to where <strong>enforcement is weakest</strong>: the <strong>displacement</strong> effect.' },
    { n: 'Scam compounds abroad', s: 'Cambodia, Myanmar, Laos', pts: ['Large, organised centres run <strong>investment</strong> and <strong>digital arrest</strong> scams against Indians.', 'Many workers are Indians <strong>trafficked</strong> with fake job offers and <strong>forced to scam</strong> ("cyber slavery").', 'Indian <strong>mule SIMs and accounts</strong> are sent abroad to make calls look local.'], econ: 'Operating abroad pushes <strong>p close to zero</strong>; profits leave India: a <strong>leakage</strong> and <strong>capital flight</strong>.' }
  ];
  const wL = $('whereLeft'), wR = $('whereRight');
  const showHot = (i) => {
    wL.querySelectorAll('.crime-card').forEach((c) => c.classList.toggle('on', +c.dataset.i === i));
    const h = hotspots[i];
    wR.innerHTML = `<h3 style="margin-top:0">${h.n}</h3>${bullets(h.pts)}${econBox('Economics', [h.econ])}`;
    fade(wR);
  };
  const renderWhere = (v) => {
    document.querySelectorAll('#whereView button').forEach((b) => b.classList.toggle('active', b.dataset.v === v));
    if (v === 'victims') {
      const tot = 101928;
      wL.innerHTML = `<h3 style="margin-top:0">Cases registered by state, 2024</h3><div class="eq-bars">` +
        states.map(([n, c, col]) => `<div class="eq-bar"><span>${n}</span><div class="track"><div class="fill" style="width:${(c / 31710) * 100}%;background:${col}"></div></div><span class="num">${n === 'Karnataka' ? '≈' : ''}${inr(c)}</span></div>`).join('') +
        `</div><ul class="pts" style="font-size:.86rem;color:var(--ink-soft);margin-top:10px"><li>Total <strong>1,01,928</strong>. The top two states hold <strong>${Math.round(((27230 + 21993) / tot) * 100)}%</strong> of all cases. Karnataka's 2024 figure differs slightly across reports.</li></ul>`;
      wR.innerHTML = `<h3 style="margin-top:0">Cities and what the numbers mean</h3>` + bullets([
        '<strong>Bengaluru</strong> registered <strong>17,561</strong> cybercrimes in 2024: <strong>over half</strong> of all cases in India\'s big metro cities.',
        '<strong>Telangana</strong> has the highest <strong>rate</strong>: dozens of cases per lakh people, against a national <strong>7.3</strong>.',
        'Some large states register <strong>very few</strong> cases: this often reflects <strong>low registration</strong>, not low crime.'
      ]) + econBox('Measurement', ['Registered crime = actual crime × <strong>probability of reporting</strong> × <strong>probability of registration</strong>. Comparing states without this in mind is misleading.']);
      fade(wL); fade(wR);
    } else {
      wL.innerHTML = '<h3 style="margin-top:0">Offender hotspots</h3><div style="display:grid;gap:10px">' +
        hotspots.map((h, i) => `<button class="crime-card" data-i="${i}"><span class="tag t-soc">${i === 3 ? 'Abroad' : 'India'}</span><h3>${h.n}</h3><small>${h.s}</small></button>`).join('') + '</div>';
      wL.querySelectorAll('.crime-card').forEach((c) => c.addEventListener('click', () => showHot(+c.dataset.i)));
      fade(wL);
      showHot(0);
    }
  };
  if (wL) {
    document.querySelectorAll('#whereView button').forEach((b) => b.addEventListener('click', () => renderWhere(b.dataset.v)));
    renderWhere('victims');
  }

  /* ---------- Motives donut ---------- */
  const motives = [
    { n: 'Fraud', v: 72.6, c: '#d64545', cases: '73,987', pts: ['Cheating people out of money: <strong>investment scams, UPI fraud, digital arrest, job scams, card fraud</strong>.', 'Up from <strong>68.9%</strong> of cases in 2023.'], econ: 'A <strong>profit-driven</strong> crime: Becker\'s model applies directly. Policy should target <strong>B, p and C</strong>.' },
    { n: 'Sexual exploitation', v: 3.1, c: '#6b5bd2', cases: '3,190', pts: ['Sextortion, sharing of intimate images, <strong>child sexual abuse material</strong>, harassment.', 'Victims are often <strong>women and young people</strong>.'], econ: '<strong>Stigma</strong> causes heavy <strong>under-reporting</strong>; the true share is much higher.' },
    { n: 'Extortion', v: 2.5, c: '#f0a020', cases: '2,536', pts: ['Threats to publish data or images, <strong>ransomware</strong> demands, fake-police threats.'], econ: 'Victims weigh the <strong>ransom</strong> against the <strong>cost of exposure</strong>: a coerced "trade".' },
    { n: 'Other motives', v: 21.8, c: '#9aa7b5', cases: '≈ 22,200', pts: ['<strong>Revenge or anger</strong>, pranks, causing disrepute, political motives, and cases where the <strong>motive is not known</strong>.'], econ: 'Even here, many cases have an <strong>indirect economic</strong> side (damaging a rival, defamation).' }
  ];
  const donut = $('donut'), mInfo = $('motiveInfo');
  if (donut) {
    const cx = 160, cy = 160, R = 140, r = 82;
    let a0 = -Math.PI / 2, html = '';
    const pt = (rad, a) => `${(cx + rad * Math.cos(a)).toFixed(2)} ${(cy + rad * Math.sin(a)).toFixed(2)}`;
    motives.forEach((m, i) => {
      const a1 = a0 + (m.v / 100) * 2 * Math.PI, large = a1 - a0 > Math.PI ? 1 : 0;
      html += `<path data-i="${i}" fill="${m.c}" d="M${pt(R, a0)} A${R} ${R} 0 ${large} 1 ${pt(R, a1)} L${pt(r, a1)} A${r} ${r} 0 ${large} 0 ${pt(r, a0)} Z"/>`;
      a0 = a1;
    });
    donut.innerHTML = html;
    const showM = (i) => {
      donut.classList.add('has-on');
      donut.querySelectorAll('path').forEach((p) => p.classList.toggle('on', +p.dataset.i === i));
      const m = motives[i];
      $('donutCenter').textContent = m.v + '%';
      $('donutCenter').setAttribute('fill', m.c);
      mInfo.innerHTML = `<h3 style="margin-top:0;color:${m.c}">${m.n}: ${m.v}% <small style="color:var(--ink-soft);font-weight:400">(${m.cases} cases)</small></h3>${bullets(m.pts)}${econBox('Economics', [m.econ])}`;
      fade(mInfo);
    };
    donut.querySelectorAll('path').forEach((p) => p.addEventListener('click', () => showM(+p.dataset.i)));
    showM(0);
  }

  /* ---------- Money trail ---------- */
  const money = [
    { t: '1. The hook', how: ['The victim is contacted by a <strong>call, WhatsApp/Telegram group, fake app or ad</strong>.', 'Scripts use <strong>fear</strong> (digital arrest), <strong>greed</strong> (investment tips) or <strong>need</strong> (jobs, loans).'], resp: ['<strong>Chakshu</strong> reports; blocking of <strong>WhatsApp/Skype IDs</strong> and spoofed international calls.', '<strong>Awareness</strong> campaigns (Cyber Dost, caller tunes).'], econ: 'Exploits <strong>information asymmetry</strong> and <strong>behavioural biases</strong>; awareness raises the criminal\'s <strong>cost per success</strong>.' },
    { t: '2. Payment to a mule account', how: ['The victim pays by <strong>UPI, IMPS or NEFT</strong> into a <strong>mule account</strong>: a real account rented from or opened in someone else\'s name.', 'Mules are often <strong>students, labourers or the poor</strong>, paid a small commission.'], resp: ['About <strong>8.6 lakh mule accounts frozen</strong> (reported); RBI\'s <strong>MuleHunter.AI</strong>; Supreme Court asked RBI for an <strong>SOP on mule accounts</strong> (2026).', 'Mule account holders can be <strong>prosecuted</strong>.'], econ: 'Mules sell their <strong>identity and legal risk</strong> for a fee: a market where the <strong>price of risk</strong> is low because <strong>p is low</strong>.' },
    { t: '3. Layering', how: ['Within <strong>minutes</strong>, the money is split and moved through <strong>second- and third-layer</strong> accounts.', 'Each hop makes the <strong>trail harder</strong> to follow, often across many banks and states.'], resp: ['<strong>1930 / CFCFRMS</strong> sends the complaint to all banks in the chain to <strong>freeze</strong> funds in real time.', 'About <strong>₹8,189 crore saved</strong> so far.'], econ: 'Speed matters: the <strong>value of a quick report</strong> falls sharply with every minute. This is why the helpline gives a <strong>high return</strong>.' },
    { t: '4. Cash-out', how: ['Money is withdrawn at <strong>ATMs</strong>, by <strong>cheques</strong>, converted into <strong>crypto (USDT)</strong>, or moved by <strong>hawala</strong>.', 'Illegal <strong>payment gateways</strong> process fraud money as if it were business income.'], resp: ['Crypto exchanges must follow <strong>anti-money-laundering (PMLA)</strong> rules and register with FIU-India.', 'Enforcement Directorate cases against <strong>laundering networks</strong>.'], econ: 'Cheap, fast laundering <strong>lowers C</strong>; regulation of crypto and gateways <strong>raises</strong> it.' },
    { t: '5. Abroad', how: ['Profits flow to <strong>organisers abroad</strong>, including <strong>scam compounds</strong> in Southeast Asia.', 'Indian <strong>SIMs and accounts</strong> are used remotely to make the fraud look local.'], resp: ['Rescue of trafficked Indians; <strong>diplomatic pressure</strong> and joint operations; blocking of SIMs used abroad.'], econ: 'A <strong>leakage</strong> from the circular flow and <strong>capital flight</strong>; with offenders abroad, <strong>p ≈ 0</strong>, so only <strong>B and C</strong> levers work.' }
  ];
  const moInfo = $('moneyInfo');
  const showMoney = (i) => {
    document.querySelectorAll('#money .chain-node').forEach((n) => n.classList.toggle('on', +n.dataset.c === i));
    const m = money[i];
    moInfo.innerHTML = `<h3 style="margin-top:0">${m.t}</h3><div class="grid g2"><div><h4 style="margin:6px 0">How it works</h4>${bullets(m.how)}</div><div><h4 style="margin:6px 0">India's response</h4>${bullets(m.resp)}</div></div>${econBox('Economics', [m.econ])}`;
    fade(moInfo);
  };
  document.querySelectorAll('#money .chain-node').forEach((n) => n.addEventListener('click', () => showMoney(+n.dataset.c)));
  if (moInfo) showMoney(0);

  /* ---------- Funnel animation ---------- */
  const fun = $('funnel');
  if (fun) onView(fun, () => fun.classList.add('go'));

  /* ---------- Liability rules ---------- */
  const rules = {
    customer: { t: 'Customer always pays', pts: ['Whatever happens, the <strong>customer bears the loss</strong>.', 'Banks have <strong>little reason</strong> to invest in fraud detection.'], bars: [15, 85, 25, 85], v: ['notgood', 'Banks become careless (<strong>moral hazard</strong> on the bank side) and people <strong>avoid digital payments</strong>.'] },
    bank: { t: 'Bank always pays', pts: ['Every loss is refunded by the bank, <strong>even if the customer shared the OTP</strong>.', 'Banks invest heavily in security and pass costs on through <strong>fees</strong>.'], bars: [90, 15, 85, 80], v: ['notgood', 'Customers stop taking care (<strong>moral hazard</strong> on the customer side), and some may <strong>fake frauds</strong>.'] },
    rbi: { t: 'RBI rule (July 2017)', pts: ['<strong>Bank at fault</strong> (e.g. its system was breached): <strong>zero liability</strong> for the customer.', '<strong>Third-party breach</strong>, nobody at fault: <strong>zero liability</strong> if reported within <strong>3 working days</strong>; <strong>limited liability</strong> (capped amount) if reported in <strong>4–7 days</strong>.', '<strong>Customer at fault</strong> (shared OTP or PIN): customer bears the loss <strong>until they report it</strong>; after that the bank bears it.'], bars: [75, 70, 75, 25], v: ['good', 'Both sides keep an <strong>incentive to take care</strong>, and <strong>quick reporting</strong> is rewarded: the <strong>least-cost avoider</strong> logic.'] },
    none: { t: 'No clear rule', pts: ['Each case is argued between customer and bank, or in <strong>consumer courts</strong>.', 'Outcomes are <strong>uncertain</strong> and slow.'], bars: [40, 40, 30, 55], v: ['notgood', '<strong>Uncertainty</strong> and <strong>legal costs</strong> (transaction costs) are high, and <strong>trust</strong> suffers.'] }
  };
  const barNames = [['Bank\'s incentive to invest in security', 'var(--teal)'], ['Customer\'s incentive to take care', 'var(--violet)'], ['Trust in digital payments', 'var(--green)'], ['Risk of moral hazard', 'var(--red)']];
  const showRule = (k) => {
    document.querySelectorAll('#ruleBtns button').forEach((b) => b.classList.toggle('active', b.dataset.r === k));
    const r = rules[k];
    $('ruleTitle').textContent = r.t;
    $('ruleText').innerHTML = bullets(r.pts);
    $('ruleBars').innerHTML = r.bars.map((v, i) => `<div class="eq-bar"><span>${barNames[i][0]}</span><div class="track"><div class="fill" style="width:${v}%;background:${barNames[i][1]}"></div></div><span class="num">${v >= 70 ? 'High' : v >= 40 ? 'Medium' : 'Low'}</span></div>`).join('');
    const vd = $('ruleVerdict');
    vd.className = 'verdict ' + (r.v[0] === 'good' ? 'notpays' : 'pays');
    vd.innerHTML = `<span class="big">${r.v[0] === 'good' ? 'Balanced incentives' : 'Poor incentives'}</span>${r.v[1]}`;
    fade($('ruleText'));
  };
  if ($('ruleBtns')) {
    document.querySelectorAll('#ruleBtns button').forEach((b) => b.addEventListener('click', () => showRule(b.dataset.r)));
    showRule('rbi');
  }

  /* ---------- Policy budget game ---------- */
  const pol = [
    ['Awareness campaigns', 40, 'var(--violet)'],
    ['Police capacity and labs', 15, 'var(--navy)'],
    ['Bank and UPI fraud detection', 50, 'var(--teal)'],
    ['Telecom checks (SIMs, calls)', 25, 'var(--amber)'],
    ['International cooperation', 8, 'var(--red)']
  ];
  const sumA2 = pol.reduce((s, p) => s + p[1] * p[1], 0);
  const maxBen = Math.sqrt(100 * sumA2);
  const bs = $('budgetSliders');
  if (bs) {
    bs.innerHTML = '<h3 style="margin-top:0">Your allocation (₹ crore)</h3>' + pol.map((p, i) =>
      `<div class="calc-row"><label for="pb${i}">${p[0]} <b id="pb${i}v"></b></label><input type="range" id="pb${i}" min="0" max="100" step="1" value="20"></div>`).join('') +
      '<div id="budgetUsed" style="font-weight:700;margin-top:6px"></div><ul class="pts" style="font-size:.86rem;color:var(--ink-soft);margin:8px 0 0"><li>Losses prevented by each policy = its strength × √(spending). Numbers are <strong>illustrative</strong>, not official estimates.</li></ul>';
    const upd = () => {
      const x = pol.map((_, i) => +$('pb' + i).value);
      const used = x.reduce((a, b) => a + b, 0);
      pol.forEach((_, i) => { $('pb' + i + 'v').textContent = `₹${x[i]} cr`; });
      const mb = pol.map((p, i) => p[1] / (2 * Math.sqrt(Math.max(x[i], 0.25))));
      const mbMax = Math.max(...mb);
      $('budgetMB').innerHTML = pol.map((p, i) => `<div class="eq-bar"><span>${p[0]}</span><div class="track"><div class="fill" style="width:${(mb[i] / mbMax) * 100}%;background:${p[2]}"></div></div><span class="num">₹${mb[i].toFixed(1)} cr</span></div>`).join('');
      const ben = pol.reduce((s, p, i) => s + p[1] * Math.sqrt(x[i]), 0);
      $('budgetUsed').innerHTML = used > 100 ? `<span class="over">Budget used: ₹${used} cr of ₹100 cr (over budget!)</span>` : `Budget used: ₹${used} cr of ₹100 cr`;
      const vd = $('budgetVerdict');
      if (used > 100) {
        vd.className = 'verdict pays';
        vd.innerHTML = '<span class="big">Over budget</span>Cut spending somewhere: every rupee has an <strong>opportunity cost</strong>.';
      } else {
        const eff = (ben / maxBen) * 100;
        const hi = mb.indexOf(Math.max(...mb)), lo = mb.indexOf(Math.min(...mb));
        vd.className = 'verdict ' + (eff >= 97 ? 'notpays' : 'pays');
        vd.innerHTML = `<span class="big">Losses prevented: ₹${inr(ben)} cr a year</span>That is <strong>${eff.toFixed(0)}%</strong> of the best possible with ₹100 crore. ` +
          (eff >= 97 ? 'Excellent: marginal benefits are <strong>nearly equal</strong>.' : `Try moving money from <strong>${pol[lo][0]}</strong> (lowest marginal benefit) to <strong>${pol[hi][0]}</strong> (highest).`) +
          (used < 100 ? ` You still have <strong>₹${100 - used} cr</strong> unspent.` : '');
      }
    };
    const setAll = (vals) => { vals.forEach((v, i) => { $('pb' + i).value = v; }); upd(); };
    pol.forEach((_, i) => $('pb' + i).addEventListener('input', upd));
    $('budgetEqual').addEventListener('click', () => setAll([20, 20, 20, 20, 20]));
    $('budgetBest').addEventListener('click', () => {
      const best = pol.map((p) => Math.round((100 * p[1] * p[1]) / sumA2));
      best[2] += 100 - best.reduce((a, b) => a + b, 0);
      setAll(best);
    });
    upd();
  }
})();
