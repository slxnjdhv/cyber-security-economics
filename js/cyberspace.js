// Interactive parts of the "Introduction to Cyber Space" page.
// All explanatory text is written as bullet points (arrays) with key terms in <strong>.
(function () {
  const bullets = (arr) => `<ul class="pts">${arr.map((x) => `<li>${x}</li>`).join('')}</ul>`;
  const fade = (el) => { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = 'fadeUp .4s'; };

  /* ---------- Timeline ---------- */
  const events = [
    { yr: '1969', lbl: 'ARPANET', title: 'ARPANET sends its first message',
      body: ['A <strong>US defence research project</strong> linked <strong>four university computers</strong>.', 'It was designed so that communication could <strong>survive even if part of the network was destroyed</strong>.', '<strong>ARPANET is the ancestor of today\'s internet.</strong>'],
      why: ['Cyber space began as <strong>public investment in research</strong>.', 'A classic case of the <strong>state creating a platform</strong> that private firms later built businesses on.'] },
    { yr: '1983', lbl: 'TCP/IP', title: 'TCP/IP becomes the common language',
      body: ['ARPANET switched to <strong>TCP/IP</strong>, a shared set of rules (<strong>protocols</strong>) for sending data.', 'Any network could now <strong>talk to any other network</strong>.', 'That is why we speak of an <strong>"inter-net": a network of networks</strong>.'],
      why: ['<strong>Common standards lower the cost of connecting</strong>.', 'Just as a <strong>common currency lowers the cost of trade</strong> between regions.'] },
    { yr: '1984', lbl: '"Cyberspace"', title: 'The word "cyberspace" becomes famous',
      body: ['Science fiction writer <strong>William Gibson</strong> first used the word in a <strong>1982</strong> short story.', 'His novel <strong><em>Neuromancer</em> (1984)</strong> made it famous.', 'He described it as a shared <strong>"hallucination" of linked computers</strong>.'],
      why: ['A name helped people think of the network as a <strong>place where things happen</strong>, not just a set of wires.'] },
    { yr: '1991', lbl: 'World Wide Web', title: 'The World Wide Web opens to the public',
      body: ['<strong>Tim Berners-Lee</strong> at <strong>CERN</strong> created <strong>web pages, links and browsers</strong>.', 'The web made the internet <strong>easy for ordinary people</strong>, not just scientists.', 'Note: the <strong>web is a service that runs on the internet</strong>; they are not the same thing.'],
      why: ['<strong>Ease of use brought mass adoption</strong>.', 'Mass adoption created <strong>network effects</strong>: the web became more useful as more people joined.'] },
    { yr: '1995', lbl: 'Internet in India', title: 'Public internet arrives in India',
      body: ['<strong>VSNL</strong> (Videsh Sanchar Nigam Limited) launched <strong>public internet access in India on 15 August 1995</strong>.', 'Connections were <strong>slow, expensive dial-up lines</strong>, used mainly in big cities.'],
      why: ['<strong>High prices kept early use small</strong>.', 'Wider adoption had to wait for <strong>costs to fall</strong>.'] },
    { yr: '2000', lbl: 'IT Act', title: 'India passes the Information Technology Act',
      body: ['The <strong>IT Act, 2000</strong> gave <strong>legal recognition to electronic records and digital signatures</strong>.', 'It created India\'s <strong>first cyber offences</strong>, such as hacking.', 'It was <strong>amended in 2008</strong> to add offences such as <strong>identity theft and cyber terrorism</strong>.'],
      why: ['<strong>Markets need enforceable rules</strong>.', 'The Act made <strong>online contracts and records trustworthy</strong>, which encouraged e-commerce.'] },
    { yr: '2016', lbl: 'Jio + UPI', title: 'Cheap data and UPI transform India',
      body: ['<strong>NPCI launched UPI in April 2016</strong>, allowing instant bank-to-bank payments by phone.', '<strong>Reliance Jio</strong>\'s launch in <strong>September 2016</strong> cut mobile data prices sharply.', '<strong>Hundreds of millions of Indians</strong> came online in the following years.'],
      why: ['A big <strong>fall in price</strong> led to a huge <strong>rise in quantity demanded</strong>.', 'Demand for data turned out to be <strong>highly price elastic</strong>.'] },
    { yr: '2023', lbl: 'DPDP Act', title: 'Digital Personal Data Protection Act',
      body: ['India passed its <strong>first full data protection law</strong>.', 'Firms must collect personal data <strong>only with consent</strong> and must <strong>protect it</strong>.', 'Failures can attract penalties of <strong>up to ₹250 crore</strong>.'],
      why: ['Data is now treated as an <strong>economic asset</strong>.', 'Its misuse imposes <strong>costs on citizens</strong>, so the law makes <strong>firms bear that cost</strong> (correcting an externality).'] }
  ];
  const tl = document.getElementById('timeline');
  const tDetail = document.getElementById('tDetail');
  if (tl) {
    const show = (i) => {
      [...tl.children].forEach((c, ci) => c.classList.toggle('active', ci === i));
      const e = events[i];
      tDetail.innerHTML = `<h3>${e.yr}: ${e.title}</h3>${bullets(e.body)}<div class="callout econ" style="margin:8px 0 0"><strong class="tag">Why it matters</strong>${bullets(e.why)}</div>`;
      fade(tDetail);
    };
    events.forEach((e, i) => {
      const b = document.createElement('button');
      b.className = 't-item';
      b.innerHTML = `<div class="yr">${e.yr}</div><div class="dot"></div><div class="lbl">${e.lbl}</div>`;
      b.addEventListener('click', () => show(i));
      tl.appendChild(b);
    });
    show(0);
  }

  /* ---------- Feature flip cards ---------- */
  const icon = (d, c) => `<svg width="54" height="54" viewBox="0 0 54 54"><circle cx="27" cy="27" r="26" fill="${c}" opacity=".15"/>${d}</svg>`;
  const features = [
    { name: 'Borderless', hint: 'No passport needed', meaning: ['Data crosses <strong>national borders in seconds</strong>.'], econ: ['<strong>Small firms reach global markets</strong>.', 'But crimes <strong>cross jurisdictions</strong> and are <strong>hard to prosecute</strong>.'], ico: icon('<circle cx="27" cy="27" r="13" fill="none" stroke="#0e8a87" stroke-width="2.5"/><path d="M14 27h26M27 14c-6 7-6 19 0 26M27 14c6 7 6 19 0 26" fill="none" stroke="#0e8a87" stroke-width="2"/>', '#0e8a87') },
    { name: 'Anonymous', hint: 'Who is really there?', meaning: ['Users can <strong>hide or fake their identity</strong> (fake accounts, VPNs, SIMs).'], econ: ['Lowers the <strong>probability of being caught</strong>.', 'So the <strong>expected cost of crime falls</strong>.'], ico: icon('<circle cx="27" cy="22" r="8" fill="#6b5bd2"/><path d="M13 42c2-9 26-9 28 0z" fill="#6b5bd2"/><rect x="17" y="19" width="20" height="5" rx="2" fill="#0d2b45"/>', '#6b5bd2') },
    { name: 'Speed and scale', hint: 'Millions in a second', meaning: ['One action can <strong>reach millions instantly</strong>.'], econ: ['<strong>Marginal cost</strong> of reaching one more customer is <strong>close to zero</strong>.', 'The same is true of reaching <strong>one more victim</strong>.'], ico: icon('<path d="M30 10 L18 30 H27 L24 44 L37 22 H28 Z" fill="#f0a020"/>', '#f0a020') },
    { name: 'Always on', hint: '24 × 7 × 365', meaning: ['There are <strong>no opening or closing hours</strong>.'], econ: ['<strong>Trade never stops</strong>.', 'But <strong>exposure to attack never stops</strong> either, so security must be continuous.'], ico: icon('<circle cx="27" cy="27" r="13" fill="none" stroke="#1f6fb2" stroke-width="2.5"/><path d="M27 19v9l6 4" stroke="#1f6fb2" stroke-width="2.5" fill="none" stroke-linecap="round"/>', '#1f6fb2') },
    { name: 'Intangible', hint: 'Value you cannot touch', meaning: ['Value lies in <strong>data, code and reputation</strong>, not physical goods.'], econ: ['Hard to <strong>value, insure and protect</strong>.', 'Can be <strong>copied at zero cost</strong> (piracy).'], ico: icon('<path d="M15 34a8 8 0 0 1 2-16 10 10 0 0 1 19-2 7 7 0 0 1 3 14z" fill="#0e8a87" opacity=".8"/>', '#0e8a87') },
    { name: 'Interdependent', hint: 'One falls, many fall', meaning: ['Systems <strong>rely on each other</strong>: banks on telecom, telecom on power.'], econ: ['A failure <strong>spreads to others</strong>: a <strong>negative externality</strong>.', 'One weak firm can expose its <strong>whole supply chain</strong>.'], ico: icon('<circle cx="17" cy="20" r="5" fill="#d64545"/><circle cx="37" cy="20" r="5" fill="#d64545"/><circle cx="27" cy="37" r="5" fill="#d64545"/><path d="M17 20 L37 20 L27 37 Z" fill="none" stroke="#d64545" stroke-width="2"/>', '#d64545') },
    { name: 'Low cost of entry', hint: 'A phone is enough', meaning: ['A <strong>cheap smartphone and a data pack</strong> are enough to take part.'], econ: ['<strong>Wide participation and inclusion</strong>.', 'But also a <strong>low cost of entry for criminals</strong>.'], ico: icon('<rect x="20" y="12" width="14" height="30" rx="3" fill="none" stroke="#2e9d5b" stroke-width="2.5"/><circle cx="27" cy="37" r="1.8" fill="#2e9d5b"/>', '#2e9d5b') },
    { name: 'Dynamic', hint: 'Always changing', meaning: ['<strong>New technology</strong> (AI, cloud, 5G) keeps changing cyber space.'], econ: ['<strong>Laws and security lag behind</strong> innovation.', 'Regulation is <strong>always catching up</strong>.'], ico: icon('<path d="M16 30a11 11 0 0 1 19-11M38 24a11 11 0 0 1-19 11" fill="none" stroke="#1f6fb2" stroke-width="2.5"/><path d="M35 13v6h-6M19 41v-6h6" fill="none" stroke="#1f6fb2" stroke-width="2.5"/>', '#1f6fb2') }
  ];
  const fg = document.getElementById('featureGrid');
  if (fg) {
    features.forEach((f) => {
      const d = document.createElement('div');
      d.className = 'flip';
      d.innerHTML = `<div class="flip-inner"><div class="flip-face flip-front">${f.ico}<h3 style="margin-top:10px">${f.name}</h3><small>${f.hint}</small><small style="color:var(--teal);margin-top:10px">Tap to flip ↻</small></div><div class="flip-face flip-back"><b style="margin-top:0">Meaning</b>${bullets(f.meaning)}<b>Economic significance</b>${bullets(f.econ)}</div></div>`;
      fg.appendChild(d);
    });
    fg.querySelectorAll('.flip').forEach((card) => {
      card.setAttribute('tabindex', '0');
      const toggle = () => card.classList.toggle('flipped');
      card.addEventListener('click', toggle);
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    });
  }

  /* ---------- Layers ---------- */
  const layers = {
    human: { title: 'Layer 4: Human (persona) layer', color: '#6b5bd2',
      what: ['The <strong>people and organisations</strong> who use cyber space.', 'The <strong>digital identities</strong> they use: email IDs, UPI IDs, social media handles, Aadhaar-linked accounts.', 'This is the <strong>top layer</strong>: everything below exists to serve it.'],
      items: ['<strong>Users:</strong> students, customers, employees, officials', '<strong>Organisations:</strong> banks, firms, government departments', '<strong>Digital identities:</strong> usernames, UPI IDs, profiles'],
      example: ['When you log in to your bank app, the bank trusts your <strong>digital identity</strong> (password, OTP), <strong>not your face</strong>.'],
      attack: ['<strong>Phishing</strong>, fake customer-care calls, <strong>"digital arrest" scams</strong> and <strong>identity theft</strong>.', 'All of these <strong>trick the person, not the machine</strong>.'] },
    data: { title: 'Layer 3: Data (information) layer', color: '#0e8a87',
      what: ['The <strong>information</strong> that is created, stored and exchanged.', 'This is the <strong>content</strong> that gives cyber space its <strong>value</strong>.'],
      items: ['<strong>Financial data:</strong> bank balances, transaction records', '<strong>Personal data:</strong> medical records, Aadhaar details', '<strong>Communication:</strong> emails, photos, posts', '<strong>Business data:</strong> sales, customers, designs'],
      example: ['Your ₹500 UPI payment is, in the end, a <strong>change in two numbers in two bank databases</strong>.'],
      attack: ['<strong>Data breaches and data theft</strong> (selling customer lists).', '<strong>Tampering</strong> with records, such as changing an account balance or exam marks.'] },
    logical: { title: 'Layer 2: Logical layer', color: '#1f6fb2',
      what: ['The <strong>software and rules</strong> that make hardware useful.', 'Includes <strong>operating systems, applications</strong> and <strong>protocols</strong> (agreed rules for communication).'],
      items: ['<strong>Protocols:</strong> TCP/IP, HTTP/HTTPS, DNS', '<strong>Operating systems:</strong> Android, Windows, Linux', '<strong>Applications:</strong> UPI apps, browsers, ERP software', '<strong>Addresses:</strong> IP addresses and domain names'],
      example: ['<strong>HTTPS</strong> (the padlock in your browser) <strong>encrypts</strong> what you type on a banking website, so others cannot read it.'],
      attack: ['<strong>Viruses, worms and ransomware</strong>.', '<strong>Exploiting software bugs</strong> that have not been patched.', '<strong>Fake websites</strong> that copy real ones.'] },
    physical: { title: 'Layer 1: Physical layer', color: '#4b5563',
      what: ['The <strong>hardware you can touch</strong>.', 'Everything that <strong>stores, processes and carries</strong> data.', 'This is the <strong>foundation</strong>: if it fails, everything above stops.'],
      items: ['<strong>Devices:</strong> computers, smartphones, ATMs, sensors', '<strong>Networks:</strong> mobile towers, Wi-Fi routers, optical fibre', '<strong>Undersea cables</strong> that carry most international data', '<strong>Data centres</strong> and <strong>satellites</strong>'],
      example: ['Most of India\'s international internet traffic lands through <strong>undersea cables</strong> at a few coastal stations such as <strong>Mumbai and Chennai</strong>.'],
      attack: ['<strong>Theft</strong> of devices, <strong>cutting cables</strong>, <strong>power failures</strong>, natural disasters.', 'Plugging an <strong>infected USB drive</strong> into an office computer.'] }
  };
  const stack = document.getElementById('layerStack');
  const info = document.getElementById('layerInfo');
  if (stack) {
    const show = (k) => {
      stack.querySelectorAll('.layer').forEach((b) => b.classList.toggle('active', b.dataset.layer === k));
      const l = layers[k];
      info.innerHTML = `<h3 style="color:${l.color}">${l.title}</h3>${bullets(l.what)}<h4 style="margin:10px 0 6px">What it includes</h4>${bullets(l.items)}<h4 style="margin:10px 0 6px">Example</h4>${bullets(l.example)}<div class="attack"><strong>How it is attacked</strong>${bullets(l.attack)}</div>`;
      fade(info);
    };
    stack.querySelectorAll('.layer').forEach((b) => b.addEventListener('click', () => show(b.dataset.layer)));
    show('physical');
  }

  /* ---------- UPI journey ---------- */
  const pos = [[75, 158], [295, 158], [460, 158], [460, 48], [460, 158], [630, 158], [822, 158]];
  const nodeOf = [0, 1, 2, 3, 2, 4, 5];
  const pathOf = [null, 'jp0', 'jp1', 'jp2', 'jp2', 'jp3', 'jp4'];
  const stepText = [
    ['Step 1 · Human and physical layers', ['You <strong>scan the shop\'s QR code</strong>, type <strong>₹500</strong> and enter your secret <strong>UPI PIN</strong>.', 'The app <strong>encrypts the PIN on your phone</strong>, so no one else (not even the app company) can read it.']],
    ['Step 2 · Logical layer', ['The payment app sends the request through its <strong>partner bank</strong> (the payment service provider).', 'It travels over the <strong>mobile network and internet</strong> using <strong>secure, encrypted protocols</strong>.']],
    ['Step 3 · The central switch', ['The request reaches <strong>NPCI\'s UPI switch</strong>.', '<strong>NPCI (National Payments Corporation of India)</strong> connects all UPI banks.', 'So every bank does <strong>not need a separate link</strong> to every other bank: a big saving in cost.']],
    ['Step 4 · Data layer', ['NPCI sends the request to <strong>your bank</strong>.', 'Your bank <strong>checks your PIN and balance</strong>, then <strong>debits ₹500</strong>.', 'This is simply a <strong>change in the bank\'s database</strong>.']],
    ['Step 5 · Back to the switch', ['Your bank tells NPCI the <strong>debit succeeded</strong>.', 'NPCI now <strong>instructs the shopkeeper\'s bank</strong>.']],
    ['Step 6 · Credit', ['The shopkeeper\'s bank <strong>credits ₹500</strong> to the shop\'s account.']],
    ['Step 7 · Confirmation', ['<strong>Both you and the shopkeeper</strong> get a confirmation, often a <strong>voice alert</strong> on the shop\'s sound box.', 'The whole journey took about <strong>two seconds</strong> and cost you <strong>nothing</strong>.', '<strong>Remember:</strong> the PIN is needed <strong>only to send</strong> money, <strong>never to receive</strong> it.']]
  ];
  const coin = document.getElementById('coin');
  const coinTxt = document.getElementById('coinTxt');
  const upiText = document.getElementById('upiText');
  if (coin) {
    let step = 0, playing = false, timer = null;
    const place = (x, y) => { coin.setAttribute('cx', x); coin.setAttribute('cy', y); coinTxt.setAttribute('x', x); coinTxt.setAttribute('y', y + 4); };
    const render = (s, animate) => {
      document.querySelectorAll('.j-node').forEach((n) => n.classList.toggle('on', +n.dataset.n === nodeOf[s]));
      document.querySelectorAll('.j-path').forEach((p) => p.classList.toggle('on', p.id === pathOf[s]));
      upiText.innerHTML = `<div style="font-size:.8rem;letter-spacing:.1em;text-transform:uppercase;color:var(--teal);font-weight:800;margin-bottom:6px">${stepText[s][0]}</div>${bullets(stepText[s][1])}`;
      const [tx, ty] = pos[s];
      if (!animate) { place(tx, ty); return; }
      const sx = +coin.getAttribute('cx'), sy = +coin.getAttribute('cy');
      const t0 = performance.now(), dur = 700;
      const tick = (now) => {
        const k = Math.min(1, (now - t0) / dur), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        place(sx + (tx - sx) * e, sy + (ty - sy) * e);
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const go = (s) => { step = Math.max(0, Math.min(pos.length - 1, s)); render(step, true); };
    const playBtn = document.getElementById('upiPlay');
    const stop = () => { playing = false; clearInterval(timer); playBtn.textContent = '▶ Play'; };
    playBtn.addEventListener('click', () => {
      if (playing) { stop(); return; }
      playing = true; playBtn.textContent = '❚❚ Pause';
      if (step === pos.length - 1) { step = 0; render(0, false); }
      timer = setInterval(() => { if (step >= pos.length - 1) { stop(); return; } go(step + 1); }, 2800);
    });
    document.getElementById('upiNext').addEventListener('click', () => { stop(); go(step + 1); });
    document.getElementById('upiPrev').addEventListener('click', () => { stop(); go(step - 1); });
    render(0, false);
  }

  /* ---------- Metcalfe's law ---------- */
  const svg = document.getElementById('metcalfeSvg');
  const slider = document.getElementById('users');
  if (svg && slider) {
    const NS = 'http://www.w3.org/2000/svg';
    const draw = () => {
      const n = +slider.value;
      document.getElementById('uCount').textContent = n;
      document.getElementById('links').textContent = n * (n - 1) / 2;
      document.getElementById('perUser').textContent = n - 1;
      svg.innerHTML = '';
      const pts = Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2;
        return [200 + 130 * Math.cos(a), 160 + 130 * Math.sin(a)];
      });
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
        const l = document.createElementNS(NS, 'line');
        l.setAttribute('x1', pts[i][0]); l.setAttribute('y1', pts[i][1]);
        l.setAttribute('x2', pts[j][0]); l.setAttribute('y2', pts[j][1]);
        svg.appendChild(l);
      }
      pts.forEach(([x, y], i) => {
        const c = document.createElementNS(NS, 'circle');
        c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', 8);
        if (i === n - 1) c.style.fill = 'var(--amber)';
        svg.appendChild(c);
      });
    };
    slider.addEventListener('input', draw);
    draw();
  }

  /* ---------- Balance scale ---------- */
  const adv = document.getElementById('advList');
  const risk = document.getElementById('riskList');
  if (adv && risk) {
    const update = () => {
      const a = adv.querySelectorAll('li.on').length, r = risk.querySelectorAll('li.on').length;
      document.getElementById('advN').textContent = a;
      document.getElementById('riskN').textContent = r;
      const angle = Math.max(-14, Math.min(14, (r - a) * 4));
      document.getElementById('beam').style.transform = `rotate(${angle}deg)`;
      const pl = document.getElementById('panL'), pr = document.getElementById('panR');
      pl.style.transformOrigin = '45px 74px'; pl.style.transform = `rotate(${-angle}deg)`;
      pr.style.transformOrigin = '255px 74px'; pr.style.transform = `rotate(${-angle}deg)`;
    };
    [adv, risk].forEach((list) => list.querySelectorAll('li').forEach((li) => li.addEventListener('click', () => { li.classList.toggle('on'); update(); })));
    update();
  }
})();
