// Theory demos for "Hidden Messages and Deception": keywords, step players, bits, email journey, web address, scam call.
(function () {
  const { $ } = U2;
  const bin = (n) => n.toString(2).padStart(8, '0');

  /* ---------- Keywords: [word, group, plain meaning, everyday comparison, technical meaning] ---------- */
  const KW = [
    ['Digital message', 'Computer basics', 'Any information sent by a device.', 'A letter, but written in numbers.', 'Email, SMS, photo or voice note, sent as a series of bits.'],
    ['Bit', 'Computer basics', 'The smallest piece of information: a 0 or a 1.', 'A light switch: off or on.', 'Short for <em>binary digit</em>. All files, photos and calls are stored as bits.'],
    ['Byte', 'Computer basics', 'A group of 8 bits.', 'A word made of 8 letters, using only the letters 0 and 1.', '8 bits give 2<sup>8</sup> = 256 different values, from 0 to 255.'],
    ['Pixel', 'Computer basics', 'One tiny coloured dot in a picture.', 'One tile in a floor mosaic.', 'Usually 3 bytes: one each for Red, Green and Blue (RGB).'],
    ['Compression', 'Computer basics', 'Making a file smaller.', 'Writing short notes instead of the full lecture.', '<strong>Lossless</strong> (PNG) keeps every bit. <strong>Lossy</strong> (JPEG) throws away small details to save space.'],
    ['Cover medium', 'Steganography', 'The normal-looking file used for hiding.', 'The birthday cake in which a key is hidden.', 'Also called the <em>carrier</em> or cover file. After hiding, it is called the <strong>stego medium</strong>.'],
    ['Payload', 'Steganography', 'The secret content that is hidden.', 'The key inside the cake.', 'In malware, payload means the part that does the harm.'],
    ['LSB', 'Steganography', 'The last bit of a number, which matters least.', 'The last rupee in ₹10,001. Nobody notices if it changes.', '<em>Least Significant Bit</em>. Changing it changes the value by only 1.'],
    ['Robustness', 'Steganography', 'The hidden message survives changes to the file.', 'Permanent ink against rain.', 'LSB messages are not robust: JPEG compression destroys them.'],
    ['Steganalysis', 'Steganography', 'Finding hidden messages.', 'A customs officer checking a suitcase for a false bottom.', 'Uses statistics, because hidden bits change the natural pattern of a picture.'],
    ['Encryption', 'Steganography', 'Scrambling a message so only the right key can read it.', 'A locked box. Everyone sees the box; only the key opens it.', 'Turns <em>plaintext</em> into <em>ciphertext</em>.'],
    ['Server', 'Internet and email', 'A computer that serves other computers.', 'A post office that stores and forwards letters.', 'An email server sends, receives and stores mail for many users.'],
    ['Domain', 'Internet and email', 'The name of a website or email owner, such as college.example.', 'The name board of a shop.', 'The part someone must register. In an email address it comes after the @ sign.'],
    ['IP address', 'Internet and email', 'The number of a device on the internet.', 'A house address.', 'Example: 203.0.113.7. Networks use it to deliver data.'],
    ['DNS', 'Internet and email', 'The system that turns names into numbers.', 'The contact list in your phone: you tap a name, it finds the number.', '<em>Domain Name System</em>. It also stores public notes about a domain, such as SPF and DKIM records.'],
    ['Header', 'Internet and email', 'The delivery details of an email, usually hidden from view.', 'The stamps and postmarks on an envelope.', 'Contains From, Return-Path, Reply-To, the servers used and the check results.'],
    ['Digital identity', 'Internet and email', 'The information that represents you online.', 'Your ID card, but made of data.', 'Email address, phone number, user ID, photo and login details.'],
    ['Authentication', 'Internet and email', 'Proving that you are who you claim to be.', 'Showing your ID card at the exam hall.', 'Uses something you <strong>know</strong> (password), <strong>have</strong> (phone) or <strong>are</strong> (fingerprint).'],
    ['SPF', 'Email checks', 'A list of servers allowed to send mail for a domain.', 'The guard has a list of approved delivery staff.', '<em>Sender Policy Framework</em>: a DNS record of the Return-Path domain, compared with the IP address of the sending server. It does not check the visible From line.'],
    ['DKIM', 'Email checks', 'A digital seal on the email.', 'A wax seal: if the letter is changed, the seal breaks.', '<em>DomainKeys Identified Mail</em>: signed with a private key, checked with a public key kept in DNS.'],
    ['DMARC', 'Email checks', 'A rule that says what to do when the checks fail.', 'The owner tells the guard: "If the name does not match, do not let them in."', 'The domain that passed SPF or DKIM must match the visible From domain. Policy: none, quarantine or reject.'],
    ['OTP', 'Tricking people', 'A code that works once, for a short time.', 'A cinema ticket: valid for one show only.', '<em>One-Time Password</em>. It proves you have the phone. Give it away and the proof belongs to the thief.'],
    ['KYC', 'Tricking people', 'The identity check done by a bank.', 'Showing papers when you open an account.', '<em>Know Your Customer</em>. Criminals use the word because everyone has heard of it.'],
    ['Threat and cybercrime', 'Tricking people', 'A threat could cause harm. A cybercrime breaks the law.', 'Dark clouds are a threat; the storm is the event.', 'A weak password creates a risk; using it to enter an account is an offence.'],
    ['Pretext', 'Tricking people', 'A made-up story used to win trust.', 'An actor\'s role in a play.', 'Built from real facts about the victim, often taken from social media.'],
    ['Phishing', 'Tricking people', 'Fake messages that fish for secrets.', 'Bait on a hook.', 'By email: phishing. By voice call: <strong>vishing</strong>. By SMS: <strong>smishing</strong>.']
  ];
  $('kw').innerHTML = KW.map((k, i) => (i === 0 || KW[i - 1][1] !== k[1] ? `${i ? '</div>' : ''}<h4 style="margin:14px 0 0">${k[1]}</h4><div class="kw-grid">` : '') + `<button data-k="${i}">${k[0]}</button>`).join('') + '</div>';
  const showKw = (i) => {
    document.querySelectorAll('[data-k]').forEach((b) => b.classList.toggle('on', +b.dataset.k === i));
    const k = KW[i];
    $('kwCard').innerHTML = `<h3>${k[0]}</h3><dl class="kv"><dt>In simple words</dt><dd><strong>${k[2]}</strong></dd><dt>Think of</dt><dd>${k[3]}</dd><dt>Technical</dt><dd>${k[4]}</dd></dl>`;
  };
  $('kw').onclick = (e) => { const b = e.target.closest('[data-k]'); if (b) showKw(+b.dataset.k); };
  showKw(0);
  if ($('kwPrint')) $('kwPrint').innerHTML = '<tr><th>Word</th><th>Simple meaning</th><th>Technical meaning</th></tr>' + KW.map((k) => `<tr><td><strong>${k[0]}</strong></td><td>${k[2]}</td><td>${k[4]}</td></tr>`).join('');

  /* ---------- Player: Back / Next / Play for any list of steps ---------- */
  function player(host, count, render, ms) {
    let i = 0, timer = null;
    host.innerHTML = '<button class="btn small ghost">◀ Back</button><button class="btn small">Next ▶</button><button class="btn small amber">Play</button>';
    const [back, next, play] = host.children;
    const stop = () => { clearInterval(timer); timer = null; play.textContent = 'Play'; };
    const go = (n) => { i = Math.max(0, Math.min(count() - 1, n)); render(i); back.disabled = i === 0; next.disabled = i === count() - 1; if (i === count() - 1) stop(); };
    back.onclick = () => { stop(); go(i - 1); };
    next.onclick = () => { stop(); go(i + 1); };
    play.onclick = () => {
      if (timer) return stop();
      go(i === count() - 1 ? 0 : i + 1);
      if (i < count() - 1) { timer = setInterval(() => go(i + 1), ms || 3500); play.textContent = 'Pause'; }
    };
    go(0);
    return (n) => { stop(); go(n); };
  }
  function flow(id, steps, ms) {
    $(id).innerHTML = `<div class="flow">${steps.map((s, n) => `<button data-n="${n}"><small>STEP ${n + 1}</small>${s[0]}</button>`).join('')}</div><div class="step-out" aria-live="polite"></div><div class="btn-row"></div>`;
    const bs = [...$(id).querySelectorAll('.flow button')], out = $(id).querySelector('.step-out');
    const go = player($(id).querySelector('.btn-row'), () => steps.length, (i) => {
      bs.forEach((b, n) => { b.classList.toggle('on', n === i); b.classList.toggle('done', n < i); });
      out.innerHTML = `<div>${steps[i][1]}</div>`;
    }, ms);
    bs.forEach((b, n) => { b.onclick = () => go(n); });
  }

  /* ---------- Steganography ---------- */
  const px = (v, s) => `<span style="display:inline-block;width:${s}px;height:${s}px;background:rgb(${v});border-radius:3px;margin:1px;vertical-align:middle"></span>`;
  const mosaic = ['90,169,230', '96,171,229', '247,183,51', '245,180,48', '92,168,228', '250,190,60', '200,120,60', '244,178,50'];
  flow('zoomFlow', [
    ['Photo', '<p>A photo looks smooth, but the computer does not store "a mountain" or "a sun".</p><p>It stores a very large <strong>grid of dots</strong>.</p>'],
    ['Pixels', `<p>${mosaic.map((v) => px(v, 34)).join('')}</p><p>Zoom in and you see the dots. Each one is a <strong>pixel</strong> with one colour. Our sample photo has 360 × 240 = <strong>86,400 pixels</strong>.</p>`],
    ['Numbers', `<p>${px('200,120,60', 44)} = Red <strong>200</strong>, Green <strong>120</strong>, Blue <strong>60</strong></p><p>Each pixel is a recipe of three colours. Every colour gets a number from <strong>0</strong> (none) to <strong>255</strong> (full).</p>`],
    ['Bits', `<p>Red 200 is stored as <strong style="font-family:Consolas,monospace">${bin(200)}</strong></p><p>The computer writes each number using eight 0s and 1s. The <strong>last</strong> one is the <strong>LSB</strong>. That is where we hide the message.</p>`]
  ]);

  // One pixel from three numbers
  const rgb = [['Red', 68], ['Green', 140], ['Blue', 190]];
  $('rgbRows').innerHTML = rgb.map(([n, v], i) => `<div class="rgbrow"><label for="rgb${i}"><strong>${n}</strong></label><input type="range" id="rgb${i}" min="0" max="255" value="${v}"><strong id="rgbv${i}"></strong><code id="rgbb${i}"></code></div>`).join('');
  const drawRgb = () => {
    const v = [0, 1, 2].map((i) => +$('rgb' + i).value);
    v.forEach((x, i) => { $('rgbv' + i).textContent = x; $('rgbb' + i).innerHTML = bin(x).slice(0, 7) + `<u>${x & 1}</u>`; });
    $('rgbSw').style.background = `rgb(${v})`; $('rgbSw').textContent = `(${v.join(', ')})`;
    $('rgbOut').innerHTML = `One pixel = 3 numbers = <strong>24 bits</strong>. The three last bits (<strong>${v.map((x) => x & 1).join(', ')}</strong>) can carry 3 bits of a secret message.`;
  };
  $('rgbRows').addEventListener('input', drawRgb); drawRgb();

  let val = 200;
  const drawBits = () => {
    const b = bin(val), o = bin(200);
    $('bitRow').innerHTML = [...b].map((c, i) => `<button class="${c === '1' ? 'one ' : ''}${c !== o[i] ? 'chg' : ''}" data-b="${7 - i}" aria-label="Bit worth ${1 << (7 - i)}, now ${c}">${c}</button>`).join('') + [...b].map((_, i) => `<span>${1 << (7 - i)}</span>`).join('');
    $('swNew').style.background = `rgb(${val},120,60)`; $('swNew').textContent = `Red = ${val}`;
    const d = Math.abs(val - 200);
    $('bitOut').innerHTML = d === 0 ? 'Nothing changed yet. Click the <strong>last</strong> bit (worth 1), then the <strong>first</strong> bit (worth 128).'
      : d <= 3 ? `The number changed by <strong>${d}</strong>. Can you see any difference between the two colours? <strong>This is why the hiding works.</strong>`
        : `The number changed by <strong>${d}</strong>. ${d >= 32 ? 'The colour is clearly different, so people would notice.' : 'Look closely: a small difference may be visible.'}`;
  };
  $('bitRow').onclick = (e) => { const b = e.target.closest('[data-b]'); if (b) { const n = b.dataset.b; val ^= 1 << n; drawBits(); $('bitRow').querySelector(`[data-b="${n}"]`).focus(); } };
  $('bitReset').onclick = () => { val = 200; drawBits(); };
  drawBits();

  const vals = [200, 121, 60, 201, 122, 61, 199, 120], names = ['R1', 'G1', 'B1', 'R2', 'G2', 'B2', 'R3', 'G3'];
  let letter = 'A';
  const lsb = (v, on) => `${bin(v).slice(0, 7)}${on ? `<u>${v & 1}</u>` : v & 1}`;
  const letterGo = player($('letterBtns'), () => 10, (i) => {
    const bits = bin(letter.charCodeAt(0));
    $('letterCells').innerHTML = vals.map((v, n) => {
      const done = i > n, nv = (v & 254) | +bits[n];
      return `<div class="cell ${i === n + 1 ? 'now' : done ? 'done' : ''}"><strong>${names[n]}</strong><br><span class="bit">${bits[n]}</span><br>${v} → ${done ? nv : '?'}<br>${done ? lsb(nv, true) : lsb(v)}</div>`;
    }).join('');
    const changed = vals.filter((v, n) => (v & 1) !== +bits[n]).length;
    if (i === 0) $('letterOut').innerHTML = `<p>The letter <strong>${letter}</strong> has the code number <strong>${letter.charCodeAt(0)}</strong> (from the ASCII table), which is <strong>${bits}</strong> in bits. We need 8 colour values to hide its 8 bits: that is less than 3 pixels.</p>`;
    else if (i === 9) $('letterOut').innerHTML = `<p><strong>Done.</strong> Only ${changed} of 8 numbers changed, and each by just 1. To read the message, the receiver collects the last bits: <strong>${bits}</strong> = ${letter.charCodeAt(0)} = <strong>${letter}</strong>.</p>`;
    else {
      const v = vals[i - 1], b = +bits[i - 1], nv = (v & 254) | b;
      $('letterOut').innerHTML = `<p>Bit ${i} of the letter is <strong>${b}</strong>. The last bit of ${names[i - 1]} (${v}) is <strong>${v & 1}</strong>. ${nv === v ? 'It is already correct, so <strong>nothing changes</strong>.' : `It is replaced, so ${v} becomes <strong>${nv}</strong>.`}</p>`;
    }
  }, 1500);
  $('letterIn').oninput = (e) => { const c = e.target.value.toUpperCase().replace(/[^A-Z]/g, '').slice(-1); e.target.value = c; if (c) { letter = c; letterGo(0); } };

  /* ---------- Spoofing: the journey of an email ---------- */
  const X = { sender: 0, server: 200, dns: 400, recv: 400, box: 600 };
  const mail = {
    good: { from: 'alerts@mybank.example', steps: [
      ['sender', 'The bank writes an email. The visible name is <strong>alerts@mybank.example</strong>.', {}],
      ['server', 'The bank\'s own mail server adds a <strong>DKIM seal</strong> using its secret (private) key, and sends the mail.', {}],
      ['recv', 'The receiving server (for example, your college\'s) asks <strong>DNS</strong>: "Which servers may send for mybank.example?" The sending server is on the list.', { SPF: 1 }],
      ['recv', 'It takes the bank\'s <strong>public key</strong> from DNS and tests the seal. The seal is unbroken, so the signed parts were not changed.', { SPF: 1, DKIM: 1 }],
      ['recv', 'The domain that passed is the <strong>same</strong> as the visible From domain. DMARC is satisfied.', { SPF: 1, DKIM: 1, DMARC: 1 }],
      ['box', '<strong>Delivered to the inbox.</strong>', { SPF: 1, DKIM: 1, DMARC: 1 }]] },
    fake: { from: 'alerts@mybank.example (false)', steps: [
      ['sender', 'A criminal writes an email and simply <strong>types</strong> alerts@mybank.example as the sender. The email system lets anyone type any name, like the "From" line on a paper envelope.', {}],
      ['server', 'It leaves from the criminal\'s <strong>own server</strong>. That server does not have the bank\'s secret key, so it cannot make the bank\'s seal.', {}],
      ['recv', 'The criminal also wrote the bank\'s domain as the delivery address (Return-Path). The receiving server asks DNS for the bank\'s list. The criminal\'s server is <strong>not on it</strong>.', { SPF: 0 }],
      ['recv', 'There is <strong>no valid seal</strong> from mybank.example.', { SPF: 0, DKIM: 0 }],
      ['recv', 'Nothing matches the From domain. The receiving server reads the bank\'s DMARC rule: <strong>reject</strong>.', { SPF: 0, DKIM: 0, DMARC: 0 }],
      ['box', '<strong>Blocked.</strong> If the bank had set no DMARC rule, this mail might have reached you. That is why organisations must switch it on.', { SPF: 0, DKIM: 0, DMARC: 0 }]] },
    look: { from: 'alerts@mybannk.example', steps: [
      ['sender', 'The criminal buys a <strong>new, similar name</strong>: my<strong>bannk</strong>.example, with a double n.', {}],
      ['server', 'The criminal owns this domain, so the SPF list and the DKIM key can be set up <strong>correctly</strong>.', {}],
      ['recv', 'The server is on the list of mybannk.example.', { SPF: 1 }],
      ['recv', 'The seal of mybannk.example is valid.', { SPF: 1, DKIM: 1 }],
      ['recv', 'Everything matches, because the mail really is from mybannk.example.', { SPF: 1, DKIM: 1, DMARC: 1 }],
      ['box', '<strong>Delivered to the inbox!</strong> Computers checked the name correctly. Only a <strong>careful human</strong> sees that it is the wrong name.', { SPF: 1, DKIM: 1, DMARC: 1 }]] }
  };
  let sc = 'good';
  const mailGo = player($('mailBtns'), () => 6, (i) => {
    const [pos, text, chk] = mail[sc].steps[i], lost = sc === 'fake' && i === 5;
    $('mailDot').style.transform = `translate(${lost ? X.recv + 100 : X[pos]}px, 0)`;
    // On phones the diagram is wider than the screen: keep the envelope in view
    const wrap = $('mailDot').closest('.scene-wrap');
    wrap.scrollTo({ left: (X[pos] + 100) / 800 * wrap.scrollWidth - wrap.clientWidth / 2, behavior: 'smooth' });
    $('mailDotC').setAttribute('fill', sc === 'good' ? '#2e9d5b' : '#d64545');
    ['sender', 'server', 'recv', 'box'].forEach((n) => $('n_' + n).classList.toggle('on', n === pos && !lost));
    $('n_dns').classList.toggle('on', i >= 2 && i <= 4); $('dnsLine').style.stroke = i >= 2 && i <= 4 ? '#f0a020' : '#c8d1db';
    $('mailFrom').textContent = 'From: ' + mail[sc].from; $('boxT').textContent = lost ? 'Blocked' : 'Inbox';
    $('mailBadges').innerHTML = ['SPF', 'DKIM', 'DMARC'].map((k) => `<span class="${k in chk ? (chk[k] ? 'pass' : 'fail') : ''}">${k}: ${k in chk ? (chk[k] ? 'pass' : 'fail') : 'waiting'}</span>`).join('');
    $('mailText').innerHTML = `<p><strong>Step ${i + 1} of 6.</strong> ${text}</p>`;
  }, 4500);
  $('mailPick').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; sc = b.dataset.s; [...$('mailPick').children].forEach((x) => x.classList.toggle('active', x === b)); mailGo(0); };

  /* ---------- Web address ---------- */
  const E = { https: 'The connection is <strong>encrypted</strong>: outsiders cannot read it. It does <strong>not</strong> mean the owner is honest. Criminals use https too.', sub: 'A <strong>subdomain</strong>. The owner of the domain can write <strong>anything</strong> here, even a bank\'s name.', path: 'The <strong>page</strong> inside the site. It proves nothing about the owner.' };
  const urls = [
    ['Real bank', 1, [['https://', E.https], ['www.', E.sub], ['mybank.example', 'The <strong>domain</strong>: the real owner. This is the bank.', 1], ['/login', E.path]]],
    ['Name at the front', 0, [['https://', E.https], ['mybank.example.', E.sub], ['kyc-check.example', 'The <strong>domain</strong>: the real owner is <strong>kyc-check.example</strong>, not the bank.', 1], ['/login', E.path]]],
    ['Similar letters', 0, [['https://', E.https], ['www.', E.sub], ['rnybank.example', 'Look again: it starts with <strong>r and n</strong>, which together look like <strong>m</strong>.', 1], ['/login', E.path]]],
    ['Name at the end', 0, [['https://', E.https], ['secure-help.example', 'The <strong>domain</strong>: the owner is <strong>secure-help.example</strong>.', 1], ['/mybank.example/login', E.path + ' Here the bank\'s name is only a page name.']]]
  ];
  const showUrl = (n) => {
    [...$('urlPick').children].forEach((x, i) => x.classList.toggle('active', i === n));
    const [, ok, parts] = urls[n];
    $('url').innerHTML = parts.map((p, i) => `<button data-u="${i}" class="${p[2] ? 'dom ' + (ok ? 'good' : '') : ''}">${p[0]}</button>`).join('');
    const pick = (i) => { [...$('url').children].forEach((x, k) => x.classList.toggle('on', k === i)); $('urlOut').innerHTML = `<div>${parts[i][1]}</div>`; };
    $('url').onclick = (e) => { const b = e.target.closest('[data-u]'); if (b) pick(+b.dataset.u); };
    pick(parts.findIndex((p) => p[2]));
  };
  $('urlPick').innerHTML = urls.map((u) => `<button>${u[0]}</button>`).join('');
  [...$('urlPick').children].forEach((b, i) => { b.onclick = () => showUrl(i); });
  showUrl(0);

  /* ---------- Social engineering ---------- */
  flow('seFlow', [
    ['Research', '<p><strong>Collect facts.</strong> The criminal reads social media, old leaked data and company pages.</p><p><strong>Technical word:</strong> <em>reconnaissance</em> or <em>footprinting</em>. Using public sources is called <strong>OSINT</strong> (open-source intelligence).</p><p><strong>Example:</strong> "Asha banks with MyBank and lives in Pune."</p>'],
    ['Build trust', '<p><strong>Tell a believable story</strong> (the <em>pretext</em>) and use the facts to sound real.</p><p><strong>Technical word:</strong> <em>pretexting</em>, often with a <strong>spoofed</strong> number or email.</p><p><strong>Example:</strong> "Asha ji, I am calling from MyBank, Pune branch."</p>'],
    ['Exploit', '<p><strong>Create pressure and ask for the one thing needed:</strong> an OTP, a password, a payment or an app installation.</p><p><strong>Technical word:</strong> <em>credential theft</em>. A credential is anything that proves identity.</p><p><strong>Example:</strong> "Your account closes in 10 minutes. Tell me the code."</p>'],
    ['Disappear', '<p><strong>Move the money and cut contact.</strong> Messages are deleted and the SIM is thrown away.</p><p><strong>Technical word:</strong> <em>covering tracks</em>. Money goes through <strong>mule accounts</strong>.</p><p><strong>For the victim:</strong> call <strong>1930</strong> at once. Every minute counts.</p>']
  ], 5000);

  const chat = [
    ['Namaste Asha ji. This is Rahul from MyBank, Pune branch.', 1, 'Pretext + authority', 'The caller knows the name and branch. These facts are easy to find, so they prove <strong>nothing</strong>.'],
    ['Oh, yes. What happened?', 0, 'Trust begins', 'Asha has started to believe the story. The polite tone helps.'],
    ['Your KYC has expired. Your account will be blocked in 10 minutes.', 1, 'Fear + urgency', 'A deadline pushes the brain into fast thinking (<strong>System 1</strong>). A real bank gives notice and time.'],
    ['Please don\'t block it! My fees are due today.', 0, 'Pressure is working', 'Asha has now also told the caller about a weak point: the fees.'],
    ['Don\'t worry, I will help you. Please don\'t disconnect the call.', 1, 'Helpfulness + isolation', 'The caller creates the problem and then offers the solution. Staying on the line stops Asha from asking someone else.'],
    ['You will get a 6-digit code. Tell me the code to update KYC.', 1, 'The real target: OTP', 'At this moment the criminal is logging in as Asha. The OTP is the last lock. The SMS itself says "do not share".'],
    ['I will call the number on my bank card and check.', 0, 'The attack fails', '<strong>Stop, check, call back.</strong> Asha uses a number she already trusts, not one given by the caller. This single habit defeats most such attacks.']
  ];
  player($('chatBtns'), () => chat.length, (i) => {
    $('chat').innerHTML = chat.slice(0, i + 1).map((c) => `<div class="m ${c[1] ? 'bad' : 'me'}">${c[0]}</div>`).join('');
    $('chatOut').innerHTML = `<div><h3>${chat[i][2]}</h3><p>${chat[i][3]}</p></div>`;
  }, 4000);

  flow('chainFlow', [
    ['Social engineering', '<p>An employee gets a call: "I am from the IT team. I am sending you a new design file."</p><p><strong>Hidden: the intention.</strong></p>'],
    ['Spoofing', '<p>The email that follows appears to come from the company\'s own IT address.</p><p><strong>Hidden: the identity.</strong></p>'],
    ['Steganography', '<p>Secret company data is later sent out inside ordinary-looking holiday photos, so the security system sees only pictures. Taking data out secretly is called <strong>data exfiltration</strong>.</p><p><strong>Hidden: the message.</strong></p>'],
    ['Defence', '<p>Breaking <strong>any one link</strong> stops the attack: a call back to IT, a strict DMARC rule, or re-compressing outgoing images.</p><p>Using several protections together is called <strong>defence in depth</strong>.</p>']
  ], 5000);
})();
