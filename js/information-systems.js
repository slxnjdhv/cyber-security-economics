// Interactive parts of the "Conceptual Framework of Information Systems" page.
(function () {
  const $ = (id) => document.getElementById(id);
  const fade = (el) => { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = 'fadeUp .4s'; };

  /* ---------- DIKW pyramid ---------- */
  const dikw = {
    d: { name: 'Data', color: '#4b5563', def: 'Raw, unprocessed facts and figures with no context.', ex: '"Rice, 5 kg, ₹350, 10:42 am" on each of 300 bills this week.', q: 'Answers nothing on its own.' },
    i: { name: 'Information', color: '#0e8a87', def: 'Data that has been processed, organised and given context, so it is meaningful.', ex: '"Rice sales this month are 18% higher than last month."', q: 'Answers who, what, where, when.' },
    k: { name: 'Knowledge', color: '#1f6fb2', def: 'Information combined with experience, so you understand patterns and causes.', ex: '"Rice sales always rise two weeks before Diwali."', q: 'Answers how and why.' },
    w: { name: 'Wisdom', color: '#6b5bd2', def: 'Using knowledge with judgement to make good decisions.', ex: '"Order 50 kg extra rice now, before wholesale prices rise, and offer a festival combo."', q: 'Answers what should we do.' }
  };
  const dInfo = $('dikwInfo');
  const showDikw = (k) => {
    document.querySelectorAll('.dikw-level').forEach((g) => g.classList.toggle('on', g.dataset.k === k));
    const d = dikw[k];
    dInfo.innerHTML = `<h3 style="color:${d.color}">${d.name}</h3><p>${d.def}</p><div class="callout" style="margin:10px 0"><strong class="tag">Kirana shop example</strong>${d.ex}</div><p style="margin:0;color:var(--ink-soft)"><strong>${d.q}</strong></p>`;
    fade(dInfo);
  };
  document.querySelectorAll('.dikw-level').forEach((g) => g.addEventListener('click', () => showDikw(g.dataset.k)));
  if (dInfo) showDikw('d');

  /* ---------- Data → information demo ---------- */
  const items = [['Rice', 42], ['Atta', 30], ['Oil', 18], ['Sugar', 24], ['Dal', 15]];
  const prices = { Rice: 70, Atta: 45, Oil: 160, Sugar: 46, Dal: 120 };
  const bills = [];
  items.forEach(([n, q]) => { for (let i = 0; i < Math.ceil(q / 6); i++) bills.push(n); });
  // shuffle deterministically
  bills.sort((a, b) => (a + b).length % 3 - 1);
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
      input: ['Items scanned with a barcode reader, quantities, customer\'s payment mode (cash or UPI).'],
      process: ['Look up each price, add them, calculate GST, reduce stock for each item sold.'],
      output: ['Printed bill, UPI QR code for payment, end-of-day sales report.'],
      storage: ['Product list, prices, stock levels and every sale saved in the shop\'s database.'],
      feedback: ['"Low stock" alert for rice → owner reorders. Slow-selling items are put on discount.']
    },
    atm: {
      input: ['Debit card, PIN and the amount you want to withdraw.'],
      process: ['The bank\'s server checks the PIN, checks your balance and daily limit, and debits your account.'],
      output: ['Cash, a printed receipt, and an SMS to your registered mobile.'],
      storage: ['Account balance updated; every transaction is logged for audit.'],
      feedback: ['"Cash running low" alert → bank refills the ATM. Unusual withdrawals trigger fraud checks.']
    },
    irctc: {
      input: ['From and to stations, date, class, passenger names and ages, and online payment.'],
      process: ['Check seat availability, apply fare and quota rules, allot a berth or a waiting-list number.'],
      output: ['E-ticket with PNR number, SMS confirmation, final reservation chart.'],
      storage: ['The reservation database for every train, seat and passenger.'],
      feedback: ['Long waiting lists on a route → Railways adds coaches or runs special trains.']
    },
    gst: {
      input: ['Businesses upload their sales invoices (GSTR-1) on the GST portal.'],
      process: ['GSTN matches each seller\'s invoices with the buyer\'s records and works out tax due and input tax credit.'],
      output: ['Statements for buyers (GSTR-2B), tax payable, and revenue reports for the government.'],
      storage: ['Crores of invoices stored in the GSTN database.'],
      feedback: ['Mismatched invoices are flagged and notices sent. Collection data informs tax policy.']
    }
  };
  const stageInfo = {
    input: ['Stage 1 · Input', 'Data is captured from the environment and entered into the system. Garbage in, garbage out: wrong input means wrong output.'],
    process: ['Stage 2 · Processing', 'Data is classified, sorted, calculated, summarised or analysed so that it becomes information.'],
    output: ['Stage 3 · Output', 'Information is delivered to the people or systems that need it, in a useful form: reports, screens, receipts, alerts.'],
    storage: ['Stage 4 · Storage', 'Data and information are saved in files and databases so they can be retrieved and processed again later.'],
    feedback: ['Stage 5 · Feedback and control', 'Output is compared with goals. If there is a gap, managers correct the inputs or the processing.']
  };
  let ex = 'kirana', currentStage = 'input';
  const panel = $('ipoPanel');
  const showStage = (s) => {
    currentStage = s;
    document.querySelectorAll('.ipo-box').forEach((b) => b.classList.toggle('on', b.dataset.s === s));
    const [title, body] = stageInfo[s];
    panel.innerHTML = `<div class="stage">${title}</div><p style="margin:.4em 0">${body}</p><div class="example"><strong>In this example:</strong> ${examples[ex][s][0]}</div>`;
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
      await wait(1900);
    }
    packet.setAttribute('opacity', 0);
    running = false; runBtn.disabled = false;
  });

  /* ---------- Component wheel ---------- */
  const comps = [
    { k: 'Hardware', c: '#4b5563', what: 'The physical equipment that inputs, processes, stores and outputs data.', ex: 'Computers, servers, smartphones, POS machines, barcode scanners, printers, storage drives.', risk: 'Theft of laptops, damage, power failure, infected USB drives.' },
    { k: 'Software', c: '#1f6fb2', what: 'The instructions that tell hardware what to do. System software runs the machine; application software does the user\'s job.', ex: 'Windows, Android (system); Tally, MS Excel, SAP, UPI apps (application).', risk: 'Bugs, unpatched flaws, malware, pirated software carrying viruses.' },
    { k: 'Data', c: '#0e8a87', what: 'The raw facts the system works on, organised in files and databases. Often the most valuable asset.', ex: 'Customer records, account balances, stock levels, employee details.', risk: 'Theft, leakage, unauthorised change, deletion, ransomware.' },
    { k: 'Networks', c: '#2e9d5b', what: 'The communication links that connect computers so they can share data and resources.', ex: 'Internet, office LAN, Wi-Fi, mobile data (4G/5G), VPNs.', risk: 'Eavesdropping on unsecured Wi-Fi, denial-of-service attacks, intruders entering through open ports.' },
    { k: 'People', c: '#6b5bd2', what: 'Everyone who builds, runs and uses the system: end users and IT specialists.', ex: 'Cashiers, managers, customers, programmers, system administrators.', risk: 'Phishing, weak passwords, carelessness, insiders misusing access.' },
    { k: 'Procedures', c: '#f0a020', what: 'The rules, policies and instructions for using, operating and maintaining the system.', ex: 'Password policy, daily backup routine, who can approve payments, what to do after a breach.', risk: 'No backup policy, shared passwords, no incident response plan.' }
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
      wInfo.innerHTML = `<h3 style="color:${c.c}">${c.k}</h3><p>${c.what}</p><p><strong>Examples:</strong> ${c.ex}</p><div class="callout warn" style="margin:0"><strong class="tag">Security risk</strong>${c.risk}</div>`;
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
    tps: { name: 'Transaction Processing System (TPS)', c: '#4b5563', level: 'Operational (bottom)', users: 'Clerks, cashiers, operators', decision: 'Structured: rules are fixed and known in advance', job: 'Records the routine, day-to-day transactions of the organisation, quickly and accurately. It is the foundation that feeds every other system.', ex: 'ATM withdrawals, supermarket billing, payroll, IRCTC booking, attendance marking.' },
    mis: { name: 'Management Information System (MIS)', c: '#0e8a87', level: 'Middle management (tactical)', users: 'Department and branch managers', decision: 'Structured, for planning and control', job: 'Summarises TPS data into regular reports, so managers can track performance against plans and spot exceptions.', ex: 'Monthly branch-wise sales report, weekly inventory report, list of students below 75% attendance.' },
    dss: { name: 'Decision Support System (DSS)', c: '#1f6fb2', level: 'Middle and senior management', users: 'Managers and analysts', decision: 'Semi-structured: needs judgement, uses "what if" analysis', job: 'Combines data with models (statistical, financial, optimisation) so managers can test alternatives before deciding.', ex: 'Pricing model, loan-approval scoring, choosing a new store location, crop insurance risk model.' },
    eis: { name: 'Executive Information System (EIS)', c: '#6b5bd2', level: 'Top management (strategic)', users: 'CEO, directors, the board', decision: 'Unstructured, long-term, strategic', job: 'Gives senior executives an easy dashboard of key indicators, drawing on internal summaries and external data (markets, competitors, the economy).', ex: 'CEO dashboard of market share, profit trends and competitor moves across all regions.' }
  };
  const pInfo = $('pyrInfo');
  const showType = (t) => {
    document.querySelectorAll('.pyr-level').forEach((g) => g.classList.toggle('on', g.dataset.t === t));
    const d = types[t];
    pInfo.innerHTML = `<h3 style="color:${d.c}">${d.name}</h3><p>${d.job}</p><dl class="kv"><dt>Level</dt><dd>${d.level}</dd><dt>Users</dt><dd>${d.users}</dd><dt>Decisions</dt><dd>${d.decision}</dd><dt>Examples</dt><dd>${d.ex}</dd></dl>`;
    fade(pInfo);
  };
  document.querySelectorAll('.pyr-level').forEach((g) => g.addEventListener('click', () => showType(g.dataset.t)));
  if (pInfo) showType('tps');

  /* ---------- Sorting game ---------- */
  const game = [
    ['A customer withdraws ₹2,000 from an ATM', 'TPS', 'Recording a single routine transaction is TPS work.'],
    ['The branch manager gets a monthly report of sales by product', 'MIS', 'A regular summary report for a middle manager is MIS.'],
    ['"What happens to profit if we cut prices by 10%?"', 'DSS', 'Testing alternatives with a model is "what if" analysis: DSS.'],
    ['The CEO checks a dashboard of market share against rivals', 'EIS', 'Strategic, summary view with external data for top management: EIS.'],
    ['Processing salaries for 500 employees', 'TPS', 'Payroll is a routine, rule-based transaction process.'],
    ['A weekly report listing items that are below reorder level', 'MIS', 'An exception report for managers is a classic MIS output.'],
    ['A bank scores a loan application using a credit model', 'DSS', 'A model supports a semi-structured lending decision.'],
    ['Booking a train ticket on IRCTC', 'TPS', 'Each booking is a transaction recorded by a TPS.'],
    ['The board reviews 5-year profit trends across all countries', 'EIS', 'Long-term strategic overview for the board: EIS.'],
    ['Choosing where to open a new store using population and income data', 'DSS', 'Comparing locations with data and models is DSS.'],
    ['A college lists students with attendance below 75%', 'MIS', 'A summary exception report from transaction data: MIS.'],
    ['A supermarket cashier scans items at the billing counter', 'TPS', 'Point-of-sale billing is transaction processing.']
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
        fb.textContent = score >= 10 ? 'Excellent: you clearly understand the pyramid.' : 'Click the pyramid levels above to revise, then play again.';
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
    { t: 'Hacker steals a company\'s customer list and sells it online', b: ['C'], why: 'Private data is now seen by people who should not see it: <strong>confidentiality</strong> is broken. The data itself is unchanged and still available.' },
    { t: 'An employee secretly changes marks in the exam database', b: ['I'], why: 'The data is no longer accurate or trustworthy: <strong>integrity</strong> is broken.' },
    { t: 'Ransomware locks a hospital\'s patient records', b: ['A', 'C'], why: 'Doctors cannot open the records: <strong>availability</strong> is broken. Modern ransomware gangs also copy the data and threaten to publish it, breaking <strong>confidentiality</strong> too. This happened at AIIMS Delhi in 2022.' },
    { t: 'A flood of fake traffic (DDoS) crashes a bank\'s website', b: ['A'], why: 'Genuine customers cannot use the service: <strong>availability</strong> is broken. No data is stolen or changed.' },
    { t: 'A fraudster edits an emailed invoice to change the bank account number', b: ['I'], why: 'The message was altered in transit, so the buyer pays the wrong account: <strong>integrity</strong> is broken.' },
    { t: 'Someone reads your WhatsApp chats on your unlocked phone', b: ['C'], why: 'An unauthorised person sees private information: <strong>confidentiality</strong> is broken.' }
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
        r.innerHTML = `<p style="margin:0">${a.why}</p>`;
        fade(r);
      });
      ab.appendChild(b);
    });
  }
})();
