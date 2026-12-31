// Demos for "Cyber Risk in Banking, Payments and Markets". All firms and numbers in the demos are made up.
(function () {
  const { $, rs, classify, sliders } = U2, { flow, bars } = KIT;
  const pc = (n) => n + '%', sg = (n) => (n < 0 ? '−' : '') + rs(Math.abs(n)), lakh = (n) => '₹' + (+n.toFixed(2)).toLocaleString('en-IN') + ' lakh';

  const PY = [['Your phone', 'You check the name and amount, and enter the UPI PIN.', 'The PIN is typed only on the PIN page of the UPI app, and is encrypted.', 'You are tricked into approving a payment yourself.'], ['Your bank', 'It checks the PIN and the balance, and takes the money out.', 'PIN check, limits, unusual-payment alerts.', 'The payment is really yours, so a trick is hard to notice.'], ['NPCI switch', 'It passes the message between the two banks.', 'Encrypted links and strict connection rules.', 'If a shared supplier fails, many banks stop together.'], ['Receiver\'s bank', 'It adds the money to the receiver\'s account.', 'Customer checks (KYC) and mule-account detection.', 'A mule account passes the money on within minutes.']];
  flow('pay', PY.map((p) => p[0]), (i) => `<p><strong>What happens:</strong> ${PY[i][1]}</p><p><strong>Protection:</strong> ${PY[i][2]}</p><p><strong>Weak point:</strong> ${PY[i][3]}</p>`);

  classify('upi', ['Stop', 'Safe to continue'], [
    { t: 'A buyer of your old phone says: "Scan this QR and enter your PIN to receive ₹8,000."', a: 0, why: 'A UPI PIN is for <strong>paying</strong>. You never need it to receive money.' },
    { t: 'You scan the shop\'s QR. The app shows the shop\'s name and the correct amount.', a: 1, why: 'You started the payment and <strong>checked the name and amount</strong>.' },
    { t: '"Bank support" asks you to install a screen-sharing app to fix a failed payment.', a: 0, why: 'They could <strong>see your screen</strong> and guide you into a payment.' },
    { t: 'A stranger says ₹5,000 came to you by mistake and asks you to send it to another number.', a: 0, why: 'You may become a <strong>mule</strong>. Ask your bank to handle the return.' },
    { t: 'A caller in police uniform on video says you are under "digital arrest" and must pay.', a: 0, why: 'Indian law has <strong>no digital arrest</strong>. End the call and report to 1930.' }
  ]);

  const enc = () => {
    const k = +$('ekey').value, t = $('etext').value.toUpperCase().slice(0, 60);
    const c = t.replace(/[A-Z]/g, (x) => String.fromCharCode((x.charCodeAt(0) - 65 + k) % 26 + 65));
    const safe = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    $('ekv').textContent = k;
    $('eout').innerHTML = `<div class="std-scroll"><svg class="std-fig" viewBox="0 0 640 90" aria-hidden="true"><g font-size="14" font-weight="700" text-anchor="middle"><rect x="5" y="20" width="130" height="50" rx="10" fill="#c9ecd5"/><text x="70" y="50">Readable</text><path d="M135 45H245M385 45H500" stroke="#8595a5" stroke-width="3" stroke-dasharray="7 5"/><rect x="245" y="20" width="140" height="50" rx="10" fill="#f8caca"/><text x="315" y="50">Scrambled</text><rect x="500" y="20" width="130" height="50" rx="10" fill="#c9ecd5"/><text x="565" y="50">Readable</text><text x="190" y="35" font-size="12">+ key</text><text x="442" y="35" font-size="12">+ key</text></g></svg></div><p>A person watching the network sees:</p><div class="std-block">${safe(c) || '…'}</div><p style="margin-top:12px">The receiver, who has the key, reads:</p><div class="std-block">${safe(t) || '…'}</div>`;
  };
  $('ekey').oninput = enc; $('etext').oninput = enc; enc();

  sliders('arIn', [
    { k: 'v', label: 'Value of the company: ', min: 1000, max: 100000, step: 1000, val: 20000, fmt: (n) => rs(n) + ' crore' },
    { k: 's', label: 'Fall of its share price: ', min: 0, max: 20, step: 0.5, val: 7, fmt: (n) => n.toFixed(1) + '%' },
    { k: 'm', label: 'Fall of the whole market that day: ', min: 0, max: 10, step: 0.5, val: 2, fmt: (n) => n.toFixed(1) + '%' }
  ], (v) => { const ar = v.s - v.m; $('arOut').innerHTML = bars([['Company', v.s, '#a33a3a', '−' + v.s.toFixed(1) + '%'], ['Market', v.m, '#8595a5', '−' + v.m.toFixed(1) + '%']], 20) + `<p>Abnormal fall: <strong>${ar.toFixed(1)} percentage points</strong></p><p>Value linked to the news:<br><span class="big-num" style="font-size:1.5rem">${ar >= 0 ? rs(v.v * ar / 100) + ' crore' : 'none'}</span></p><div class="out">Only the part <strong>beyond the market</strong> is linked to the company's own news. We assume that the share normally moves one-for-one with the market.</div>`; });

  sliders('vnIn', [
    { k: 'k', label: 'Number of independent IT suppliers: ', min: 1, max: 10, step: 1, val: 1 },
    { k: 'p', label: 'Yearly chance that one supplier fails: ', min: 1, max: 30, step: 1, val: 5, fmt: pc }
  ], (v) => { const p = v.p / 100, any = 1 - (1 - p) ** v.k, each = 300 / v.k; $('vnOut').innerHTML = `<table class="nice"><tr><td>Banks stopped by one failure</td><td><strong>${Math.round(each)} of 300</strong></td></tr><tr><td>Chance of at least one failure</td><td><strong>${(any * 100).toFixed(1)}%</strong></td></tr><tr><td>Average banks stopped in a year</td><td><strong>${(300 * p).toFixed(0)}</strong></td></tr></table><div class="out">${v.k === 1 ? '<strong>Concentration risk.</strong> Failure is rare, but then every bank stops.' : '<strong>The average has not changed.</strong> Small failures are more frequent, but a failure of the whole system is far less likely.'} This holds only if the suppliers are truly independent.</div>`; });

  const C = [['Two-step login', 2, 0.40], ['Tested offline backup', 3, 0.30], ['Staff training', 1.5, 0.20], ['24-hour monitoring', 5, 0.25], ['Expensive new AI tool', 9, 0.20]], BASE = 40, BUD = 10;
  const val = (set) => { const cost = set.reduce((s, i) => s + C[i][1], 0), left = set.reduce((r, i) => r * (1 - C[i][2]), BASE); return { cost, left, net: BASE - left - cost }; };
  let best = null;
  for (let m = 0; m < 32; m++) { const s = C.map((_, i) => i).filter((i) => m >> i & 1), r = val(s); if (r.cost <= BUD && (!best || r.net > best.r.net)) best = { s, r }; }
  $('ivIn').innerHTML = C.map((c, i) => `<label class="std-ctl"><input type="checkbox" data-c="${i}"><span><strong>${c[0]}</strong><small>Cost ${lakh(c[1])} a year. Cuts the remaining risk by ${c[2] * 100}%</small></span></label>`).join('') + '<button type="button" class="btn small ghost" id="ivBest">Show the best choice</button>';
  const paint = () => {
    const s = [...document.querySelectorAll('[data-c]:checked')].map((x) => +x.dataset.c), r = val(s), over = r.cost > BUD;
    $('ivOut').innerHTML = bars([['Money spent (budget ₹10 lakh)', r.cost, over ? '#a33a3a' : '#1f5a86', lakh(r.cost)], ['Expected loss that remains', r.left, '#a33a3a', lakh(r.left)], ['Expected loss avoided', BASE - r.left, '#0e8a87', lakh(BASE - r.left)]], BASE) + `<p>Net benefit: <span class="big-num" style="font-size:1.5rem">${r.net < 0 ? '−' : ''}${lakh(Math.abs(r.net))}</span></p><div class="out ${over ? 'bad' : s.length && r.net >= best.r.net - 1e-9 ? 'ok' : ''}">${over ? '<strong>Over the budget.</strong> Remove something.' : !s.length ? 'Choose some controls.' : r.net >= best.r.net - 1e-9 ? '<strong>This is the best choice within the budget.</strong>' : 'A better choice is possible. Compare the risk cut per rupee.'}</div>`;
  };
  $('ivIn').addEventListener('change', paint);
  $('ivBest').onclick = () => { document.querySelectorAll('[data-c]').forEach((x) => { x.checked = best.s.includes(+x.dataset.c); }); paint(); };
  paint();

  sliders('inIn', [
    { k: 'l', label: 'Loss if attacked: ', min: 1000000, max: 50000000, step: 1000000, val: 20000000, fmt: rs },
    { k: 'p', label: 'Yearly chance: ', min: 1, max: 30, step: 1, val: 5, fmt: pc },
    { k: 'd', label: 'First part paid by the firm (deductible): ', min: 0, max: 5000000, step: 250000, val: 1000000, fmt: rs },
    { k: 'm', label: 'Yearly premium: ', min: 0, max: 5000000, step: 50000, val: 1200000, fmt: rs }
  ], (v) => { const p = v.p / 100, d = Math.min(v.d, v.l), un = v.l * p, ins = v.m + d * p; $('inOut').innerHTML = `<table class="nice"><tr><th></th><th>No insurance</th><th>Insurance</th></tr><tr><td>Expected yearly cost</td><td><strong>${rs(un)}</strong></td><td><strong>${rs(ins)}</strong></td></tr><tr><td>Cost in the worst year</td><td><strong>${rs(v.l)}</strong></td><td><strong>${rs(v.m + d)}</strong></td></tr></table><div class="out">${ins > un ? `On average insurance costs <strong>${rs(ins - un)} more</strong> a year. The firm pays this to avoid the worst year. A <strong>risk-averse</strong> firm may accept it.` : '<strong>The premium is below the expected claim.</strong> The insurer would lose money on average, so expect a higher price or stricter terms.'}</div>`; });

  classify('reg', ['CERT-In', 'RBI', 'SEBI', 'Data Protection Board'], [
    { t: 'Which national agency must a company tell about a listed cyber incident within 6 hours?', a: 0, why: 'This duty comes from the <strong>CERT-In Directions of April 2022</strong>.' },
    { t: 'Who sets the rules for two-factor checks on digital payments?', a: 1, why: 'The <strong>Reserve Bank of India</strong> regulates banks and payments.' },
    { t: 'Whose cyber resilience framework (CSCRF) must a stock broker follow?', a: 2, why: '<strong>SEBI</strong> issued the framework in August 2024.' },
    { t: 'Who can impose a penalty under the DPDP Act for weak protection of personal data?', a: 3, why: 'The <strong>Data Protection Board</strong>, up to ₹250 crore for this failure. The main duties start in May 2027.' }
  ]);
})();
