// Interactive parts of the "Impact of Cybercrimes on Business" page.
(function () {
  const $ = (id) => document.getElementById(id);
  const NS = 'http://www.w3.org/2000/svg';
  const bullets = (arr) => `<ul class="pts">${arr.map((x) => `<li>${x}</li>`).join('')}</ul>`;
  const fade = (el) => { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = 'fadeUp .4s'; };
  const econBox = (title, pts) => `<div class="callout econ" style="margin:10px 0 0"><strong class="tag">${title}</strong>${bullets(pts)}</div>`;
  const cr = (x) => {
    if (x >= 100) return `₹${Math.round(x).toLocaleString('en-IN')} cr`;
    if (x >= 1) return `₹${x.toFixed(1)} cr`;
    if (x > 0) return `₹${(x * 100).toFixed(x * 100 >= 10 ? 0 : 1)} lakh`;
    return '₹0';
  };

  /* ---------- Iceberg ---------- */
  const ice = [
    { t: 'Visible: direct costs', c: '#8a1f1f', pts: ['<strong>Money stolen</strong> through fraud or hacking.', '<strong>Ransom</strong> paid to criminals (often in cryptocurrency).', '<strong>Emergency response</strong>: forensic experts, IT contractors, new hardware.', 'These are <strong>easy to measure</strong> and appear in the news, but are usually the <strong>smaller part</strong> of the total.'], econ: 'These are <strong>explicit costs</strong>: actual payments that show up in the accounts.' },
    { t: 'Downtime and lost sales', c: '#1f6fb2', pts: ['Production lines, websites, billing and logistics <strong>stop working</strong>.', 'Every day of downtime means <strong>lost sales and idle workers</strong> who still need to be paid.', 'Example: <strong>Jaguar Land Rover</strong> stopped car production for about <strong>five weeks</strong> in 2025.'], econ: 'The loss is <strong>profit forgone</strong> while <strong>fixed costs continue</strong>: wages, rent and interest still have to be paid.' },
    { t: 'Investigation, legal costs and fines', c: '#1f6fb2', pts: ['Reporting to <strong>CERT-In within 6 hours</strong>; notifying affected people under the <strong>DPDP Act</strong>.', '<strong>Lawyers</strong>, compensation claims and <strong>regulatory penalties</strong> (up to <strong>₹250 crore</strong> under the DPDP Act).', 'Senior managers spend weeks on the crisis instead of running the business.'], econ: 'Fines make the firm <strong>pay for harm done to others</strong>: they <strong>internalise the externality</strong>.' },
    { t: 'Lost customers and reputation', c: '#1f6fb2', pts: ['Customers <strong>switch to competitors</strong> if they fear their data or money is not safe.', 'New customers are <strong>harder to win</strong>; the firm may have to offer <strong>discounts</strong>.', 'Listed firms often see a <strong>fall in share price</strong> after a breach is announced.'], econ: 'Reputation is an <strong>intangible asset</strong>; its loss reduces the <strong>present value of future profits</strong>.' },
    { t: 'Higher insurance and capital costs', c: '#1f6fb2', pts: ['Cyber <strong>insurance premiums rise</strong>, or the insurer refuses cover.', 'Banks and investors see <strong>higher risk</strong> and demand a <strong>higher interest rate or return</strong>.', 'Firms must spend more on <strong>security upgrades</strong> for years.'], econ: 'Higher <strong>risk premium</strong> → higher <strong>cost of capital</strong> → <strong>less investment</strong> in future.' },
    { t: 'Lost secrets and competitiveness', c: '#1f6fb2', pts: ['Theft of <strong>designs, formulas, source code, tender bids</strong> and business plans.', 'Competitors (sometimes foreign) <strong>copy the product</strong> without paying for R&amp;D.', 'This loss may <strong>never be noticed</strong> or measured.'], econ: 'IP theft reduces the <strong>return on innovation</strong>, so firms <strong>invest less in R&amp;D</strong>: a long-run growth cost.' }
  ];
  const iceInfo = $('iceInfo');
  const showIce = (k) => {
    document.querySelectorAll('.ice-layer').forEach((g) => g.classList.toggle('on', +g.dataset.k === k));
    const d = ice[k];
    iceInfo.innerHTML = `<span style="font-size:.75rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:${k ? 'var(--violet)' : 'var(--red)'}">${k ? 'Hidden cost ' + k + ' of 5' : 'Above the water'}</span><h3 style="margin-top:4px;color:${d.c}">${d.t}</h3>${bullets(d.pts)}${econBox('Economics', [d.econ])}`;
    fade(iceInfo);
  };
  document.querySelectorAll('.ice-layer').forEach((g) => g.addEventListener('click', () => showIce(+g.dataset.k)));
  if (iceInfo) showIce(0);

  /* ---------- Ransomware story ---------- */
  const story = [
    { day: 'Day 0, 2:00 am', t: 'The attack', pts: ['Ransomware <strong>encrypts</strong> the firm\'s ERP, design files and plant-control computers.', 'A note demands <strong>₹12 crore in cryptocurrency</strong> within 72 hours.', 'The firm calls in an <strong>emergency response team</strong>.'], cost: ['Emergency response team', 0.8, 'd'] },
    { day: 'Day 0, 8:00 am', t: 'Reporting and legal advice', pts: ['The incident is <strong>reported to CERT-In within 6 hours</strong>, as the law requires.', 'Lawyers advise on <strong>data protection duties</strong> and on the ransom.', 'The board meets in crisis mode.'], cost: ['Legal advice and reporting', 0.4, 'd'] },
    { day: 'Days 1–12', t: 'Factory stands still', pts: ['Without its systems, the plant <strong>cannot schedule or ship</strong> parts.', 'Lost sales of about ₹1.1 crore a day; lost <strong>profit</strong> of about <strong>₹4 crore</strong> over 12 days.', 'Workers are still paid: <strong>fixed costs continue</strong>.'], cost: ['Lost profit from downtime', 4.0, 'd'] },
    { day: 'Day 3', t: 'Refuse to pay, rebuild instead', pts: ['The firm <strong>refuses the ransom</strong> and restores from <strong>offline backups</strong>.', 'Systems are rebuilt, passwords reset, IT staff work <strong>overtime</strong>.', 'Paying would not guarantee recovery and would <strong>fund more attacks</strong>.'], cost: ['Recovery and rebuilding', 2.5, 'd'] },
    { day: 'Day 15', t: 'Customers impose penalties', pts: ['Car makers had to <strong>slow their own assembly lines</strong>.', 'Contracts allow them to charge <strong>late-delivery penalties</strong>.', 'The shock has <strong>spread down the supply chain</strong>.'], cost: ['Late-delivery penalties', 1.5, 'i'] },
    { day: 'Day 30', t: 'Stolen data appears online', pts: ['The criminals <strong>leak employee and dealer data</strong> (double extortion).', 'The firm must <strong>notify</strong> those affected and answer the <strong>Data Protection Board</strong>.', 'Helpline, credit monitoring and legal costs follow.'], cost: ['Notification, inquiry and claims', 1.2, 'i'] },
    { day: 'Month 3', t: 'A major client leaves', pts: ['One car maker <strong>moves its orders to a rival supplier</strong>, citing risk.', 'The contract earned about <strong>₹1.2 crore profit a year</strong>; three years of it is lost.', 'Rivals gain <strong>market share</strong>.'], cost: ['Lost contract (3 years of profit)', 3.5, 'i'] },
    { day: 'Months 6–12', t: 'The long tail', pts: ['<strong>Insurance premium doubles</strong>; the bank adds a <strong>risk premium</strong> to its loan.', 'Share price fell about <strong>8%</strong> after the news (a fall in <strong>market value</strong>, not counted below).', 'The planned <strong>new plant is delayed</strong> a year: an <strong>opportunity cost</strong>.'], cost: ['Higher premiums, interest and security', 2.0, 'i'] }
  ];
  let step = 0;
  const steps = $('storySteps');
  const renderStory = () => {
    steps.innerHTML = story.map((s, i) => `<button data-i="${i}" class="${i === step ? 'on' : i < step ? 'done' : ''}" aria-label="Step ${i + 1}">${i + 1}</button>`).join('');
    steps.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { step = +b.dataset.i; renderStory(); }));
    const s = story[step];
    $('storyText').innerHTML = `<span class="story-day">${s.day}</span><h3 style="margin-top:4px">${s.t}</h3>${bullets(s.pts)}`;
    fade($('storyText'));
    let total = 0;
    $('tally').innerHTML = story.map((x, i) => {
      if (i <= step) total += x.cost[1];
      return `<div class="tally-row ${i <= step ? 'shown' : ''} ${i === step ? 'new' : ''}"><span><span class="kind ${x.cost[2]}">${x.cost[2] === 'd' ? 'Direct' : 'Indirect'}</span>${x.cost[0]}</span><b>${i <= step ? '₹' + x.cost[1].toFixed(1) : '…'}</b></div>`;
    }).join('');
    $('tallyTotal').textContent = `₹${total.toFixed(1)} cr`;
    $('storyPrev').disabled = step === 0;
    $('storyNext').disabled = step === story.length - 1;
  };
  if (steps) {
    $('storyPrev').addEventListener('click', () => { if (step > 0) { step--; renderStory(); } });
    $('storyNext').addEventListener('click', () => { if (step < story.length - 1) { step++; renderStory(); } });
    $('storyReset').addEventListener('click', () => { step = 0; renderStory(); });
    renderStory();
  }

  /* ---------- Breach cost calculator (₹ crore) ---------- */
  const firms = {
    msme: { cDays: 10, cDaily: 1, cRec: 0.5, cResp: 0.3, cChurn: 15, cCust: 1, cFine: 0, cProfit: 1, note: ['A <strong>small manufacturer or trader</strong> with ₹1 crore annual profit.', 'Little security, <strong>no insurance</strong>, and <strong>thin cash reserves</strong>.'] },
    large: { cDays: 5, cDaily: 150, cRec: 50, cResp: 12, cChurn: 4, cCust: 80, cFine: 25, cProfit: 400, note: ['A <strong>large listed company</strong> with ₹400 crore annual profit.', 'A bigger <strong>absolute</strong> loss, but a <strong>smaller share</strong> of profit: it can absorb the shock.'] },
    hosp: { cDays: 14, cDaily: 20, cRec: 30, cResp: 6, cChurn: 6, cCust: 20, cFine: 50, cProfit: 60, note: ['A <strong>private hospital chain</strong> with very <strong>sensitive health data</strong>.', 'Long downtime (manual working) and a <strong>heavy regulatory penalty</strong>.'] }
  };
  const cIds = ['cDays', 'cDaily', 'cRec', 'cResp', 'cChurn', 'cCust', 'cFine', 'cProfit'];
  const segs = [
    ['Investigation and recovery', 'var(--red)'],
    ['Lost profit from downtime', 'var(--amber)'],
    ['Handling stolen records', 'var(--violet)'],
    ['Lost customers', 'var(--navy)'],
    ['Regulatory penalty', 'var(--teal)']
  ];
  if ($('cDays')) {
    const upd = () => {
      const v = Object.fromEntries(cIds.map((id) => [id, +$(id).value]));
      $('cDaysv').textContent = `${v.cDays} days`;
      $('cDailyv').textContent = cr(v.cDaily / 100);
      $('cRecv').textContent = `${v.cRec} lakh`;
      $('cRespv').textContent = cr(v.cResp);
      $('cChurnv').textContent = `${v.cChurn}%`;
      $('cCustv').textContent = cr(v.cCust);
      $('cFinev').textContent = cr(v.cFine);
      $('cProfitv').textContent = cr(v.cProfit);
      const parts = [v.cResp, v.cDays * v.cDaily / 100, v.cRec * 1e5 * 50 / 1e7, v.cChurn / 100 * v.cCust * 3, v.cFine];
      const total = parts.reduce((a, b) => a + b, 0);
      $('cStack').innerHTML = parts.map((p, i) => `<div title="${segs[i][0]}" style="width:${total ? (p / total) * 100 : 0}%;background:${segs[i][1]}"></div>`).join('');
      $('cLegend').innerHTML = parts.map((p, i) => `<span><i style="background:${segs[i][1]}"></i>${segs[i][0]} <b>${cr(p)}</b></span>`).join('');
      const share = (total / v.cProfit) * 100;
      const direct = parts[0] + parts[1];
      const vd = $('cVerdict');
      vd.className = 'verdict ' + (share >= 100 ? 'pays' : 'notpays');
      vd.innerHTML = `<span class="big">Total: ${cr(total)}</span>` +
        `= <strong>${share.toFixed(0)}%</strong> of annual profit. ` +
        (share >= 100 ? 'The loss is <strong>larger than a whole year\'s profit</strong>: the firm may not survive.' : share >= 40 ? 'A <strong>severe blow</strong>: most of the year\'s profit is gone.' : 'Painful, but the firm can <strong>absorb</strong> it.') +
        `<br><small>Direct ${total ? Math.round((direct / total) * 100) : 0}% · Indirect ${total ? 100 - Math.round((direct / total) * 100) : 0}%</small>`;
    };
    const setFirm = (k) => {
      const f = firms[k];
      cIds.forEach((id) => { $(id).value = f[id]; });
      document.querySelectorAll('[data-firm]').forEach((b) => b.classList.toggle('ghost', b.dataset.firm !== k));
      $('cNote').innerHTML = bullets(f.note);
      upd();
    };
    cIds.forEach((id) => $(id).addEventListener('input', () => { $('cNote').innerHTML = bullets(['You changed the numbers. Which slider moves the total most?']); upd(); }));
    document.querySelectorAll('[data-firm]').forEach((b) => b.addEventListener('click', () => setFirm(b.dataset.firm)));
    setFirm('msme');
  }

  /* ---------- Sectors ---------- */
  const sectors = [
    { k: 'bank', n: 'Banking and fintech', risk: ['<strong>Money itself</strong>: payment systems, ATMs, SWIFT links, crypto wallets.', 'Customer <strong>KYC and account data</strong>.'], cases: ['<strong>Cosmos Co-operative Bank, Pune (2018):</strong> malware and cloned cards drained about <strong>₹94 crore</strong> in days, through ATMs in many countries and SWIFT transfers.', '<strong>WazirX (2024):</strong> about <strong>$230 million (≈ ₹1,900 crore)</strong> of customers\' crypto stolen; withdrawals frozen for months.'], econ: ['Finance runs on <strong>trust</strong>: fear of loss can cause a <strong>run</strong> on a bank or exchange.', 'Banks are <strong>interconnected</strong>, so one failure creates <strong>systemic risk</strong>; that is why the <strong>RBI</strong> regulates cyber security closely.'] },
    { k: 'health', n: 'Healthcare and insurance', risk: ['<strong>Patient records</strong>: diagnoses, test results, insurance claims.', '<strong>Life-critical systems</strong>: labs, scans, billing, pharmacy.'], cases: ['<strong>AIIMS New Delhi (2022):</strong> ransomware shut its servers; doctors worked on <strong>paper for about two weeks</strong>.', '<strong>Star Health (2024):</strong> a hacker claimed data on about <strong>3.1 crore customers</strong> and <strong>57 lakh claims</strong> and offered it for sale.'], econ: ['Health data is <strong>permanent</strong>: you can change a password, not a diagnosis. It sells for <strong>high prices</strong> on criminal markets.', 'Downtime has a <strong>human cost</strong>, so hospitals face pressure to pay ransoms: <strong>inelastic demand</strong> for recovery.'] },
    { k: 'mfg', n: 'Manufacturing and supply chains', risk: ['<strong>Plant control systems</strong>, ERP, designs and supplier links.'], cases: ['<strong>Jaguar Land Rover (2025):</strong> production halted for about <strong>five weeks</strong>; estimated cost to the UK economy <strong>£1.9 billion</strong>, hitting about <strong>5,000 organisations</strong>.', '<strong>Oil India (2022):</strong> ransomware attack on its Assam headquarters with a large ransom demand.'], econ: ['<strong>Just-in-time</strong> supply chains hold little stock, so a halt at one firm <strong>quickly stops others</strong>: a <strong>multiplier</strong> effect.', 'The <strong>UK government guaranteed a £1.5 billion loan</strong> to JLR to protect suppliers: cyber risk can become a <strong>public cost</strong>.'] },
    { k: 'travel', n: 'Aviation and transport', risk: ['<strong>Booking, check-in and scheduling</strong> systems; passenger data.'], cases: ['<strong>SpiceJet (2022):</strong> a ransomware attempt delayed morning flights and stranded passengers.', '<strong>Air India (2021):</strong> data of about <strong>45 lakh passengers</strong> exposed through its <strong>IT service provider</strong>.'], econ: ['Airline seats are <strong>perishable</strong>: an empty seat today can never be sold again.', 'Breaches at shared vendors show <strong>supply-chain risk</strong>: a firm\'s security depends on its <strong>weakest partner</strong>.'] },
    { k: 'msme', n: 'MSMEs and traders', risk: ['<strong>Bank accounts</strong>, invoices, GST and UPI credentials, customer lists.'], cases: ['Common attacks: <strong>fake supplier invoices</strong> (business email compromise), <strong>UPI and QR fraud</strong>, <strong>ransomware</strong> on accounting PCs.', 'Many losses are <strong>never reported</strong>; a single fraud can wipe out <strong>months of profit</strong>.'], econ: ['Security has high <strong>fixed costs</strong>; small firms cannot spread them: <strong>diseconomies of small scale</strong>.', 'Few MSMEs have <strong>cyber insurance</strong> or <strong>cash buffers</strong>, so losses can force <strong>exit from the market</strong>.'] },
    { k: 'it', n: 'IT services and exports', risk: ['<strong>Clients\' systems and data</strong> that Indian IT firms manage worldwide.'], cases: ['Attackers increasingly target <strong>service providers</strong> to reach many clients at once (<strong>supply-chain attacks</strong>).', 'One breach at a vendor can damage <strong>trust in the whole industry</strong>.'], econ: ['India\'s IT exports depend on <strong>reputation</strong>: a <strong>collective good</strong> shared by all firms.', 'Strong data-protection rules (DPDP) also help India win <strong>cross-border data business</strong>.'] }
  ];
  const pills = $('sectorPills');
  const sInfo = $('sectorInfo');
  if (pills) {
    const showSector = (i) => {
      pills.querySelectorAll('button').forEach((b, j) => b.classList.toggle('active', j === i));
      const s = sectors[i];
      sInfo.innerHTML = `<h3 style="margin-top:0">${s.n}</h3><div class="grid g2"><div><h4 style="margin:6px 0">What is at risk</h4>${bullets(s.risk)}<h4 style="margin:6px 0">Cases</h4>${bullets(s.cases)}</div><div>${econBox('Economic lesson', s.econ)}</div></div>`;
      fade(sInfo);
    };
    pills.innerHTML = sectors.map((s) => `<button>${s.n}</button>`).join('');
    pills.querySelectorAll('button').forEach((b, i) => b.addEventListener('click', () => showSector(i)));
    showSector(0);
  }

  /* ---------- Ripple diagram ---------- */
  const ripple = [
    { n: 'Attacked firm', pts: ['Bears the <strong>direct costs</strong>: recovery, lost profit, fines.', 'Its <strong>market value</strong> and <strong>credit rating</strong> fall.'], econ: 'Only these <strong>private costs</strong> enter the firm\'s own decisions.' },
    { n: 'Customers', pts: ['<strong>Identity theft</strong> and fraud using leaked data.', 'Services unavailable; <strong>time and stress</strong> spent fixing accounts.'], econ: 'A <strong>negative externality</strong>: customers did not choose the firm\'s security level.' },
    { n: 'Suppliers', pts: ['<strong>Orders stop</strong>; invoices are paid late.', 'Small suppliers may face <strong>cash-flow crises</strong> or <strong>lay-offs</strong>.'], econ: 'A <strong>backward linkage</strong>: the shock travels up the supply chain, like a <strong>multiplier</strong>.' },
    { n: 'Employees', pts: ['Overtime, stress, sometimes <strong>temporary lay-offs</strong>.', 'Their own <strong>personal data</strong> may be leaked.'], econ: 'Labour income falls, which reduces <strong>consumption</strong> in the local economy.' },
    { n: 'Investors and lenders', pts: ['<strong>Share prices fall</strong>; dividends may be cut.', 'Banks see <strong>higher default risk</strong> and raise interest rates.'], econ: 'Higher risk raises the <strong>cost of capital</strong> for the firm and its <strong>whole sector</strong>.' },
    { n: 'Insurers', pts: ['Pay large <strong>claims</strong>.', 'Raise premiums for <strong>everyone</strong>; may exclude some risks.'], econ: '<strong>Correlated losses</strong> (many firms hit at once) make cyber risk <strong>hard to insure</strong>.' },
    { n: 'Government', pts: ['Costs of <strong>investigation</strong> and <strong>CERT-In response</strong>.', 'Lower <strong>tax revenue</strong>; sometimes <strong>support loans</strong> (UK: £1.5 billion guarantee for JLR).'], econ: 'Private losses become <strong>public costs</strong>, paid by <strong>taxpayers</strong>.' },
    { n: 'Wider economy', pts: ['Lower <strong>output (GDP)</strong> and <strong>productivity</strong>.', 'Loss of <strong>trust in digital markets</strong>; slower digital adoption.'], econ: 'If the firm is critical (bank, port, grid), the result is <strong>systemic risk</strong>.' }
  ];
  const rNodes = $('rippleNodes');
  const rInfo = $('rippleInfo');
  if (rNodes) {
    const cx = 280, cy = 215, R = 165;
    let lines = '', nodes = '';
    ripple.forEach((r, i) => {
      let x = cx, y = cy, rad = 52;
      if (i > 0) {
        const a = -Math.PI / 2 + (i - 1) * (2 * Math.PI / 7);
        x = cx + R * Math.cos(a) * 1.25; y = cy + R * Math.sin(a); rad = 46;
        lines += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(0)}" y2="${y.toFixed(0)}"/>`;
      }
      const words = r.n.split(' ');
      const lbl = words.length > 1 ? `<text x="${x}" y="${y - 3}">${words[0]}</text><text x="${x}" y="${y + 13}">${words.slice(1).join(' ')}</text>` : `<text x="${x}" y="${y + 5}">${r.n}</text>`;
      nodes += `<g class="rnode" data-i="${i}"><circle cx="${x}" cy="${y}" r="${rad}"${i === 0 ? ' style="fill:#fde8e8;stroke:#d64545"' : ''}/>${lbl}</g>`;
    });
    $('rippleLines').insertAdjacentHTML('beforeend', lines);
    rNodes.innerHTML = nodes;
    const showR = (i) => {
      rNodes.querySelectorAll('.rnode').forEach((g) => g.classList.toggle('on', +g.dataset.i === i));
      const r = ripple[i];
      rInfo.innerHTML = `<h3 style="margin-top:0">${r.n}</h3>${bullets(r.pts)}${econBox('Economics', [r.econ])}`;
      fade(rInfo);
    };
    rNodes.querySelectorAll('.rnode').forEach((g) => g.addEventListener('click', () => showR(+g.dataset.i)));
    showR(0);
  }

  /* ---------- Gordon–Loeb chart ---------- */
  const gsvg = $('glSvg');
  if (gsvg) {
    const W = 560, H = 330, x0 = 72, x1 = 540, y0 = 280, y1 = 20;
    const upd = () => {
      const L = +$('gL').value, v = +$('gV').value / 100;
      const EL = v * L;                                  // expected loss with no security
      const zmax = Math.max(EL * 0.6, 1);
      const z = (+$('gZ').value / 100) * zmax;
      const S = (q) => v / (1 + q);                      // breach probability after spending q
      const lossAt = (q) => S(q) * L;
      const tc = (q) => lossAt(q) + q;
      const zs = Math.max(0, Math.sqrt(v * L) - 1);      // optimum
      const ymax = EL * 1.08;
      const X = (q) => x0 + (q / zmax) * (x1 - x0);
      const Y = (c) => y0 - (c / ymax) * (y0 - y1);
      const path = (f) => { let d = ''; for (let k = 0; k <= 80; k++) { const q = (k / 80) * zmax; d += (k ? 'L' : 'M') + X(q).toFixed(1) + ' ' + Math.max(y1 - 5, Y(f(q))).toFixed(1) + ' '; } return d; };
      let h = '';
      for (let k = 0; k <= 4; k++) { const c = (ymax / 4) * k; h += `<line x1="${x0}" x2="${x1}" y1="${Y(c)}" y2="${Y(c)}" stroke="#e6ebf0"/><text x="${x0 - 8}" y="${Y(c) + 4}" text-anchor="end" font-size="14" fill="#7a8696">${c.toFixed(c < 10 ? 1 : 0)}</text>`; }
      for (let k = 0; k <= 4; k++) { const q = (zmax / 4) * k; h += `<text x="${X(q)}" y="${y0 + 18}" text-anchor="middle" font-size="14" fill="#7a8696">${q.toFixed(q < 10 ? 1 : 0)}</text>`; }
      h += `<line x1="${x0}" x2="${x1}" y1="${y0}" y2="${y0}" stroke="#9aa7b5"/><line x1="${x0}" x2="${x0}" y1="${y1}" y2="${y0}" stroke="#9aa7b5"/>`;
      h += `<text x="${(x0 + x1) / 2}" y="${H - 6}" text-anchor="middle" font-size="15" fill="#4a5666">Security spending z (₹ crore)</text>`;
      h += `<text x="14" y="${(y0 + y1) / 2}" font-size="15" fill="#4a5666" transform="rotate(-90 14 ${(y0 + y1) / 2})" text-anchor="middle">₹ crore</text>`;
      h += `<path d="${path(lossAt)}" fill="none" stroke="#d64545" stroke-width="2.5"/>`;
      h += `<path d="${path((q) => q)}" fill="none" stroke="#0e8a87" stroke-width="2.5"/>`;
      h += `<path d="${path(tc)}" fill="none" stroke="#0d2b45" stroke-width="3.5"/>`;
      h += `<line x1="${X(zs)}" x2="${X(zs)}" y1="${y0}" y2="${Y(tc(zs))}" stroke="#f0a020" stroke-dasharray="4 4"/>`;
      h += `<circle cx="${X(zs)}" cy="${Y(tc(zs))}" r="7" fill="#f0a020" stroke="#fff" stroke-width="2"/>`;
      h += `<text x="${X(zs) + 10}" y="${Y(tc(zs)) + 22}" font-size="15" font-weight="700" fill="#9a5b00">optimum</text>`;
      h += `<line x1="${X(z)}" x2="${X(z)}" y1="${y0}" y2="${y1}" stroke="#6b5bd2" stroke-width="1.5"/>`;
      h += `<circle cx="${X(z)}" cy="${Y(tc(z))}" r="6" fill="#6b5bd2" stroke="#fff" stroke-width="2"/>`;
      h += `<text x="${Math.min(X(z) + 6, x1 - 60)}" y="${y1 + 12}" font-size="15" font-weight="700" fill="#6b5bd2">you</text>`;
      gsvg.innerHTML = h;

      $('gLv').textContent = `₹${L} cr`; $('gVv').textContent = `${Math.round(v * 100)}%`; $('gZv').textContent = `₹${z.toFixed(2)} cr`;
      const net = EL - lossAt(z) - z, netStar = EL - tc(zs);
      const vd = $('gVerdict');
      const close = Math.abs(z - zs) <= zmax * 0.03;
      vd.className = 'verdict ' + (close ? 'notpays' : 'pays');
      vd.innerHTML = `<span class="big">${close ? 'At the optimum!' : z < zs ? 'Spending too little' : 'Spending too much'}</span>` +
        `Expected loss falls from ₹${EL.toFixed(2)} cr to ₹${lossAt(z).toFixed(2)} cr. Net benefit of your spending: <strong>₹${net.toFixed(2)} cr</strong>.<br>` +
        (zs > 0 ? `Best choice: spend <strong>₹${zs.toFixed(2)} cr</strong> (net benefit ₹${netStar.toFixed(2)} cr), which is <strong>${((zs / EL) * 100).toFixed(0)}%</strong> of the expected loss, below the 37% ceiling.` : 'Here the possible loss is so small that the best choice is to <strong>spend nothing</strong> and <strong>accept the risk</strong>.');
    };
    ['gL', 'gV', 'gZ'].forEach((id) => $(id).addEventListener('input', upd));
    upd();
  }

  /* ---------- Risk strategies ---------- */
  const risk = {
    reduce: { t: 'Reduce (mitigate) the risk', pts: ['Use <strong>controls</strong>: multi-factor authentication, <strong>offline backups</strong>, software updates, firewalls, network segmentation.', '<strong>Train staff</strong> to spot phishing; <strong>verify by phone</strong> before changing a supplier\'s bank details.', 'Prepare an <strong>incident response plan</strong> and practise it.'], econ: ['Spend on controls until the <strong>marginal cost</strong> of the next control equals the <strong>marginal benefit</strong> (the fall in expected loss).', 'This is the logic of the <strong>Gordon–Loeb model</strong> above.'] },
    transfer: { t: 'Transfer the risk', pts: ['Buy <strong>cyber insurance</strong>: it pays for recovery, legal costs, business interruption and sometimes customer claims.', 'Shift risk <strong>by contract</strong> to IT vendors and cloud providers.', 'India\'s cyber insurance market is <strong>small but growing fast</strong>.'], econ: ['Insurance <strong>pools risk</strong> across many firms, turning a large uncertain loss into a small certain premium.', 'But it creates <strong>moral hazard</strong> (insured firms take less care) and <strong>adverse selection</strong> (risky firms buy most). Insurers respond with <strong>security checks and deductibles</strong>.', 'Large <strong>correlated</strong> attacks (many firms hit at once) make cyber risk <strong>hard to insure</strong>.'] },
    avoid: { t: 'Avoid the risk', pts: ['<strong>Stop the risky activity</strong>: do not store card numbers; collect <strong>less personal data</strong>.', 'Keep critical machines <strong>off the internet</strong>.', 'Drop a risky vendor or product.'], econ: ['Avoiding risk has an <strong>opportunity cost</strong>: the profit from the activity given up.', 'The DPDP Act\'s <strong>data minimisation</strong> principle pushes firms to collect only what they need.'] },
    accept: { t: 'Accept (retain) the risk', pts: ['For <strong>small or unlikely</strong> losses, simply <strong>budget</strong> for them.', 'Keep a <strong>contingency fund</strong>.', 'Acceptance must be a <strong>conscious decision</strong>, not neglect.'], econ: ['Rational when the <strong>cost of control exceeds the expected loss</strong> it would prevent.', 'In the Gordon–Loeb chart, try <strong>L = ₹1 crore</strong>: the optimum is to spend <strong>nothing</strong>.'] }
  };
  const rkInfo = $('riskInfo');
  const showRisk = (k) => {
    document.querySelectorAll('#riskBtns button').forEach((b) => b.classList.toggle('active', b.dataset.r === k));
    const r = risk[k];
    rkInfo.innerHTML = `<h3 style="margin-top:0">${r.t}</h3>${bullets(r.pts)}${econBox('Economic logic', r.econ)}`;
    fade(rkInfo);
  };
  document.querySelectorAll('#riskBtns button').forEach((b) => b.addEventListener('click', () => showRisk(b.dataset.r)));
  if (rkInfo) showRisk('reduce');
})();
