// Interactive parts of the "Conceptual Framework of Information Systems" page.
// Explanations are bullet arrays with key terms in <strong>.
(function () {
  const $ = (id) => document.getElementById(id);
  const fade = (el) => { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = 'fadeUp .4s'; };
  const bullets = (arr) => `<ul class="pts">${arr.map((x) => `<li>${x}</li>`).join('')}</ul>`;

  /* ---------- DIKW pyramid ---------- */
  const dikw = {
    d: { name: 'Data', color: '#4b5563', def: ['<strong>Raw, unprocessed facts</strong> and figures.', 'Has <strong>no context</strong> and no meaning on its own.', 'It is the <strong>input</strong> to an information system.'], ex: ['"Rice, 5 kg, ₹350, 10:42 am" on each of <strong>300 bills</strong> this week.'], q: 'Answers nothing on its own.' },
    i: { name: 'Information', color: '#0e8a87', def: ['Data that has been <strong>processed, organised and given context</strong>.', 'It is <strong>meaningful and useful</strong> for decisions.', 'It is the <strong>output</strong> of an information system.'], ex: ['"Rice sales this month are <strong>18% higher</strong> than last month."'], q: 'Answers who, what, where and when.' },
    k: { name: 'Knowledge', color: '#1f6fb2', def: ['Information <strong>combined with experience</strong>.', 'You understand <strong>patterns and causes</strong>.'], ex: ['"Rice sales <strong>always rise two weeks before Diwali</strong>."'], q: 'Answers how and why.' },
    w: { name: 'Wisdom', color: '#6b5bd2', def: ['Using knowledge <strong>with judgement</strong> to make <strong>good decisions</strong>.', 'The <strong>highest level</strong>: it leads to action.'], ex: ['"<strong>Order 50 kg extra rice now</strong>, before wholesale prices rise, and offer a festival combo."'], q: 'Answers what we should do.' }
  };
  const dInfo = $('dikwInfo');
  const showDikw = (k) => {
    document.querySelectorAll('.dikw-level').forEach((g) => g.classList.toggle('on', g.dataset.k === k));
    const d = dikw[k];
    dInfo.innerHTML = `<h3 style="color:${d.color}">${d.name}</h3>${bullets(d.def)}<div class="callout" style="margin:10px 0"><strong class="tag">Kirana shop example</strong>${bullets(d.ex)}</div><p style="margin:0;color:var(--ink-soft)"><strong>${d.q}</strong></p>`;
    fade(dInfo);
  };
  document.querySelectorAll('.dikw-level').forEach((g) => g.addEventListener('click', () => showDikw(g.dataset.k)));
  if (dInfo) showDikw('d');

  /* ---------- Data → information demo ---------- */
  const items = [['Rice', 42], ['Atta', 30], ['Oil', 18], ['Sugar', 24], ['Dal', 15]];
  const prices = { Rice: 70, Atta: 45, Oil: 160, Sugar: 46, Dal: 120 };
  const bills = [];
  items.forEach(([n, q]) => { for (let i = 0; i < Math.ceil(q / 6); i++) bills.push(n); });
  for (let i = bills.length - 1; i > 0; i--) { const j = (i * 7) % (i + 1); [bills[i], bills[j]] = [bills[j], bills[i]]; }
  const raw = $('rawBills');
  const barsEl = $('bars');
  const labels = $('barLabels');
  const insight = $('insight');
  const fill = () => {
    raw.innerHTML = '';
    bills.forEach((b, i) => {
      const s = document.createElement('span');
      s.className = 'bill';
      const qty = (i % 3) + 1;
      s.textContent = `${b} ×${qty} ₹${prices[b] * qty}`;
      raw.appendChild(s);
    });
    barsEl.innerHTML = items.map(([n]) => `<div class="bar" data-n="${n}"><span></span></div>`).join('');
    labels.innerHTML = items.map(([n]) => `<div>${n}</div>`).join('');
    insight.classList.remove('show');
  };
  if (raw) {
    fill();
    $('processBtn').addEventListener('click', () => {
      raw.querySelectorAll('.bill').forEach((b, i) => setTimeout(() => b.classList.add('fly'), i * 40));
      const max = Math.max(...items.map((x) => x[1]));
      setTimeout(() => {
        barsEl.querySelectorAll('.bar').forEach((bar, i) => {
          bar.style.height = (items[i][1] / max) * 120 + 'px';
          bar.querySelector('span').textContent = items[i][1] + ' units';
          if (i === 0) bar.style.background = 'var(--amber)';
        });
      }, bills.length * 40 + 300);
      setTimeout(() => insight.classList.add('show'), bills.length * 40 + 1500);
    });
    $('resetBtn').addEventListener('click', fill);
  }

  /* ---------- IPO cycle ---------- */
  const examples = {
    kirana: {
      input: ['Items <strong>scanned with a barcode reader</strong>.', '<strong>Quantities</strong> and the customer\'s <strong>payment mode</strong> (cash or UPI).'],
      process: ['<strong>Look up each price</strong> and add them up.', '<strong>Calculate GST</strong>.', '<strong>Reduce stock</strong> for each item sold.'],
      output: ['<strong>Printed bill</strong> and a <strong>UPI QR code</strong> for payment.', '<strong>End-of-day sales report</strong> for the owner.'],
      storage: ['<strong>Product list, prices, stock levels</strong> and <strong>every sale</strong> saved in the shop\'s database.'],
      feedback: ['<strong>"Low stock" alert</strong> for rice → owner <strong>reorders</strong>.', '<strong>Slow-selling items</strong> are put on discount.']
    },
    atm: {
      input: ['<strong>Debit card</strong>, <strong>PIN</strong> and the <strong>amount</strong> to withdraw.'],
      process: ['The bank\'s server <strong>checks the PIN</strong>.', 'It <strong>checks your balance</strong> and daily limit.', 'It <strong>debits your account</strong>.'],
      output: ['<strong>Cash</strong> and a <strong>printed receipt</strong>.', 'An <strong>SMS</strong> to your registered mobile.'],
      storage: ['<strong>Account balance updated</strong>.', '<strong>Every transaction is logged</strong> for audit.'],
      feedback: ['<strong>"Cash running low"</strong> alert → bank <strong>refills the ATM</strong>.', '<strong>Unusual withdrawals</strong> trigger <strong>fraud checks</strong>.']
    },
    irctc: {
      input: ['<strong>From and to stations</strong>, date and class.', '<strong>Passenger names and ages</strong>, and <strong>online payment</strong>.'],
      process: ['<strong>Check seat availability</strong>.', '<strong>Apply fare and quota rules</strong>.', '<strong>Allot a berth</strong> or a waiting-list number.'],
      output: ['<strong>E-ticket with PNR number</strong>.', '<strong>SMS confirmation</strong> and the final <strong>reservation chart</strong>.'],
      storage: ['The <strong>reservation database</strong> for every train, seat and passenger.'],
      feedback: ['<strong>Long waiting lists</strong> on a route → Railways <strong>adds coaches or runs special trains</strong>.']
    },
    gst: {
      input: ['Businesses <strong>upload their sales invoices (GSTR-1)</strong> on the GST portal.'],
      process: ['GSTN <strong>matches each seller\'s invoices</strong> with the buyer\'s records.', 'It works out <strong>tax due</strong> and <strong>input tax credit</strong>.'],
      output: ['<strong>Statements for buyers (GSTR-2B)</strong> and <strong>tax payable</strong>.', '<strong>Revenue reports</strong> for the government.'],
      storage: ['<strong>Crores of invoices</strong> stored in the GSTN database.'],
      feedback: ['<strong>Mismatched invoices are flagged</strong> and notices sent.', 'Collection data <strong>informs tax policy</strong>.']
    }
  };
  const stageInfo = {
    input: ['Stage 1 · Input', ['<strong>Data is captured</strong> from the environment and entered into the system.', 'Devices: keyboard, scanner, card reader, sensor, online form.', '<strong>Garbage in, garbage out:</strong> wrong input means wrong output.']],
    process: ['Stage 2 · Processing', ['Data is <strong>classified, sorted, calculated, summarised or analysed</strong>.', 'This is where <strong>data becomes information</strong>.']],
    output: ['Stage 3 · Output', ['<strong>Information is delivered</strong> to the people or systems that need it.', 'Forms: <strong>reports, screens, receipts, alerts</strong>.']],
    storage: ['Stage 4 · Storage', ['Data and information are <strong>saved in files and databases</strong>.', 'They can be <strong>retrieved and processed again</strong> later.']],
    feedback: ['Stage 5 · Feedback and control', ['<strong>Output is compared with goals.</strong>', 'If there is a gap, managers <strong>correct the inputs or the processing</strong>.', 'This makes the system <strong>self-correcting</strong>.']]
  };
  let ex = 'kirana', currentStage = 'input';
  const panel = $('ipoPanel');
  const showStage = (s) => {
    currentStage = s;
    document.querySelectorAll('.ipo-box').forEach((b) => b.classList.toggle('on', b.dataset.s === s));
    const [title, body] = stageInfo[s];
    panel.innerHTML = `<div class="stage">${title}</div>${bullets(body)}<div class="example"><strong>In this example:</strong>${bullets(examples[ex][s])}</div>`;
    fade(panel);
  };
  document.querySelectorAll('.ipo-box').forEach((b) => { b.style.cursor = 'pointer'; b.addEventListener('click', () => showStage(b.dataset.s)); });
  document.querySelectorAll('#ipoExamples button').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('#ipoExamples button').forEach((x) => x.classList.toggle('active', x === b));
    ex = b.dataset.ex; showStage(currentStage);
  }));
  if (panel) showStage('input');

  const packet = $('packet');
  // waypoints run along box edges so the dot never covers a label
  const route = [
    { s: 'input', pts: [[105, 170]] },
    { s: 'process', pts: [[310, 170]] },
    { s: 'storage', pts: [[310, 320]] },
    { s: 'output', pts: [[310, 170], [517, 170]] },
    { s: 'feedback', pts: [[520, 112], [390, 112]] },
    { s: 'input', pts: [[390, 56], [100, 56], [100, 112], [105, 170]] }
  ];
  let running = false;
  const moveTo = (x, y) => new Promise((res) => {
    const sx = +packet.getAttribute('cx'), sy = +packet.getAttribute('cy');
    const t0 = performance.now(), dur = 550;
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / dur), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      packet.setAttribute('cx', sx + (x - sx) * e); packet.setAttribute('cy', sy + (y - sy) * e);
      k < 1 ? requestAnimationFrame(tick) : res();
    };
    requestAnimationFrame(tick);
  });
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const runBtn = $('ipoRun');
  if (runBtn) runBtn.addEventListener('click', async () => {
    if (running) return;
    running = true; runBtn.disabled = true;
    packet.setAttribute('cx', 105); packet.setAttribute('cy', 170); packet.setAttribute('opacity', 1);
    for (const step of route) {
      for (const [x, y] of step.pts) await moveTo(x, y);
      showStage(step.s);
      await wait(2600);
    }
    packet.setAttribute('opacity', 0);
    running = false; runBtn.disabled = false;
  });

  /* ---------- Component wheel ---------- */
  const comps = [
    { k: 'Hardware', c: '#4b5563', what: ['The <strong>physical equipment</strong> that inputs, processes, stores and outputs data.', '<strong>Input devices</strong> (keyboard, scanner), <strong>processing</strong> (CPU), <strong>storage</strong> (disks), <strong>output</strong> (screen, printer).'], ex: ['Computers, <strong>servers</strong>, smartphones, <strong>POS machines</strong>, barcode scanners, printers.'], risk: ['<strong>Theft of laptops</strong>, physical damage, <strong>power failure</strong>.', '<strong>Infected USB drives</strong> plugged into office computers.'] },
    { k: 'Software', c: '#1f6fb2', what: ['The <strong>instructions</strong> that tell hardware what to do.', '<strong>System software</strong> runs the machine.', '<strong>Application software</strong> does the user\'s job.'], ex: ['System: <strong>Windows, Android, Linux</strong>.', 'Application: <strong>Tally, MS Excel, SAP, UPI apps</strong>.'], risk: ['<strong>Bugs and unpatched flaws</strong>.', '<strong>Malware</strong>, and <strong>pirated software</strong> carrying viruses.'] },
    { k: 'Data', c: '#0e8a87', what: ['The <strong>raw facts</strong> the system works on.', 'Organised in <strong>files and databases</strong>.', 'Often the <strong>most valuable asset</strong>: hardware can be replaced, lost data often cannot.'], ex: ['<strong>Customer records</strong>, <strong>account balances</strong>, stock levels, employee details.'], risk: ['<strong>Theft and leakage</strong>, <strong>unauthorised change</strong>, deletion.', '<strong>Ransomware</strong> that locks data.'] },
    { k: 'Networks', c: '#2e9d5b', what: ['The <strong>communication links</strong> that connect computers.', 'Let them <strong>share data and resources</strong>.'], ex: ['<strong>Internet</strong>, office <strong>LAN</strong>, <strong>Wi-Fi</strong>, mobile data (<strong>4G/5G</strong>), <strong>VPNs</strong>.'], risk: ['<strong>Eavesdropping</strong> on unsecured Wi-Fi.', '<strong>Denial-of-service (DDoS)</strong> attacks.', 'Intruders entering through <strong>open ports</strong>.'] },
    { k: 'People', c: '#6b5bd2', what: ['<strong>Everyone who builds, runs and uses</strong> the system.', '<strong>End users</strong> and <strong>IT specialists</strong>.', 'Usually the <strong>weakest link</strong> in security.'], ex: ['Cashiers, managers, <strong>customers</strong>, programmers, <strong>system administrators</strong>.'], risk: ['<strong>Phishing</strong> and <strong>weak passwords</strong>.', '<strong>Carelessness</strong>, and <strong>insiders misusing access</strong>.'] },
    { k: 'Procedures', c: '#f0a020', what: ['The <strong>rules, policies and instructions</strong>.', 'Explain how to <strong>use, operate and maintain</strong> the system.'], ex: ['<strong>Password policy</strong>, <strong>daily backup routine</strong>.', '<strong>Who can approve payments</strong>, what to do <strong>after a breach</strong>.'], risk: ['<strong>No backup policy</strong>, <strong>shared passwords</strong>.', '<strong>No incident response plan</strong>.'] }
  ];
  const wheel = $('wheel');
  const wInfo = $('wheelInfo');
  if (wheel) {
    const NS = 'http://www.w3.org/2000/svg';
    const cx = 200, cy = 200, R = 180, r = 70, n = comps.length;
    const pt = (rad, a) => [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
    const show = (i) => {
      wheel.querySelectorAll('.seg').forEach((s, si) => s.classList.toggle('on', si === i));
      const c = comps[i];
      wInfo.innerHTML = `<h3 style="color:${c.c}">${c.k}</h3>${bullets(c.what)}<h4 style="margin:10px 0 6px">Examples</h4>${bullets(c.ex)}<div class="callout warn" style="margin:0"><strong class="tag">Security risk</strong>${bullets(c.risk)}</div>`;
      fade(wInfo);
    };
    comps.forEach((c, i) => {
      const a0 = (i / n) * Math.PI * 2 - Math.PI / 2, a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2;
      const [x0, y0] = pt(R, a0), [x1, y1] = pt(R, a1), [x2, y2] = pt(r, a1), [x3, y3] = pt(r, a0);
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'seg');
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', `M${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1} L${x2} ${y2} A${r} ${r} 0 0 0 ${x3} ${y3} Z`);
      p.setAttribute('fill', c.c);
      const [tx, ty] = pt((R + r) / 2, (a0 + a1) / 2);
      const t = document.createElementNS(NS, 'text');
      t.setAttribute('x', tx); t.setAttribute('y', ty + 5); t.setAttribute('text-anchor', 'middle');
      t.textContent = c.k;
      g.append(p, t);
      g.addEventListener('click', () => show(i));
      wheel.appendChild(g);
    });
    const hub = document.createElementNS(NS, 'g');
    hub.innerHTML = `<circle cx="${cx}" cy="${cy}" r="${r - 6}" fill="#0d2b45"/><text x="${cx}" y="${cy - 4}" text-anchor="middle" fill="#fff" font-weight="700" font-size="14">Information</text><text x="${cx}" y="${cy + 14}" text-anchor="middle" fill="#fff" font-weight="700" font-size="14">System</text>`;
    wheel.appendChild(hub);
    show(0);
  }

  /* ---------- IS pyramid ---------- */
  const types = {
    tps: { name: 'Transaction Processing System (TPS)', c: '#4b5563', job: ['Records the <strong>routine, day-to-day transactions</strong> of the organisation.', 'Works <strong>quickly and accurately</strong> with <strong>very high volumes</strong>.', 'It is the <strong>foundation</strong>: it feeds data to every other system.'], level: 'Operational (bottom)', users: 'Clerks, cashiers, operators', decision: '<strong>Structured</strong>: rules are fixed and known', ex: 'ATM withdrawals, supermarket billing, payroll, IRCTC booking, attendance marking' },
    mis: { name: 'Management Information System (MIS)', c: '#0e8a87', job: ['<strong>Summarises TPS data</strong> into <strong>regular reports</strong>.', 'Helps managers <strong>track performance against plans</strong>.', 'Produces <strong>scheduled</strong>, <strong>exception</strong> and <strong>on-demand</strong> reports.'], level: 'Middle management (tactical)', users: 'Department and branch managers', decision: '<strong>Structured</strong>, for planning and control', ex: 'Monthly branch-wise sales report, weekly inventory report, students below 75% attendance' },
    dss: { name: 'Decision Support System (DSS)', c: '#1f6fb2', job: ['Combines <strong>data with models</strong> (statistical, financial, optimisation).', 'Lets managers <strong>test alternatives before deciding</strong>.', 'Supports <strong>"what if"</strong> and <strong>sensitivity analysis</strong>.'], level: 'Middle and senior management', users: 'Managers and analysts', decision: '<strong>Semi-structured</strong>: needs judgement', ex: 'Pricing model, loan-approval scoring, choosing a store location, crop insurance risk model' },
    eis: { name: 'Executive Information System (EIS)', c: '#6b5bd2', job: ['Gives senior executives an <strong>easy dashboard of key indicators</strong>.', 'Draws on <strong>internal summaries and external data</strong> (markets, competitors, the economy).', 'Supports <strong>long-term strategy</strong>.'], level: 'Top management (strategic)', users: 'CEO, directors, the board', decision: '<strong>Unstructured</strong>, long-term, strategic', ex: 'CEO dashboard of market share, profit trends and competitor moves across all regions' }
  };
  const pInfo = $('pyrInfo');
  const showType = (t) => {
    document.querySelectorAll('.pyr-level').forEach((g) => g.classList.toggle('on', g.dataset.t === t));
    const d = types[t];
    pInfo.innerHTML = `<h3 style="color:${d.c}">${d.name}</h3>${bullets(d.job)}<dl class="kv"><dt>Level</dt><dd>${d.level}</dd><dt>Users</dt><dd>${d.users}</dd><dt>Decisions</dt><dd>${d.decision}</dd><dt>Examples</dt><dd>${d.ex}</dd></dl>`;
    fade(pInfo);
  };
  document.querySelectorAll('.pyr-level').forEach((g) => g.addEventListener('click', () => showType(g.dataset.t)));
  if (pInfo) showType('tps');

  /* ---------- Sorting game ---------- */
  const game = [
    ['A customer withdraws ₹2,000 from an ATM', 'TPS', 'Recording a <strong>single routine transaction</strong> is TPS work.'],
    ['The branch manager gets a monthly report of sales by product', 'MIS', 'A <strong>regular summary report</strong> for a middle manager is MIS.'],
    ['"What happens to profit if we cut prices by 10%?"', 'DSS', 'Testing alternatives with a model is <strong>"what if" analysis</strong>: DSS.'],
    ['The CEO checks a dashboard of market share against rivals', 'EIS', '<strong>Strategic summary view with external data</strong> for top management: EIS.'],
    ['Processing salaries for 500 employees', 'TPS', 'Payroll is a <strong>routine, rule-based</strong> transaction process.'],
    ['A weekly report listing items that are below reorder level', 'MIS', 'An <strong>exception report</strong> for managers is a classic MIS output.'],
    ['A bank scores a loan application using a credit model', 'DSS', 'A <strong>model supports a semi-structured</strong> lending decision.'],
    ['Booking a train ticket on IRCTC', 'TPS', 'Each booking is a <strong>transaction</strong> recorded by a TPS.'],
    ['The board reviews 5-year profit trends across all countries', 'EIS', '<strong>Long-term strategic overview</strong> for the board: EIS.'],
    ['Choosing where to open a new store using population and income data', 'DSS', 'Comparing options <strong>with data and models</strong> is DSS.'],
    ['A college lists students with attendance below 75%', 'MIS', 'A <strong>summary exception report</strong> from transaction data: MIS.'],
    ['A supermarket cashier scans items at the billing counter', 'TPS', '<strong>Point-of-sale billing</strong> is transaction processing.']
  ];
  const sgItem = $('sgItem');
  if (sgItem) {
    let order = game.map((_, i) => i).sort(() => Math.random() - .5), idx = 0, score = 0, tries = 0;
    const btns = document.querySelectorAll('#sgOpts button');
    const next = $('sgNext');
    const fb = $('sgFeedback');
    const load = () => {
      if (idx >= order.length) {
        sgItem.textContent = `Finished! You scored ${score} out of ${tries}.`;
        btns.forEach((b) => (b.disabled = true));
        next.textContent = 'Play again ↻'; next.style.display = 'inline-flex';
        fb.innerHTML = score >= 10 ? '<strong>Excellent:</strong> you clearly understand the pyramid.' : 'Click the <strong>pyramid levels</strong> above to revise, then play again.';
        return;
      }
      sgItem.textContent = game[order[idx]][0];
      fb.textContent = '';
      btns.forEach((b) => { b.disabled = false; b.classList.remove('right', 'wrong'); });
      next.style.display = 'none';
    };
    btns.forEach((b) => b.addEventListener('click', () => {
      const [, ans, why] = game[order[idx]];
      tries++;
      const ok = b.dataset.a === ans;
      if (ok) score++;
      btns.forEach((x) => { x.disabled = true; if (x.dataset.a === ans) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
      fb.innerHTML = (ok ? '<strong style="color:var(--green)">Correct.</strong> ' : `<strong style="color:var(--red)">It's ${ans}.</strong> `) + why;
      $('sgScore').textContent = `${score} / ${tries}`;
      next.textContent = 'Next example ▶'; next.style.display = 'inline-flex';
    }));
    next.addEventListener('click', () => {
      if (idx >= order.length) { order = order.sort(() => Math.random() - .5); idx = 0; score = 0; tries = 0; $('sgScore').textContent = '0 / 0'; }
      else idx++;
      load();
    });
    load();
  }

  /* ---------- CIA attack simulator ---------- */
  const attacks = [
    { t: 'Hacker steals a company\'s customer list and sells it online', b: ['C'], why: ['Private data is seen by people who should not see it: <strong>confidentiality is broken</strong>.', 'The data itself is <strong>unchanged</strong> and still <strong>available</strong>.'] },
    { t: 'An employee secretly changes marks in the exam database', b: ['I'], why: ['The data is <strong>no longer accurate or trustworthy</strong>: <strong>integrity is broken</strong>.', 'This is an <strong>insider attack</strong>.'] },
    { t: 'Ransomware locks a hospital\'s patient records', b: ['A', 'C'], why: ['Doctors <strong>cannot open the records</strong>: <strong>availability is broken</strong>.', 'Modern ransomware gangs also <strong>copy the data</strong> and threaten to publish it, so <strong>confidentiality</strong> is broken too.', 'This happened at <strong>AIIMS Delhi in 2022</strong>.'] },
    { t: 'A flood of fake traffic (DDoS) crashes a bank\'s website', b: ['A'], why: ['Genuine customers <strong>cannot use the service</strong>: <strong>availability is broken</strong>.', '<strong>No data</strong> is stolen or changed.'] },
    { t: 'A fraudster edits an emailed invoice to change the bank account number', b: ['I'], why: ['The message was <strong>altered in transit</strong>, so the buyer <strong>pays the wrong account</strong>.', '<strong>Integrity is broken.</strong>'] },
    { t: 'Someone reads your WhatsApp chats on your unlocked phone', b: ['C'], why: ['An <strong>unauthorised person</strong> sees private information: <strong>confidentiality is broken</strong>.', 'Prevention: <strong>screen lock</strong> and <strong>app lock</strong>.'] }
  ];
  const ab = $('attackBtns');
  if (ab) {
    attacks.forEach((a) => {
      const b = document.createElement('button');
      b.textContent = a.t;
      b.addEventListener('click', () => {
        ab.querySelectorAll('button').forEach((x) => x.classList.toggle('active', x === b));
        document.querySelectorAll('.cia-vertex').forEach((v) => {
          v.classList.remove('broken'); void v.getBoundingClientRect();
          if (a.b.includes(v.dataset.v)) v.classList.add('broken');
        });
        const r = $('ciaResult');
        r.innerHTML = bullets(a.why);
        fade(r);
      });
      ab.appendChild(b);
    });
  }
})();
