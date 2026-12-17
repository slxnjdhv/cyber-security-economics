// Interactive parts of the "Increased Number of Cybercrimes" page.
(function () {
  const $ = (id) => document.getElementById(id);
  const NS = 'http://www.w3.org/2000/svg';
  const bullets = (arr) => `<ul class="pts">${arr.map((x) => `<li>${x}</li>`).join('')}</ul>`;
  const fade = (el) => { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = 'fadeUp .4s'; };
  const inr = (n) => Math.round(n).toLocaleString('en-IN');
  const money = (r) => {
    const a = Math.abs(r), s = r < 0 ? '−' : '';
    if (a >= 1e7) return `${s}₹${(a / 1e7).toFixed(a >= 1e8 ? 0 : 1)} cr`;
    if (a >= 1e5) return `${s}₹${(a / 1e5).toFixed(a >= 1e6 ? 0 : 1)} L`;
    return `${s}₹${inr(a)}`;
  };

  /* ---------- Roles of the computer ---------- */
  const roles = {
    target: { title: 'Computer as the target', color: '#1f6fb2', pts: ['The <strong>computer, network or data itself</strong> is attacked.', 'The aim is to <strong>break in, damage, lock or steal</strong> from the system.'], ex: ['<strong>Hacking</strong> into a company server', '<strong>Ransomware</strong> locking hospital files', '<strong>DDoS</strong> attack on a bank website', 'Spreading <strong>viruses and worms</strong>'] },
    tool: { title: 'Computer as the tool', color: '#9a5b00', pts: ['The computer is used to commit a <strong>traditional crime</strong> in a <strong>new way</strong>.', 'Cheating, theft, extortion and harassment simply <strong>move online</strong>.'], ex: ['<strong>Phishing</strong> and <strong>UPI fraud</strong> (cheating)', '<strong>Identity theft</strong> (impersonation)', '<strong>Cyberstalking</strong> and sextortion (harassment, extortion)', 'Selling <strong>illegal goods</strong> online'] },
    incidental: { title: 'Computer as incidental', color: '#6b5bd2', pts: ['The crime is <strong>not committed through</strong> the computer.', 'But the device <strong>holds evidence</strong> of it.'], ex: ['A drug dealer\'s <strong>WhatsApp chats</strong>', 'A fraudster\'s <strong>spreadsheet of victims</strong>', '<strong>Location history</strong> on a suspect\'s phone', 'This is why <strong>digital forensics</strong> matters in every kind of crime'] }
  };
  const roleInfo = $('roleInfo');
  const showRole = (k) => {
    document.querySelectorAll('#roleCards .crime-card').forEach((c) => c.classList.toggle('on', c.dataset.role === k));
    const r = roles[k];
    roleInfo.innerHTML = `<h3 style="color:${r.color}">${r.title}</h3>${bullets(r.pts)}<h4 style="margin:10px 0 6px">Examples</h4>${bullets(r.ex)}`;
    fade(roleInfo);
  };
  document.querySelectorAll('#roleCards .crime-card').forEach((c) => c.addEventListener('click', () => showRole(c.dataset.role)));
  if (roleInfo) showRole('target');

  /* ---------- Trend chart ---------- */
  const data = [[2016, 12317], [2017, 21796], [2018, 27248], [2019, 44735], [2020, 50035], [2021, 52974], [2022, 65893], [2023, 86420]];
  const notes = {
    2016: 'Base year. <strong>Cheap 4G data</strong> (Jio) and <strong>UPI</strong> arrive this year, setting off mass adoption.',
    2017: 'A jump as millions of <strong>new users</strong> come online after cheap data.',
    2018: 'Steady growth in <strong>fraud and online cheating</strong>.',
    2019: 'One of the <strong>biggest jumps</strong>: digital payments spread and <strong>phone-based fraud hubs</strong> expand.',
    2020: '<strong>COVID-19 lockdowns</strong> push work, school and shopping online; scams follow.',
    2021: 'Growth slows slightly, but the level keeps <strong>rising</strong>.',
    2022: 'Another sharp rise: <strong>loan-app, investment and job scams</strong> spread.',
    2023: 'The <strong>largest absolute rise</strong>: +20,527 cases. <strong>Karnataka</strong> and <strong>Telangana</strong> lead; <strong>fraud</strong> is the main motive.'
  };
  const svg = $('trendSvg');
  const tInfo = $('trendInfo');
  if (svg) {
    const max = 90000, x0 = 70, w = 660, y0 = 290, h = 240, bw = w / data.length;
    let html = '';
    [0, 30000, 60000, 90000].forEach((t) => {
      const y = y0 - (t / max) * h;
      html += `<line x1="${x0}" x2="${x0 + w}" y1="${y}" y2="${y}" stroke="#e6ebf0"/><text x="${x0 - 10}" y="${y + 4}" text-anchor="end" font-size="12" fill="#7a8696">${inr(t)}</text>`;
    });
    data.forEach(([yr, v], i) => {
      const bh = (v / max) * h, x = x0 + i * bw + bw * 0.18, bwid = bw * 0.64;
      const last = i === data.length - 1;
      html += `<g class="bar-g" data-i="${i}"><rect x="${x}" width="${bwid}" y="${y0}" height="0" data-y="${y0 - bh}" data-h="${bh}" rx="5" fill="${last ? '#d64545' : '#0e8a87'}"/>` +
        `<text x="${x + bwid / 2}" y="${y0 - bh - 8}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1b2430" opacity="0" class="vlab">${inr(v)}</text>` +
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
      const vs2016 = (v / data[0][1]).toFixed(1);
      tInfo.innerHTML = bullets([
        `<strong>${yr}: ${inr(v)} cases</strong>` + (g !== null ? ` (<strong>${g > 0 ? '+' : ''}${g}%</strong> on ${yr - 1})` : ''),
        `That is <strong>${vs2016} times</strong> the 2016 level.`,
        notes[yr]
      ]);
    };
    svg.querySelectorAll('.bar-g').forEach((g) => {
      g.addEventListener('click', () => show(+g.dataset.i));
      g.addEventListener('mouseenter', () => show(+g.dataset.i));
    });
    show(data.length - 1);
    // grow bars when the chart scrolls into view
    const grow = () => svg.querySelectorAll('.bar-g').forEach((g, i) => {
      const r = g.querySelector('rect');
      setTimeout(() => { r.setAttribute('y', r.dataset.y); r.setAttribute('height', r.dataset.h); g.querySelector('.vlab').setAttribute('opacity', 1); }, i * 120);
    });
    new IntersectionObserver((es, o) => { if (es.some((e) => e.isIntersecting)) { grow(); o.disconnect(); } }, { threshold: .3 }).observe(svg);
    const cagr = (Math.pow(data.at(-1)[1] / data[0][1], 1 / (data.length - 1)) - 1) * 100;
    $('cagrTile').textContent = cagr.toFixed(0) + '%';
  }

  /* ---------- Crime explorer ---------- */
  const crimes = [
    { cat: 'ind', name: 'Phishing, vishing, smishing', short: 'Fake emails, calls or SMS', how: ['Fraudster pretends to be a <strong>bank, courier, KYC desk or government office</strong>.', 'Victim is pushed to <strong>click a link</strong> or <strong>share an OTP, PIN or password</strong>.', '<strong>Vishing</strong> = voice calls; <strong>smishing</strong> = SMS.'], ex: '"Your KYC will expire today. Update now: [link]" SMS that opens a <strong>fake bank page</strong>.', signs: ['<strong>Urgency</strong> and threats ("account blocked today")', '<strong>Links</strong> from unknown numbers', 'Any request for <strong>OTP or PIN</strong>'], econ: 'Exploits <strong>information asymmetry</strong>: the victim cannot verify the sender. Costs almost nothing to send, so <strong>scale</strong> makes it profitable.' },
    { cat: 'ind', name: '"Digital arrest" scam', short: 'Fake police on video call', how: ['Caller claims to be from <strong>police, CBI, customs or a court</strong>.', 'Says a parcel or account in your name is linked to a crime.', 'Keeps the victim <strong>on video call for hours</strong> and demands money to "clear" their name.'], ex: 'A retired person is kept on a video call for two days and <strong>transfers life savings</strong> to "verify" funds.', signs: ['<strong>No real agency arrests anyone online</strong>', 'Demand to <strong>stay on the call</strong> and tell no one', 'Request to <strong>transfer money for verification</strong>'], econ: 'Uses <strong>fear</strong> to override rational checking. Targets people with <strong>savings and low digital exposure</strong>, so B per victim is very high.' },
    { cat: 'ind', name: 'Identity theft and SIM swap', short: 'Your identity, used by others', how: ['Criminals steal <strong>KYC details</strong> (Aadhaar, PAN, photos).', 'They open <strong>loans, SIMs or bank accounts</strong> in the victim\'s name.', 'In a <strong>SIM swap</strong>, they get a duplicate SIM and receive your OTPs.'], ex: 'A victim finds an <strong>unpaid loan</strong> on their credit report that they never took.', signs: ['Mobile <strong>suddenly loses signal</strong>', 'Unknown loans on your <strong>CIBIL report</strong>', 'OTPs you did not request'], econ: 'Stolen identities are a <strong>traded input</strong> in crime-as-a-service; <strong>data breaches</strong> supply this market.' },
    { cat: 'ind', name: 'Sextortion and cyberstalking', short: 'Threats and harassment', how: ['A stranger makes a <strong>video call</strong> or befriends the victim online.', 'Private images are <strong>recorded or morphed</strong>.', 'Victim is <strong>threatened</strong> with publication unless they pay; or is followed and harassed online.'], ex: 'A student receives a <strong>video call from an unknown profile</strong>, then a demand for money.', signs: ['Video calls from <strong>strangers</strong>', 'Fast-moving <strong>online "friendships"</strong>', 'Threats to share images'], econ: '<strong>Shame</strong> causes <strong>under-reporting</strong>, which lowers p and encourages repeat offending.' },
    { cat: 'fin', name: 'UPI and QR code fraud', short: 'Fake collect requests', how: ['Fraudster sends a <strong>"collect" request</strong> or a QR code saying you will <strong>receive</strong> money.', 'Victim enters their <strong>UPI PIN</strong>, which actually <strong>sends</strong> money.', 'Also: fake <strong>customer-care numbers</strong> on search results.'], ex: 'A seller on an online marketplace is told to <strong>scan a QR to receive payment</strong> and loses money instead.', signs: ['<strong>PIN is never needed to receive money</strong>', 'Buyer "overpays" and asks for a refund', 'Customer-care numbers from <strong>search ads</strong>'], econ: 'More UPI users and transactions = a <strong>bigger target pool</strong>; each fraud has <strong>near-zero cost</strong> to the criminal.' },
    { cat: 'fin', name: 'Investment and task scams', short: 'Too good to be true', how: ['Victims are added to <strong>WhatsApp or Telegram groups</strong> showing fake profits.', 'They invest through <strong>fake trading apps</strong>, or do "tasks" (liking videos) for small payouts.', 'Small early payouts build <strong>trust</strong>; then large deposits are <strong>blocked</strong>.'], ex: '"Earn ₹5,000 a day by rating hotels." After ₹200 rewards, the victim deposits ₹3 lakh and <strong>cannot withdraw</strong>.', signs: ['<strong>Guaranteed high returns</strong>', 'Pressure to <strong>deposit more</strong> to unlock withdrawals', 'Unregistered apps (not <strong>SEBI-registered</strong>)'], econ: 'Exploits <strong>behavioural biases</strong> (greed, herd behaviour, sunk-cost fallacy). Victims keep paying to <strong>recover past losses</strong>.' },
    { cat: 'fin', name: 'Card and loan-app fraud', short: 'Cards cloned, apps harass', how: ['<strong>Card skimming</strong> or online data theft lets criminals use your card.', '<strong>Illegal loan apps</strong> give small loans, then charge huge fees and <strong>harass</strong> borrowers using their phone contacts.'], ex: 'A borrower takes a ₹5,000 app loan and is <strong>threatened with morphed photos</strong> sent to contacts.', signs: ['Apps asking for <strong>access to contacts and photos</strong>', 'Lenders <strong>not registered with RBI</strong>', 'Unknown card transactions'], econ: 'Targets people <strong>excluded from formal credit</strong>; shows how <strong>credit market gaps</strong> create openings for crime.' },
    { cat: 'org', name: 'Ransomware', short: 'Data held hostage', how: ['Malware <strong>encrypts</strong> a firm\'s files and systems.', 'Attackers demand a <strong>ransom</strong>, often in cryptocurrency, to unlock them.', 'Many also <strong>steal data</strong> and threaten to publish it (<strong>double extortion</strong>).'], ex: '<strong>AIIMS Delhi (2022)</strong>: servers were encrypted and the hospital ran manually for about two weeks.', signs: ['Files renamed, <strong>ransom note</strong> appears', 'Systems suddenly <strong>unavailable</strong>'], econ: 'Paying ransoms creates <strong>moral hazard</strong> and <strong>funds the next attack</strong>; ransomware is sold as a service (<strong>RaaS</strong>).' },
    { cat: 'org', name: 'Hacking and data breach', short: 'Break-in and theft', how: ['Attackers exploit <strong>weak passwords</strong>, unpatched software or <strong>insiders</strong>.', 'They steal <strong>customer data</strong>, trade secrets or money.', 'Stolen data is <strong>sold</strong> on criminal markets.'], ex: 'A vendor breach exposes the personal data of <strong>lakhs of airline passengers</strong>.', signs: ['Unknown <strong>logins</strong>', 'Company data <strong>offered for sale</strong> online'], econ: 'A <strong>negative externality</strong>: the firm\'s weak security <strong>harms its customers</strong>, who bear much of the cost.' },
    { cat: 'org', name: 'Business email compromise', short: 'Fake invoices, fake CEO', how: ['Fraudster <strong>hacks or imitates</strong> a supplier\'s or boss\'s email.', 'Sends an <strong>invoice with changed bank details</strong>, or an "urgent" payment order.', 'The firm pays the <strong>wrong account</strong>.'], ex: 'An exporter pays a "supplier" ₹40 lakh after an email says the <strong>bank account has changed</strong>.', signs: ['<strong>Changed bank details</strong> by email', '<strong>Urgency and secrecy</strong> from "the CEO"'], econ: 'Exploits <strong>trust within supply chains</strong>; raises <strong>transaction costs</strong> as firms add verification steps.' },
    { cat: 'org', name: 'DDoS attack', short: 'Flooding a website', how: ['Thousands of infected devices (a <strong>botnet</strong>) send traffic at once.', 'The website or service <strong>crashes</strong> for genuine users.', 'Sometimes used for <strong>extortion</strong> or as a smokescreen.'], ex: 'A bank\'s net banking goes <strong>down for hours</strong> during a traffic flood.', signs: ['Sudden <strong>outage</strong> with huge traffic'], econ: 'Botnets can be <strong>rented cheaply by the hour</strong>, another example of <strong>crime-as-a-service</strong>.' },
    { cat: 'soc', name: 'Cyber terrorism and attacks on infrastructure', short: 'Targeting the nation', how: ['Attacks on <strong>power grids, ports, banks, defence or government</strong> systems.', 'Aim: <strong>disruption, fear or espionage</strong>, often by state-backed groups.', 'Punishable with up to <strong>life imprisonment</strong> under <strong>Section 66F</strong> of the IT Act.'], ex: 'Malware found in a <strong>power utility\'s</strong> control systems raises fears of blackouts.', signs: ['National-level <strong>outages</strong>', 'Alerts from <strong>CERT-In / NCIIPC</strong>'], econ: 'Cyber security here is a <strong>public good</strong> like defence; markets alone <strong>under-provide</strong> it.' },
    { cat: 'soc', name: 'Misinformation and deepfakes', short: 'Fake news, fake faces', how: ['<strong>AI-generated</strong> videos or voices imitate real people.', 'Used for <strong>fraud</strong> (fake voice of a relative), <strong>defamation</strong> or <strong>spreading panic</strong>.'], ex: 'A <strong>deepfake video</strong> of a celebrity promotes a fake investment scheme.', signs: ['Unnatural lip movement or voice', 'Shocking claims with <strong>no trusted source</strong>'], econ: 'Lowers the <strong>cost of deception</strong> (C falls) and erodes <strong>trust</strong>, which is the basis of all markets.' }
  ];
  const catName = { ind: ['Against individuals', 't-ind'], fin: ['Financial', 't-fin'], org: ['Against organisations', 't-org'], soc: ['Against society and the state', 't-soc'] };
  const grid = $('crimeGrid');
  const det = $('crimeDetail');
  if (grid) {
    const showCrime = (i) => {
      grid.querySelectorAll('.crime-card').forEach((c) => c.classList.toggle('on', +c.dataset.i === i));
      const c = crimes[i];
      det.innerHTML = `<span class="tag ${catName[c.cat][1]}" style="font-size:.75rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase">${catName[c.cat][0]}</span><h3 style="margin-top:4px">${c.name}</h3>` +
        `<div class="grid g2"><div><h4 style="margin:6px 0">How it works</h4>${bullets(c.how)}<h4 style="margin:6px 0">Example</h4>${bullets([c.ex])}</div>` +
        `<div><h4 style="margin:6px 0">Warning signs</h4>${bullets(c.signs)}<div class="callout econ" style="margin:8px 0 0"><strong class="tag">Economic angle</strong>${bullets([c.econ])}</div></div></div>`;
      fade(det);
    };
    const render = (f) => {
      grid.innerHTML = '';
      crimes.forEach((c, i) => {
        if (f !== 'all' && c.cat !== f) return;
        const b = document.createElement('button');
        b.className = 'crime-card'; b.dataset.i = i;
        b.innerHTML = `<span class="tag ${catName[c.cat][1]}">${catName[c.cat][0]}</span><h3>${c.name}</h3><small>${c.short}</small>`;
        b.addEventListener('click', () => showCrime(i));
        grid.appendChild(b);
      });
      const first = grid.querySelector('.crime-card');
      if (first) showCrime(+first.dataset.i);
    };
    document.querySelectorAll('#crimeFilter button').forEach((b) => b.addEventListener('click', () => {
      document.querySelectorAll('#crimeFilter button').forEach((x) => x.classList.toggle('active', x === b));
      render(b.dataset.f);
    }));
    render('all');
  }

  /* ---------- Routine activity theory ---------- */
  const rat = {
    offender: { t: 'Motivated offender', c: '#d64545', pts: ['Cyber space lets offenders operate <strong>from anywhere in the world</strong>.', 'Low cost and low risk (Becker) <strong>increase the number of motivated offenders</strong>.', 'Includes organised gangs, lone fraudsters, insiders and <strong>state-backed hackers</strong>.'] },
    target: { t: 'Suitable target', c: '#6b5bd2', pts: ['<strong>Crores of people</strong> are online <strong>24 × 7</strong>, many with money in UPI-linked accounts.', 'Targets are <strong>easy to find</strong>: leaked phone numbers, social media profiles.', 'Data and digital money are <strong>valuable, portable and easy to move</strong>.'] },
    guardian: { t: 'Absence of a capable guardian', c: '#0e8a87', pts: ['Guardians online include <strong>security software, MFA, aware users, bank fraud checks and police</strong>.', 'Many users have <strong>no protection</strong> and <strong>low awareness</strong>.', '<strong>Prevention = adding guardians</strong>: awareness campaigns, MFA, real-time fraud monitoring.'] }
  };
  const ratInfo = $('ratInfo');
  const showRat = (k) => {
    document.querySelectorAll('.rat-vertex').forEach((v) => v.classList.toggle('on', v.dataset.v === k));
    const r = rat[k];
    ratInfo.innerHTML = `<h3 style="color:${r.c};margin-top:0">${r.t}</h3>${bullets(r.pts)}`;
    fade(ratInfo);
  };
  document.querySelectorAll('.rat-vertex').forEach((v) => v.addEventListener('click', () => showRat(v.dataset.v)));
  if (ratInfo) showRat('offender');

  /* ---------- Becker calculator (₹ thousand) ---------- */
  const presets = {
    street: { B: 50, P: 30, F: 500, C: 10, note: ['<strong>Street theft:</strong> small gain, a fair chance of being caught (CCTV, witnesses), real effort and risk.', 'Expected penalty is larger than the gain, so <strong>crime does not pay</strong>.'] },
    online: { B: 250, P: 2, F: 500, C: 5, note: ['<strong>Online scam:</strong> large gain from many victims, a <strong>tiny</strong> chance of conviction, very low cost.', 'Same penalty as before, but <strong>crime pays handsomely</strong>.'] },
    policy: { B: 125, P: 20, F: 500, C: 30, note: ['<strong>After policy action:</strong> 1930 freezing <strong>halves B</strong>; better policing <strong>raises p to 20%</strong>; MFA and SIM checks <strong>raise C</strong>.', 'The same scam <strong>no longer pays</strong>.'] }
  };
  const bIds = ['bB', 'bP', 'bF', 'bC'];
  if ($('bB')) {
    const upd = () => {
      const B = +$('bB').value, P = +$('bP').value, F = +$('bF').value, C = +$('bC').value;
      const pf = (P / 100) * F, net = B - pf - C;
      $('bBv').textContent = `₹${inr(B)}k`; $('bPv').textContent = `${P}%`; $('bFv').textContent = `₹${inr(F)}k`; $('bCv').textContent = `₹${inr(C)}k`;
      const mx = Math.max(B, pf, C, 1);
      $('barB').style.width = (B / mx) * 100 + '%'; $('barPF').style.width = (pf / mx) * 100 + '%'; $('barC').style.width = (C / mx) * 100 + '%';
      $('numB').textContent = `₹${inr(B)}k`; $('numPF').textContent = `₹${inr(pf)}k`; $('numC').textContent = `₹${inr(C)}k`;
      const v = $('verdict');
      v.className = 'verdict ' + (net > 0 ? 'pays' : 'notpays');
      v.innerHTML = `<span class="big">${net > 0 ? 'Crime pays' : 'Crime does not pay'}: ${net >= 0 ? '+' : '−'}₹${inr(Math.abs(net))}k</span>Expected payoff = B − p × F − C = ${inr(B)} − ${inr(pf)} − ${inr(C)}`;
    };
    const setPreset = (k) => {
      const p = presets[k];
      $('bB').value = p.B; $('bP').value = p.P; $('bF').value = p.F; $('bC').value = p.C;
      document.querySelectorAll('[data-preset]').forEach((b) => b.classList.toggle('ghost', b.dataset.preset !== k));
      $('presetNote').innerHTML = bullets(p.note);
      upd();
    };
    bIds.forEach((id) => $(id).addEventListener('input', () => { $('presetNote').innerHTML = bullets(['You changed the numbers. Watch how each term moves the verdict.']); upd(); }));
    document.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', () => setPreset(b.dataset.preset)));
    setPreset('online');
  }

  /* ---------- Scam at scale ---------- */
  if ($('sN')) {
    const cpm = 0.10;
    const upd = () => {
      const N = Math.round(Math.pow(10, +$('sN').value));
      const rate = +$('sR').value / 10000;           // slider 5 → 0.05%
      const loss = +$('sL').value * 1000;
      const fixed = +$('sF').value * 1000;
      const victims = N * rate;
      const rev = victims * loss, cost = fixed + N * cpm, profit = rev - cost;
      $('sNv').textContent = inr(N); $('sRv').textContent = (rate * 100).toFixed(2) + '%';
      $('sLv').textContent = '₹' + inr(loss); $('sFv').textContent = '₹' + inr(fixed);
      $('sVict').textContent = victims < 10 ? victims.toFixed(1) : inr(victims);
      $('sRev').textContent = money(rev); $('sCost').textContent = money(cost);
      const ac = victims > 0 ? cost / victims : Infinity;
      $('sAc').textContent = isFinite(ac) ? money(ac) : '–';
      $('sAcBar').style.width = Math.min(100, (ac / 50000) * 100) + '%';
      const v = $('sVerdict');
      v.className = 'verdict ' + (profit > 0 ? 'pays' : 'notpays');
      v.innerHTML = `<span class="big">${profit > 0 ? 'Profit' : 'Loss'}: ${money(profit)}</span>` +
        (profit > 0 ? `Even though <strong>${(100 - rate * 100).toFixed(2)}%</strong> of people ignored the scam.` : 'The scheme does not cover its costs: lower success rates make scams <strong>unprofitable</strong>.');
    };
    ['sN', 'sR', 'sL', 'sF'].forEach((id) => $(id).addEventListener('input', upd));
    upd();
  }

  /* ---------- Crime-as-a-service chain ---------- */
  const chain = [
    { t: 'Tool makers', pts: ['Skilled programmers write <strong>malware, phishing kits and fake apps</strong>.', 'They <strong>sell or rent</strong> them to others, sometimes with "customer support".'], econ: '<strong>Specialisation</strong>: a few skilled people supply many low-skill criminals, so the <strong>skill barrier to entry falls</strong>.' },
    { t: 'Data brokers', pts: ['Sell <strong>leaked phone numbers, IDs, card details</strong> taken from data breaches.', 'Lists are sorted by <strong>age, income or location</strong> to target the best victims.'], econ: 'A <strong>market for stolen data</strong>: breaches create supply, scammers create demand, and a price emerges.' },
    { t: 'Scam operators', pts: ['<strong>Call centres and chat teams</strong> run the actual frauds using scripts.', 'Some are based <strong>abroad</strong>; some workers are <strong>trafficked and forced</strong> to work.'], econ: 'Operate like a <strong>firm</strong>: targets, scripts, shifts, and <strong>economies of scale</strong>.' },
    { t: 'Money mules', pts: ['People <strong>rent out bank accounts and SIM cards</strong> for a commission.', 'Stolen money is <strong>split and moved</strong> through many accounts within minutes.'], econ: 'Mules are paid a <strong>small price</strong> for bearing <strong>legal risk</strong>: risk is <strong>transferred</strong> down the chain.' },
    { t: 'Cash-out', pts: ['Money is withdrawn at <strong>ATMs</strong>, converted to <strong>cryptocurrency</strong> or used to buy <strong>gold and gift cards</strong>.', 'Once cashed out, it is <strong>very hard to recover</strong>.'], econ: 'Crypto and fast payments <strong>lower the cost of laundering</strong>; that is why <strong>quick freezing (1930)</strong> is so valuable.' }
  ];
  const cInfo = $('chainInfo');
  const showChain = (i) => {
    document.querySelectorAll('.chain-node').forEach((n) => n.classList.toggle('on', +n.dataset.c === i));
    const c = chain[i];
    cInfo.innerHTML = `<h3 style="margin-top:0">${i + 1}. ${c.t}</h3>${bullets(c.pts)}<div class="callout econ" style="margin:8px 0 0"><strong class="tag">Economics</strong>${bullets([c.econ])}</div>`;
    fade(cInfo);
  };
  document.querySelectorAll('.chain-node').forEach((n) => n.addEventListener('click', () => showChain(+n.dataset.c)));
  if (cInfo) showChain(0);

  /* ---------- Policy levers ---------- */
  const levers = {
    p: { t: 'Raise p: increase the chance of being caught', pts: ['<strong>Indian Cyber Crime Coordination Centre (I4C)</strong> coordinates police across states.', '<strong>cybercrime.gov.in</strong> lets victims file complaints online; more reports raise p.', 'A <strong>Suspect Registry</strong> of fraudsters\' accounts and numbers, shared with banks.', 'More <strong>cyber police stations, forensic labs</strong> and trained officers.', '<strong>International cooperation</strong> against scam centres abroad.'], why: 'Becker: <strong>certainty of punishment</strong> is often the strongest deterrent.' },
    F: { t: 'Raise F: tougher penalties', pts: ['Offences and punishments under the <strong>IT Act, 2000</strong> (e.g. Section 66D, cheating by impersonation; 66F, cyber terrorism).', '<strong>Bharatiya Nyaya Sanhita, 2023</strong> covers <strong>organised crime</strong>, including organised cybercrime.', '<strong>DPDP Act, 2023</strong>: firms that fail to protect data face penalties up to <strong>₹250 crore</strong>.', '<strong>Seizing assets</strong> bought with crime proceeds.'], why: 'Higher F matters only if <strong>p is not close to zero</strong>: a big penalty that is rarely applied deters little.' },
    C: { t: 'Raise C: make crime harder and costlier', pts: ['<strong>Multi-factor authentication</strong> and RBI rules on digital payment security.', '<strong>Sanchar Saathi</strong> and <strong>Chakshu</strong> (DoT): block stolen phones, cut <strong>fraudulent SIMs</strong>, report suspicious calls.', 'Stricter <strong>KYC</strong> to stop <strong>mule accounts</strong>.', '<strong>Awareness campaigns</strong> lower the success rate, so each scam needs more effort.'], why: 'Raising C <strong>shrinks the profit margin</strong> of every scheme and pushes some offenders out.' },
    B: { t: 'Cut B: reduce what criminals can gain', pts: ['<strong>Helpline 1930</strong> and the <strong>Citizen Financial Cyber Fraud Reporting and Management System</strong> link police, banks and wallets to <strong>freeze money in transit</strong>.', 'About <strong>₹5,489 crore</strong> had been saved this way by mid-2025.', '<strong>Transaction limits</strong> and <strong>cooling periods</strong> for new payees.', '<strong>Not paying ransoms</strong>, so ransomware earns less.'], why: 'If stolen money is <strong>frozen before cash-out</strong>, the scheme earns nothing, whatever p and F are.' }
  };
  const lInfo = $('leverInfo');
  const showLever = (k) => {
    document.querySelectorAll('#levers button').forEach((b) => b.classList.toggle('active', b.dataset.l === k));
    const l = levers[k];
    lInfo.innerHTML = `<h3 style="margin-top:0">${l.t}</h3>${bullets(l.pts)}<div class="callout econ" style="margin:8px 0 0"><strong class="tag">Economic logic</strong>${bullets([l.why])}</div>`;
    fade(lInfo);
  };
  document.querySelectorAll('#levers button').forEach((b) => b.addEventListener('click', () => showLever(b.dataset.l)));
  if (lInfo) showLever('p');
})();
