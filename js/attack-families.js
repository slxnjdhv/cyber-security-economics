// Demos for "From Hacking to Phishing" (Session 11). Everything runs in the page; no real site, message or system is used.
(function () {
  const { $, rs, classify, sliders } = U2, { flow, bars, pills, scenario } = KIT;
  const num = (n) => Math.round(n).toLocaleString('en-IN');

  classify('fam', ['Break in', 'Block', 'Hide and wait', 'Change data', 'Trick a person'], [
    { t: 'Someone guesses an old password and enters a shop\'s server.', a: 0, why: 'This is <strong>hacking</strong>: access without permission.' },
    { t: 'So many false requests arrive that a ticket site stops working.', a: 1, why: 'This is <strong>denial of service</strong>.' },
    { t: 'A hidden program deletes files on the last day of the financial year.', a: 2, why: 'This is a <strong>time bomb</strong>.' },
    { t: 'A clerk changes a bill from ₹9,500 to ₹5,900 before typing it in.', a: 3, why: 'This is <strong>data diddling</strong>.' },
    { t: 'A false "bank" message asks you to log in on a copied page.', a: 4, why: 'This is <strong>phishing</strong>.' }
  ]);

  sliders('dosIn', [
    { k: 'f', label: 'False requests each second: ', min: 0, max: 5000, step: 100, val: 1500, fmt: num },
    { k: 'c', label: 'Requests the server can answer: ', min: 200, max: 3000, step: 100, val: 500, fmt: num },
    { k: 'b', label: 'False requests stopped by the filter: ', min: 0, max: 99, step: 1, val: 0, fmt: (n) => n + '%' }
  ], (v) => {
    const real = 200, bad = v.f * (1 - v.b / 100), share = Math.min(1, v.c / (real + bad)), ok = real * share;
    const dots = (n, col, y0) => Array.from({ length: Math.min(40, Math.ceil(n)) }, (_, i) => `<circle cx="${30 + (i % 10) * 16}" cy="${y0 + Math.floor(i / 10) * 16}" r="5" fill="${col}"/>`).join('');
    $('dosOut').innerHTML = `<div class="std-scroll"><svg class="std-fig" viewBox="0 0 640 170" role="img" aria-label="Real and false requests pass a filter and reach a server"><text x="24" y="18" font-size="13" fill="#4a5b6c">Real users</text>${dots(8, '#0e8a87', 34)}<text x="24" y="72" font-size="13" fill="#4a5b6c">False requests</text>${dots(v.f / 125, '#a33a3a', 88)}<path d="M205 80H285" stroke="#8595a5" stroke-width="3"/><rect x="285" y="35" width="90" height="90" rx="10" fill="#fdebc8" stroke="#e39a1b" stroke-width="2"/><text x="330" y="76" text-anchor="middle" font-size="14" font-weight="700" fill="#3b2500">Filter</text><text x="330" y="96" text-anchor="middle" font-size="13" fill="#3b2500">stops ${v.b}%</text><path d="M375 80H470" stroke="#8595a5" stroke-width="3"/><rect x="470" y="25" width="130" height="110" rx="10" fill="${share < 0.7 ? '#f8caca' : '#c9ecd5'}" stroke="#4a5b6c" stroke-width="2"/><text x="535" y="72" text-anchor="middle" font-size="15" font-weight="700" fill="#1b2733">Server</text><text x="535" y="94" text-anchor="middle" font-size="13" fill="#1b2733">${share < 0.7 ? 'overloaded' : 'working'}</text></svg></div>` +
      bars([['Real users who get an answer', ok, share < 0.7 ? '#a33a3a' : '#0e8a87', `${Math.round(ok)} of ${real}`]], real) + `<div class="out ${share < 0.7 ? 'bad' : 'ok'}"><strong>${share < 0.7 ? 'Service denied to many real users.' : 'Most real users are served.'}</strong> No data was stolen. What was lost is <strong>availability</strong>.</div>`;
  });

  const BM = [
    ['Virus', 'You open an infected file.', 'It copies itself into other files and may cause damage.', 'Do not open unexpected files. Update software.'],
    ['Logic bomb', 'A condition becomes true, for example "my name is no longer on the salary list".', 'Hidden code deletes or changes data.', 'A second person reviews code. Remove access on the last working day.'],
    ['Time bomb', 'A date or time arrives.', 'Hidden code runs at that moment. It is a logic bomb whose condition is time.', 'Test system changes and keep offline backups.'],
    ['Email bomb', 'Thousands of messages are sent to one address.', 'The mailbox becomes useless. An important bank alert may be hidden among them.', 'Use filters. If your inbox is suddenly flooded, check your bank account by another route.']
  ];
  pills('bmPick', BM.map((b) => b[0]), (i) => { $('bmOut').innerHTML = `<table class="nice"><tr><td><strong>Trigger</strong></td><td>${BM[i][1]}</td></tr><tr><td><strong>Effect</strong></td><td>${BM[i][2]}</td></tr><tr><td><strong>Protection</strong></td><td>${BM[i][3]}</td></tr></table>`; });

  const ROWS = [['Paper', 4200, 4200], ['Printer ink', 9500, 5900], ['Courier', 1850, 1850], ['Chairs', 12400, 12400]];
  $('ddBox').innerHTML = `<p>These paper bills were typed into the computer. One entry was changed. Click the changed row.</p><div class="table-scroll"><table class="nice"><tr><th>Item</th><th>Paper bill</th><th>Computer entry</th><th></th></tr>${ROWS.map((r, i) => `<tr><td>${r[0]}</td><td>${rs(r[1])}</td><td>${rs(r[2])}</td><td><button type="button" class="btn small ghost" data-i="${i}">This one</button></td></tr>`).join('')}</table></div><div class="out" id="ddOut" aria-live="polite">A <strong>control total</strong> also helps: the bills add up to ${rs(ROWS.reduce((s, r) => s + r[1], 0))}, but the entries add up to ${rs(ROWS.reduce((s, r) => s + r[2], 0))}.</div>`;
  $('ddBox').onclick = (e) => { const b = e.target.closest('[data-i]'); if (!b) return; const r = ROWS[+b.dataset.i], hit = r[1] !== r[2]; $('ddOut').className = 'out ' + (hit ? 'ok' : 'bad'); $('ddOut').innerHTML = hit ? '<strong>Correct.</strong> 9,500 became 5,900. The two digits were exchanged, so it can even look like an honest mistake. The difference is ₹3,600.' : '<strong>These two amounts match.</strong> Look again.'; };

  sliders('slIn', [
    { k: 'a', label: 'Amount taken from each account each month: ', min: 0.1, max: 20, step: 0.1, val: 0.5, fmt: (n) => '₹' + n.toFixed(2) },
    { k: 'n', label: 'Number of accounts: ', min: 10000, max: 5000000, step: 10000, val: 1000000, fmt: num },
    { k: 'm', label: 'Months before it is found: ', min: 1, max: 36, step: 1, val: 12 }
  ], (v) => { $('slOut').innerHTML = `<p>Loss of one customer</p><p><span class="big-num" style="font-size:1.5rem">₹${(v.a * v.m).toFixed(2)}</span></p><p>Total taken</p><p><span class="big-num" style="font-size:1.5rem">${rs(v.a * v.n * v.m)}</span></p><div class="out">${v.a <= 2 ? '<strong>Few customers will complain.</strong> The cost of complaining is higher than the loss. This is a collective action problem.' : '<strong>More customers will notice.</strong> The larger the slice, the higher the chance of being found.'}</div>`; });

  classify('phish', ['Phishing', 'Looks genuine'], [
    { head: 'From: Sahyadri Bank &lt;alerts@sahyadribank.kyc-update.test&gt;\nSubject: Account closes TODAY', t: 'Dear customer, update your KYC in 2 hours: sahyadribank.kyc-update.test', a: 0, why: 'The real owner of the address is <strong>kyc-update.test</strong>, not the bank. The message also uses <strong>hurry and fear</strong>.' },
    { head: 'From: Sahyadri Bank &lt;alerts@sahyadribank.example&gt;\nSubject: Your June statement is ready', t: 'Open the bank\'s app or type our address to view it. We never ask for your PIN or OTP.', a: 1, why: 'The address matches the bank, there is no pressure and no link to log in. You should still open the app <strong>yourself</strong>.' },
    { head: 'From: Prof. Mehta &lt;prof.mehta.college@freemail.test&gt;\nSubject: Quick help', t: 'I am in a meeting and cannot talk. Buy four gift cards and send me the codes. I will pay you back.', a: 0, why: 'A <strong>free mail address</strong>, a <strong>known person</strong>, <strong>secrecy</strong> and <strong>gift cards</strong>. Call the teacher.' },
    { head: 'From: Accounts, Kaveri Paper &lt;accounts@kaveri-papers.example&gt;\nUsual address: accounts@kaveripaper.example', t: 'Our bank account has changed. Please pay this month\'s invoice to the new account.', a: 0, why: 'The address has an extra <strong>-s</strong>. This is <strong>business email fraud</strong>. Call the supplier on the number you already have.' },
    { head: 'From: College Library &lt;library@college.example&gt;\nSubject: Book due on Friday', t: '"Principles of Economics" is due on Friday. Renew it at the desk or on the student portal.', a: 1, why: 'It is expected, it names your book, and asks for no secret or payment.' },
    { head: 'SMS from an unknown mobile number', t: 'Tax refund of ₹18,450 approved. Enter your card number and OTP to receive it.', a: 0, why: 'A refund never needs your <strong>OTP</strong>. The offer uses <strong>greed</strong> in place of fear.' }
  ]);

  classify('site', ['Belongs to the bank', 'Does not belong to the bank'], [
    { head: 'https://sahyadribank.example/login', t: 'The bank\'s real address is sahyadribank.example', a: 0, why: 'Just before the first single slash we read <strong>sahyadribank.example</strong>.' },
    { head: 'https://sahyadribank.example.secure-login.test/', t: 'The bank\'s real address is sahyadribank.example', a: 1, why: 'The owner is the <strong>last part before the first single slash</strong>: secure-login.test. The bank\'s name in front is only decoration.' },
    { head: 'https://netbanking.sahyadribank.example/pay', t: 'The bank\'s real address is sahyadribank.example', a: 0, why: '"netbanking" is a <strong>sub-domain</strong>, controlled by the owner of sahyadribank.example.' },
    { head: 'https://sahyadr1bank.example/', t: 'The bank\'s real address is sahyadribank.example', a: 1, why: 'The letter i has become the number <strong>1</strong>. The lock and https are still there. They show a <strong>private connection</strong>, not an <strong>honest owner</strong>.' }
  ]);

  sliders('pcIn', [
    { k: 'n', label: 'Messages sent: ', min: 10000, max: 1000000, step: 10000, val: 200000, fmt: num },
    { k: 'f', label: 'Stopped by the mail filter: ', min: 0, max: 99, step: 1, val: 90, fmt: (n) => n + '%' },
    { k: 'c', label: 'Receivers who fall for it: ', min: 0, max: 5, step: 0.1, val: 0.5, fmt: (n) => n.toFixed(1) + '%' },
    { k: 'l', label: 'Average loss: ', min: 1000, max: 100000, step: 1000, val: 20000, fmt: rs }
  ], (v) => { const got = v.n * (1 - v.f / 100), vic = got * v.c / 100; $('pcOut').innerHTML = bars([['Sent', v.n, '#1f5a86', num(v.n)], ['Reach a person', got, '#e39a1b', num(got)]], v.n) + `<p>Victims: <strong>${num(vic)}</strong></p><p>Total loss: <span class="big-num" style="font-size:1.5rem">${rs(vic * v.l)}</span></p><div class="out">A second layer matters. Halve the share of people who fall for it, and the loss is also halved.</div>`; });

  scenario('sim', [
    { t: '<strong>10:05.</strong> You work in accounts at Kaveri Traders. An email from "the director" asks for an urgent payment of ₹4,00,000 to a new supplier. "I am boarding a flight. Do not call."', o: [['Pay now. The director is senior.', 400000, 'You obeyed <strong>authority and hurry</strong>. The money goes to a mule account.'], ['Call the director on the number saved in the office.', 0, 'The director knows nothing about it. A <strong>call-back</strong> costs two minutes.'], ['Reply to the email and ask if it is real.', 100000, 'The criminal answers "yes", and you pay a first part. Always use a <strong>different route</strong> to check.']] },
    { t: '<strong>10:30.</strong> A colleague says: "I opened the attachment in a similar email. Now my computer is slow."', o: [['Tell the colleague to restart and continue.', 150000, 'The program spreads to the shared folder. Cleaning costs time and money.'], ['Disconnect it from the network and call the IT team.', 0, 'You <strong>contain</strong> the problem and keep the evidence.']] },
    { t: '<strong>11:00.</strong> You learn that another office paid ₹2,00,000 to the same account 20 minutes ago.', o: [['Wait for the manager, who returns tomorrow.', 200000, 'By tomorrow the money has passed through many accounts.'], ['Call the bank and 1930 at once, and save the emails.', 0, 'A quick report gives the bank a chance to <strong>freeze</strong> the money. It is not a guarantee.']] }
  ], (l) => l ? 'Which clue did you miss: hurry, authority or secrecy? Play again and compare.' : '<strong>Excellent.</strong> Three cheap habits saved ₹7,50,000: call back, contain, report quickly.');
})();
