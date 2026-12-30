// Lab 1: least-significant-bit steganography in the browser, email header check, persuasion tactics.
(function () {
  const { $, classify, save } = U2;
  const cover = $('cCover'), stego = $('cStego'), diff = $('cDiff');
  const ctx = (c) => c.getContext('2d', { willReadFrequently: true });
  const px = (c) => ctx(c).getImageData(0, 0, c.width, c.height);
  const size = (w, h) => [cover, stego, diff].forEach((c) => { c.width = w; c.height = h; });
  const say = (id, html, cls) => { $(id).className = 'out ' + (cls || ''); $(id).innerHTML = html; };
  const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  // Channel index of the n-th usable value (R, G, B; alpha is skipped)
  const at = (n) => Math.floor(n / 3) * 4 + (n % 3);
  const capacity = () => Math.floor((cover.width * cover.height * 3 - 32) / 8);
  let hasStego = false;

  function sample() {
    size(360, 240);
    const c = ctx(cover), g = c.createLinearGradient(0, 0, 0, 240);
    g.addColorStop(0, '#5aa9e6'); g.addColorStop(.6, '#fde2b3'); g.addColorStop(1, '#2e7d4f');
    c.fillStyle = g; c.fillRect(0, 0, 360, 240);
    c.fillStyle = '#f7b733'; c.beginPath(); c.arc(270, 70, 26, 0, 7); c.fill();
    c.fillStyle = '#35566e'; c.beginPath(); c.moveTo(0, 170); c.lineTo(90, 80); c.lineTo(170, 165); c.lineTo(230, 105); c.lineTo(360, 180); c.lineTo(360, 240); c.lineTo(0, 240); c.fill();
    ready();
  }
  function ready() {
    hasStego = false;
    [stego, diff].forEach((c) => ctx(c).clearRect(0, 0, c.width, c.height));
    say('stegoOut', `Cover image ready: ${cover.width} × ${cover.height} pixels. It can hide about <strong>${capacity().toLocaleString('en-IN')} characters</strong>.`);
  }
  function load(file, target, then) {
    const im = new Image();
    im.onload = () => {
      URL.revokeObjectURL(im.src);
      // Cover photos are shrunk to keep the lab fast. A stego file must keep its exact pixels.
      const k = target === cover ? Math.min(1, 800 / im.width) : 1;
      const w = Math.max(1, Math.round(im.width * k)), h = Math.max(1, Math.round(im.height * k));
      if (target === cover) size(w, h); else { target.width = w; target.height = h; }
      const c = ctx(target); c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.drawImage(im, 0, 0, w, h); then();
    };
    im.onerror = () => say('stegoOut', 'That file could not be opened as an image.', 'bad');
    im.src = URL.createObjectURL(file);
  }
  function hide() {
    const msg = new TextEncoder().encode($('secret').value);
    if (!msg.length) return say('stegoOut', 'Type a message first.', 'bad');
    if (msg.length > capacity()) return say('stegoOut', 'The message is too long for this picture.', 'bad');
    const im = px(cover), orig = new Uint8ClampedArray(im.data), d = im.data;
    const bits = msg.length * 8 + 32;
    for (let n = 0; n < bits; n++) {
      const bit = n < 32 ? (msg.length >>> (31 - n)) & 1 : (msg[(n - 32) >> 3] >> (7 - ((n - 32) & 7))) & 1;
      d[at(n)] = (d[at(n)] & 254) | bit;
    }
    ctx(stego).putImageData(im, 0, 0);
    // Mark every changed pixel with an enlarged square, otherwise it is too small to see
    const c = ctx(diff), z = Math.max(6, Math.round(im.width / 45));
    c.fillStyle = '#0d2b45'; c.fillRect(0, 0, im.width, im.height); c.fillStyle = '#f0a020';
    let changed = 0;
    for (let p = 0; p < d.length; p += 4) {
      if (d[p] !== orig[p] || d[p + 1] !== orig[p + 1] || d[p + 2] !== orig[p + 2]) {
        changed++;
        c.fillRect((p / 4) % im.width, Math.floor(p / 4 / im.width), z, z);
      }
    }
    hasStego = true;
    say('stegoOut', `Message hidden. <strong>${changed.toLocaleString('en-IN')}</strong> of ${(d.length / 4).toLocaleString('en-IN')} pixels changed, each by at most 1 step out of 255. The two pictures look the same.`, 'ok');
  }
  function read(canvas) {
    const im = px(canvas), d = im.data, max = Math.floor((im.width * im.height * 3 - 32) / 8);
    let len = 0;
    for (let n = 0; n < 32; n++) len = len * 2 + (d[at(n)] & 1);
    if (!len || len > max) return null;
    const out = new Uint8Array(len);
    for (let n = 0; n < len * 8; n++) out[n >> 3] = (out[n >> 3] << 1) | (d[at(n + 32)] & 1);
    try { return new TextDecoder('utf-8', { fatal: true }).decode(out); } catch (e) { return null; }
  }
  const report = (m, src) => m === null
    ? say('revealOut', `<strong>No readable message</strong> in ${src}. Either nothing was hidden or the hidden bits were destroyed.`, 'bad')
    : say('revealOut', `<strong>Hidden message found in ${src}:</strong> ${esc(m)}`, 'ok');
  const need = () => hasStego || (say('revealOut', 'Hide a message first (step 2).', 'bad'), false);

  $('bSample').onclick = sample;
  $('fCover').onchange = (e) => e.target.files[0] && load(e.target.files[0], cover, ready);
  $('bHide').onclick = hide;
  $('bSave').onclick = () => need() && stego.toBlob((b) => save('holiday-photo.png', b));
  $('bReveal').onclick = () => need() && report(read(stego), 'the right-hand picture');
  $('fStego').onchange = (e) => {
    const t = document.createElement('canvas');
    if (e.target.files[0]) load(e.target.files[0], t, () => report(read(t), 'the uploaded file'));
  };
  $('bJpeg').onclick = () => need() && stego.toBlob((b) => {
    const t = document.createElement('canvas');
    load(b, t, () => report(read(t), 'the copy after JPEG compression'));
  }, 'image/jpeg', .7);
  sample();

  /* ---------- Part B: email detective ---------- */
  const CLASSES = ['Likely legitimate', 'Suspected impersonation', 'Suspicious lookalike domain', 'Authenticated but potentially fraudulent', 'Insufficient information'];
  const MAILS = [
    { name: 'MyBank Alerts', from: 'alerts@mybank.example', ret: 'bounce@mybank.example', reply: 'alerts@mybank.example', auth: ['pass', 'pass', 'pass'], body: 'Your statement for November is ready. Open the MyBank app to view it.', a: 0,
      why: ['The From, Return-Path and Reply-To domains are the same and belong to the bank.', 'All three checks pass.', 'It asks for nothing: no link, no password, no hurry.'], signs: ['None found'], act: 'Open the app yourself. This habit is safe even when a message is genuine.' },
    { name: 'MyBank KYC Team', from: 'alerts@mybank.example', ret: 'x91@bulkmail.example', reply: 'kyc-help@freemail.example', auth: ['fail', 'none', 'fail'], body: 'Your KYC has expired. Reply with your card number within 2 hours or your account will be blocked.', a: 1,
      why: ['The visible From says mybank.example, but the mail was sent from another domain.', 'DMARC fails: no approved domain matches the From line.', 'Your reply would go to a free mailbox, not to the bank.'], signs: ['Reply-To is different', 'A 2-hour deadline (loss aversion)', 'Asks for a card number'], act: 'Do not reply. Report it as phishing and tell the bank through its app.' },
    { name: 'MyBank Security', from: 'alerts@mybannk.example', ret: 'bounce@mybannk.example', reply: 'alerts@mybannk.example', auth: ['pass', 'pass', 'pass'], body: 'New login from Delhi. If this was not you, verify your account here.', a: 2,
      why: ['Read the domain letter by letter: my<strong>bannk</strong>.example has a double n.', 'The criminal owns this domain, so all checks pass correctly.', 'The checks answer "which domain?", not "is it honest?"'], signs: ['Misspelt domain', 'Fear of a stranger\'s login', 'A link to "verify"'], act: 'Do not click. Open the real app and check recent logins.' },
    { name: 'Sharma Paper Supplies', from: 'accounts@sharmapaper.example', ret: 'accounts@sharmapaper.example', reply: 'accounts@sharmapaper.example', auth: ['pass', 'pass', 'pass'], body: 'Dear college office, please pay invoice 211 (₹1,84,000) to our NEW bank account given below. Our old account is under audit. Please do it today.', a: 3,
      why: ['The domain is the real domain of a known supplier, and all checks pass.', 'But the account may be <strong>hacked</strong>: a criminal inside the real mailbox passes every technical check.', 'The request itself is the warning: a new bank account and hurry. This is <strong>business email compromise</strong>.'], signs: ['New bank details by email', '"Today"', 'A reason that cannot be checked'], act: 'Phone the supplier on the number in your old records. Use two-person approval for new bank details.' },
    { name: 'Dean Office', from: 'dean@college.example', ret: 'list@alumni.example', reply: 'dean@college.example', auth: ['fail', 'pass (college.example)', 'pass'], body: 'Forwarded by the alumni list: convocation is on Friday at 10 am in the main hall.', a: 0,
      why: ['SPF fails because the alumni list forwarded the mail from its own server.', 'The college\'s DKIM signature is intact and matches the From domain, so DMARC passes.', 'It gives information and asks for nothing.'], signs: ['One failed check, with an innocent reason'], act: 'Low risk. Check the college website if the event matters to you.' },
    { name: 'Student Research Survey', from: 'survey@studyteam.example', ret: 'survey@studyteam.example', reply: 'survey@studyteam.example', auth: ['pass', 'none', 'not published'], body: 'We are studying how students save money. The survey takes 5 minutes. Would you like to take part?', a: 4,
      why: ['SPF passes, so the server is approved, but the sender has not set up DKIM or DMARC. Many small honest groups have not.', 'We do not know who "studyteam" is.', 'Nothing dangerous is asked yet. The evidence supports neither "honest" nor "fraud".'], signs: ['Unknown sender', 'No name of a college or teacher'], act: 'Find out more before you answer: who runs it, and which data do they collect? Never give bank or ID details in a survey.' }
  ];
  let m = 0, right = 0;
  const showMail = () => {
    const host = $('mailGame');
    if (m >= MAILS.length) {
      host.innerHTML = `<div class="sg-item">You classified ${right} of ${MAILS.length} emails correctly.</div><p>Which reason did you miss most often: the domain, the checks or the request itself? Write it in your lab record.</p><button class="btn small">Start again</button>`;
      host.querySelector('button').onclick = () => { m = 0; right = 0; showMail(); };
      return;
    }
    const x = MAILS[m];
    host.innerHTML = `<p><strong>Email ${m + 1} of ${MAILS.length}</strong></p><div class="mailbox"><dl><dt>Sender name</dt><dd>${x.name}</dd><dt>From</dt><dd>${x.from}</dd><dt>Return-Path</dt><dd>${x.ret}</dd><dt>Reply-To</dt><dd>${x.reply}</dd><dt>Checks</dt><dd>${['SPF', 'DKIM', 'DMARC'].map((k, i) => `${k}: <strong>${x.auth[i]}</strong>`).join(' · ')}</dd></dl><div class="body">${x.body}</div></div>
      <form><fieldset class="choice"><legend>Your decision</legend>${CLASSES.map((c, i) => `<label><input type="radio" name="cls" value="${i}"> ${c}</label>`).join('')}</fieldset><button class="btn small" type="submit">Submit</button></form><div class="out" aria-live="polite">First look for warning signs. Then decide.</div>`;
    host.querySelector('form').onsubmit = (e) => {
      e.preventDefault();
      const out = host.querySelector('.out'), pick = host.querySelector('input:checked');
      if (!pick) { out.className = 'out bad'; out.textContent = 'Choose one answer first.'; return; }
      const ok = +pick.value === x.a; if (ok) right++;
      host.querySelectorAll('.choice label').forEach((l, i) => { l.classList.toggle('right', i === x.a); l.classList.toggle('wrong', !ok && i === +pick.value); l.firstChild.disabled = true; });
      host.querySelector('[type=submit]').hidden = true;
      const li = (a) => '<ul class="pts">' + a.map((y) => `<li>${y}</li>`).join('') + '</ul>';
      out.className = 'out ' + (ok ? 'ok' : 'bad');
      out.innerHTML = `<p><strong>${ok ? 'Correct' : 'Best answer'}: ${CLASSES[x.a]}.</strong></p><p><strong>Reasoning</strong></p>${li(x.why)}<p><strong>Warning signs</strong></p>${li(x.signs)}<p><strong>Recommended action:</strong> ${x.act}</p><button class="btn small" type="button">Next email ▶</button>`;
      out.querySelector('button').onclick = () => { m++; showMail(); };
    };
  };
  showMail();
  classify('seGame', ['Authority', 'Urgency', 'Greed', 'Helpfulness', 'Social proof'], [
    { t: '"This is Inspector Sharma. You must stay on this video call."', a: 0, why: 'People obey uniforms and titles. No Indian agency arrests anyone on a video call.' },
    { t: '"Your electricity will be cut at 9:30 tonight. Call now."', a: 1, why: 'A short deadline stops the victim from checking.' },
    { t: '"Earn ₹5,000 a day by liking videos. Pay ₹1,000 to join."', a: 2, why: 'A large reward for little work. Expected return is negative.' },
    { t: 'A person with both hands full asks you to hold open the server-room door.', a: 3, why: 'This is <strong>tailgating</strong>: it uses good manners.' },
    { t: '"Everyone in this group has already doubled their money. See the screenshots."', a: 4, why: 'Fake members create the look of a crowd, which starts herd behaviour.' }
  ]);
})();
