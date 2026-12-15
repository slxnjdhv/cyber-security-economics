// Interactive parts of the "Introduction to Cyber Space" page.
(function () {
  /* ---------- Timeline ---------- */
  const events = [
    { yr: '1969', lbl: 'ARPANET', title: 'ARPANET sends its first message', body: 'A US defence research project linked four university computers. It was built so that communication could survive if part of the network was destroyed. ARPANET is the ancestor of the internet.', why: 'Cyber space began as public investment in research, a classic example of the state creating a platform that private firms later used.' },
    { yr: '1983', lbl: 'TCP/IP', title: 'TCP/IP becomes the common language', body: 'ARPANET switched to the TCP/IP protocols, the shared rules that let any network talk to any other network. This is why we speak of an "inter-net", a network of networks.', why: 'Common standards lower the cost of connecting, much as a common currency lowers the cost of trade.' },
    { yr: '1984', lbl: '"Cyberspace"', title: 'The word "cyberspace" becomes famous', body: 'Science fiction writer William Gibson first used the word in a 1982 short story and made it famous in his 1984 novel Neuromancer, describing a "consensual hallucination" of linked computers.', why: 'A name helped people think of the network as a place, a space where things happen.' },
    { yr: '1991', lbl: 'World Wide Web', title: 'The World Wide Web opens to the public', body: 'Tim Berners-Lee at CERN created web pages, links and browsers. The web made the internet easy for ordinary people, not just scientists.', why: 'Ease of use brought mass adoption, and with it network effects.' },
    { yr: '1995', lbl: 'Internet in India', title: 'Public internet arrives in India', body: 'VSNL (Videsh Sanchar Nigam Limited) launched public internet access in India on 15 August 1995. Connections were slow, expensive dial-up lines.', why: 'High prices kept early use small; adoption depended on falling costs.' },
    { yr: '2000', lbl: 'IT Act', title: 'India passes the Information Technology Act', body: 'The IT Act, 2000 gave legal recognition to electronic records and digital signatures and created the first cyber offences. It was amended in 2008 to add offences such as identity theft and cyber terrorism.', why: 'Markets need enforceable rules. The Act made online contracts and records trustworthy.' },
    { yr: '2016', lbl: 'Jio + UPI', title: 'Cheap data and UPI transform India', body: 'NPCI launched UPI in April 2016, and Reliance Jio\'s launch in September 2016 cut mobile data prices sharply. Hundreds of millions of Indians came online in the next few years.', why: 'A fall in price raised quantity demanded hugely: the price elasticity of demand for data turned out to be very high.' },
    { yr: '2023', lbl: 'DPDP Act', title: 'Digital Personal Data Protection Act', body: 'India passed its first full data protection law. Firms must collect personal data only with consent, protect it, and face penalties of up to ₹250 crore for failures.', why: 'Data is now treated as an economic asset whose misuse imposes costs on citizens, so the law makes firms bear that cost.' }
  ];
  const tl = document.getElementById('timeline');
  const tDetail = document.getElementById('tDetail');
  if (tl) {
    const show = (i) => {
      [...tl.children].forEach((c, ci) => c.classList.toggle('active', ci === i));
      const e = events[i];
      tDetail.innerHTML = `<h3>${e.yr}: ${e.title}</h3><p>${e.body}</p><div class="callout econ" style="margin:8px 0 0"><strong class="tag">Why it matters</strong>${e.why}</div>`;
      tDetail.style.animation = 'none'; void tDetail.offsetWidth; tDetail.style.animation = 'fadeUp .4s';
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
    { name: 'Borderless', hint: 'No passport needed', meaning: 'Data crosses national borders in seconds.', econ: 'Small firms reach global markets, but crimes cross jurisdictions and are hard to prosecute.', ico: icon('<circle cx="27" cy="27" r="13" fill="none" stroke="#0e8a87" stroke-width="2.5"/><path d="M14 27h26M27 14c-6 7-6 19 0 26M27 14c6 7 6 19 0 26" fill="none" stroke="#0e8a87" stroke-width="2"/>', '#0e8a87') },
    { name: 'Anonymous', hint: 'Who is really there?', meaning: 'Users can hide or fake their identity using fake accounts, VPNs or SIMs.', econ: 'Lowers the probability that an offender is caught, so the expected cost of crime falls.', ico: icon('<circle cx="27" cy="22" r="8" fill="#6b5bd2"/><path d="M13 42c2-9 26-9 28 0z" fill="#6b5bd2"/><rect x="17" y="19" width="20" height="5" rx="2" fill="#0d2b45"/>', '#6b5bd2') },
    { name: 'Speed and scale', hint: 'Millions in a second', meaning: 'One action can reach millions of people instantly.', econ: 'The marginal cost of reaching one more customer, or one more victim, is close to zero.', ico: icon('<path d="M30 10 L18 30 H27 L24 44 L37 22 H28 Z" fill="#f0a020"/>', '#f0a020') },
    { name: 'Always on', hint: '24 × 7 × 365', meaning: 'There are no opening or closing hours.', econ: 'Trade never stops, but neither does exposure to attack, so security must also be continuous.', ico: icon('<circle cx="27" cy="27" r="13" fill="none" stroke="#1f6fb2" stroke-width="2.5"/><path d="M27 19v9l6 4" stroke="#1f6fb2" stroke-width="2.5" fill="none" stroke-linecap="round"/>', '#1f6fb2') },
    { name: 'Intangible', hint: 'Value you cannot touch', meaning: 'Value lies in data, code and reputation rather than physical goods.', econ: 'Intangible assets are hard to value, insure and protect, and can be copied at zero cost.', ico: icon('<path d="M15 34a8 8 0 0 1 2-16 10 10 0 0 1 19-2 7 7 0 0 1 3 14z" fill="#0e8a87" opacity=".8"/>', '#0e8a87') },
    { name: 'Interdependent', hint: 'One falls, many fall', meaning: 'Systems rely on each other: banks on telecom, telecom on power.', econ: 'A failure spreads to others, a negative externality. One weak firm can expose its whole supply chain.', ico: icon('<circle cx="17" cy="20" r="5" fill="#d64545"/><circle cx="37" cy="20" r="5" fill="#d64545"/><circle cx="27" cy="37" r="5" fill="#d64545"/><path d="M17 20 L37 20 L27 37 Z" fill="none" stroke="#d64545" stroke-width="2"/>', '#d64545') },
    { name: 'Low cost of entry', hint: 'A phone is enough', meaning: 'A cheap smartphone and a data pack are enough to take part.', econ: 'Wide participation and inclusion, but also a low cost of entry for criminals.', ico: icon('<rect x="20" y="12" width="14" height="30" rx="3" fill="none" stroke="#2e9d5b" stroke-width="2.5"/><circle cx="27" cy="37" r="1.8" fill="#2e9d5b"/>', '#2e9d5b') },
    { name: 'Dynamic', hint: 'Always changing', meaning: 'New technology (AI, cloud, 5G) keeps changing what cyber space can do.', econ: 'Laws and security lag behind innovation, so regulation is always catching up.', ico: icon('<path d="M16 30a11 11 0 0 1 19-11M38 24a11 11 0 0 1-19 11" fill="none" stroke="#1f6fb2" stroke-width="2.5"/><path d="M35 13v6h-6M19 41v-6h6" fill="none" stroke="#1f6fb2" stroke-width="2.5"/>', '#1f6fb2') }
  ];
  const fg = document.getElementById('featureGrid');
  if (fg) {
    features.forEach((f) => {
      const d = document.createElement('div');
      d.className = 'flip';
      d.innerHTML = `<div class="flip-inner"><div class="flip-face flip-front">${f.ico}<h3 style="margin-top:10px">${f.name}</h3><small>${f.hint}</small><small style="color:var(--teal);margin-top:10px">Tap to flip ↻</small></div><div class="flip-face flip-back"><div>${f.meaning}</div><b>Economic significance</b><div>${f.econ}</div></div></div>`;
      fg.appendChild(d);
    });
    // common.js ran before these cards existed, so wire them here
    fg.querySelectorAll('.flip').forEach((card) => {
      card.setAttribute('tabindex', '0');
      const toggle = () => card.classList.toggle('flipped');
      card.addEventListener('click', toggle);
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    });
  }

  /* ---------- Layers ---------- */
  const layers = {
    human: { title: 'Layer 4: Human (persona) layer', color: '#6b5bd2', what: 'The people and organisations who use cyber space, and the digital identities they use: email IDs, UPI IDs, social media handles, Aadhaar-linked accounts.', items: ['Users: students, customers, employees, officials', 'Organisations: banks, firms, government departments', 'Digital identities: usernames, UPI IDs, profiles'], example: 'When you log in to your bank app as "you", the bank trusts your digital identity, not your face.', attack: 'Phishing, fake customer-care calls, "digital arrest" scams and identity theft all trick the person, not the machine.' },
    data: { title: 'Layer 3: Data (information) layer', color: '#0e8a87', what: 'The information that is created, stored and exchanged: the actual content that gives cyber space its value.', items: ['Bank balances and transaction records', 'Medical records and Aadhaar details', 'Emails, photos, social media posts', 'Business data: sales, customers, designs'], example: 'Your ₹500 UPI payment is, in the end, a change in two numbers in two bank databases.', attack: 'Data breaches, data theft and tampering with records (for example changing an account balance).' },
    logical: { title: 'Layer 2: Logical layer', color: '#1f6fb2', what: 'The software and rules that make the hardware useful: operating systems, applications, and protocols (agreed rules for communication).', items: ['Protocols: TCP/IP, HTTP/HTTPS, DNS', 'Operating systems: Android, Windows, Linux', 'Applications: UPI apps, browsers, ERP software', 'Addresses: IP addresses and domain names'], example: 'HTTPS encrypts what you type on a banking website, so others on the network cannot read it.', attack: 'Viruses, worms, ransomware, exploiting software bugs, and fake websites that copy real ones.' },
    physical: { title: 'Layer 1: Physical layer', color: '#4b5563', what: 'The hardware you can touch: everything that stores, processes and carries data.', items: ['Devices: computers, smartphones, ATMs, sensors', 'Networks: mobile towers, Wi-Fi routers, optical fibre', 'Undersea cables that carry most international data', 'Data centres and satellites'], example: 'Most of India\'s international internet traffic lands through undersea cables at a few coastal stations such as Mumbai and Chennai.', attack: 'Theft of devices, cutting cables, power failures, natural disasters, or plugging an infected USB drive into an office computer.' }
  };
  const stack = document.getElementById('layerStack');
  const info = document.getElementById('layerInfo');
  if (stack) {
    const show = (k) => {
      stack.querySelectorAll('.layer').forEach((b) => b.classList.toggle('active', b.dataset.layer === k));
      const l = layers[k];
      info.innerHTML = `<h3 style="color:${l.color}">${l.title}</h3><p>${l.what}</p><ul>${l.items.map((x) => `<li>${x}</li>`).join('')}</ul><p><strong>Example:</strong> ${l.example}</p><div class="attack"><strong>How it is attacked:</strong> ${l.attack}</div>`;
      info.style.animation = 'none'; void info.offsetWidth; info.style.animation = 'fadeUp .4s';
    };
    stack.querySelectorAll('.layer').forEach((b) => b.addEventListener('click', () => show(b.dataset.layer)));
    show('physical');
  }

  /* ---------- UPI journey ---------- */
  const pos = [[75, 158], [295, 158], [460, 158], [460, 48], [460, 158], [630, 158], [822, 158]];
  const nodeOf = [0, 1, 2, 3, 2, 4, 5];
  const pathOf = [null, 'jp0', 'jp1', 'jp2', 'jp2', 'jp3', 'jp4'];
  const stepText = [
    ['Step 1 · Human and physical layers', 'You scan the shop\'s QR code, type ₹500 and enter your secret UPI PIN on your phone. The app encrypts the PIN on your phone, so no one else, not even the app company, can read it.'],
    ['Step 2 · Logical layer', 'The payment app sends the request through its partner bank (the payment service provider) over the mobile network and internet, using secure, encrypted protocols.'],
    ['Step 3 · The central switch', 'The request reaches NPCI\'s UPI switch. NPCI (National Payments Corporation of India) connects all UPI banks, so every bank does not need a separate link to every other bank.'],
    ['Step 4 · Data layer', 'NPCI sends the request to your bank. Your bank checks your PIN and balance, then debits ₹500 from your account. This is a change in the bank\'s database.'],
    ['Step 5 · Back to the switch', 'Your bank tells NPCI the debit succeeded. NPCI now instructs the shopkeeper\'s bank.'],
    ['Step 6 · Credit', 'The shopkeeper\'s bank credits ₹500 to the shop\'s account.'],
    ['Step 7 · Confirmation', 'Both you and the shopkeeper get a confirmation, often as a voice alert on the shop\'s sound box. The whole journey took about two seconds and cost you nothing.']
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
      upiText.innerHTML = `<div class="stage" style="font-size:.8rem;letter-spacing:.1em;text-transform:uppercase;color:var(--teal);font-weight:800">${stepText[s][0]}</div><p style="margin:.3em 0 0">${stepText[s][1]}</p>`;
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
      timer = setInterval(() => { if (step >= pos.length - 1) { stop(); return; } go(step + 1); }, 2200);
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
      const links = n * (n - 1) / 2;
      document.getElementById('uCount').textContent = n;
      document.getElementById('links').textContent = links;
      document.getElementById('perUser').textContent = (n - 1).toFixed(0);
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
      // keep pans hanging upright
      document.getElementById('panL').style.transform = `rotate(${-angle}deg)`;
      document.getElementById('panL').style.transformOrigin = '45px 74px';
      document.getElementById('panR').style.transform = `rotate(${-angle}deg)`;
      document.getElementById('panR').style.transformOrigin = '255px 74px';
    };
    [adv, risk].forEach((list) => list.querySelectorAll('li').forEach((li) => li.addEventListener('click', () => { li.classList.toggle('on'); update(); })));
    update();
  }
})();
