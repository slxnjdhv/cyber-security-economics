// Lab 5: fraud-detection rules on synthetic data, and the RBI 2027 liability checker.
(function () {
  const { $, rs, classify, sliders } = U2, T = window.TXNS;
  const rules = [
    ['Amount is 5 times the usual amount or more', (t) => t[1] >= 5 * t[2]],
    ['Payee is new', (t) => t[3] === 1],
    ['Device is new', (t) => t[4] === 1],
    ['SIM changed in the last 3 days', (t) => t[5] <= 3],
    ['Payee account is 60 days old or less', (t) => t[6] <= 60],
    ['Payment between midnight and 5 am', (t) => t[0] <= 4]
  ];
  $('rules').innerHTML = rules.map((r, i) => `<label class="check"><input type="checkbox" data-r="${i}" ${i === 0 ? 'checked' : ''}><span>${r[0]}</span></label>`).join('');
  let v = { need: 1, rev: 200 };
  const draw = () => {
    const on = [...document.querySelectorAll('[data-r]:checked')].map((x) => rules[+x.dataset.r][1]);
    let tp = 0, fp = 0, fn = 0, lost = 0;
    T.forEach((t) => {
      const flag = on.length && on.filter((f) => f(t)).length >= Math.min(v.need, on.length);
      if (flag) t[7] ? tp++ : fp++; else if (t[7]) { fn++; lost += t[1]; }
    });
    const none = T.reduce((s, t) => s + (t[7] ? t[1] : 0), 0), cost = lost + (tp + fp) * v.rev;
    $('detect').innerHTML = `<tr><th></th><th>Really fraud</th><th>Really honest</th></tr><tr><td><strong>Flagged</strong></td><td>${tp} caught</td><td>${fp} false alarms</td></tr><tr><td><strong>Not flagged</strong></td><td>${fn} missed</td><td>${T.length - tp - fp - fn} correct</td></tr>`;
    $('detectOut').className = 'verdict ' + (cost < none ? 'notpays' : 'pays');
    $('detectOut').innerHTML = `<span class="big">Total cost: ${rs(cost)}</span>Fraud missed ${rs(lost)} + checking ${tp + fp} payments ${rs((tp + fp) * v.rev)}.<br>With no rules at all the cost is ${rs(none)}.<br>Precision ${tp + fp ? Math.round(tp / (tp + fp) * 100) : 0}% · Recall ${Math.round(tp / (tp + fn) * 100)}%`;
  };
  sliders('detectIn', [
    { k: 'need', label: 'Flag when at least this many ticked rules are true', min: 1, max: 4, step: 1, val: 1 },
    { k: 'rev', label: 'Cost of checking one flagged payment', min: 50, max: 2000, step: 50, val: 200, fmt: rs }
  ], (x) => { v = x; draw(); });
  $('rules').addEventListener('change', draw);

  const rbi = () => {
    const loss = Math.max(0, +$('rLoss').value || 0), cause = $('rCause').value, quick = $('rQuick').value === 'y';
    let own = null, why;
    if (cause === 'bank') { own = 0; why = 'Bank negligence: zero liability, whether or not the customer reported it.'; }
    else if (cause === 'third') { if (quick) { own = 0; why = 'Third-party breach reported within 5 calendar days: zero liability.'; } else why = 'Third-party breach reported after 5 days: liability depends on the bank\'s own policy.'; }
    else if (loss <= 50000 && quick) { const c = Math.min(.85 * loss, 25000); own = loss - c; why = `Small-value compensation: 85% of the net loss or ₹25,000, whichever is less, so ${rs(c)} here. Available once in a lifetime.`; }
    else { own = loss; why = loss > 50000 ? 'The loss is above ₹50,000, so the small-value compensation does not apply. The bank may still choose to waive it.' : 'Not reported within 5 calendar days, so the small-value compensation does not apply.'; }
    $('rOut').className = 'verdict ' + (own === 0 || (own !== null && own < loss) ? 'notpays' : 'pays');
    $('rOut').innerHTML = `<span class="big">${own === null ? 'Depends on bank policy' : 'Customer bears ' + rs(own)}</span>${why}`;
  };
  ['rLoss', 'rCause', 'rQuick'].forEach((i) => $(i).addEventListener('input', rbi)); rbi();

  classify('finGame', ['Card fraud', 'UPI / banking fraud', 'Investment fraud', 'Telecom fraud'], [
    { t: 'A hidden reader on an ATM copies the magnetic stripe.', a: 0, why: 'This is <strong>skimming</strong>. Chip cards made it much harder.' },
    { t: 'A buyer sends a "collect request" and says "enter your PIN to receive money".', a: 1, why: 'A UPI PIN is only ever needed to <strong>pay</strong>, never to receive.' },
    { t: 'Your phone suddenly has no signal. Soon after, OTPs are used to empty your account.', a: 3, why: '<strong>SIM swap</strong>: the criminal got a duplicate SIM in your name.' },
    { t: 'A trading app shows 300% profit but asks for "tax" before withdrawal.', a: 2, why: 'The profit is only a number on a fake screen.' },
    { t: 'You get one missed call from a foreign number. Calling back costs ₹100 a minute.', a: 3, why: 'This is the <strong>Wangiri</strong> ("one ring and cut") fraud.' },
    { t: 'Stolen card details are used on a foreign website that does not ask for an OTP.', a: 0, why: '<strong>Card-not-present</strong> fraud moves to places with weaker checks.' }
  ]);
})();
