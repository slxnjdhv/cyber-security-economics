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

  const H = (from, ret, reply, spf, dkim, dmarc) => `From:        ${from}\nReturn-Path: ${ret}\nReply-To:    ${reply}\nSPF: ${spf}   DKIM: ${dkim}   DMARC: ${dmarc}`;
  classify('mailGame', ['Genuine', 'Spoofed sender', 'Lookalike domain'], [
    { head: H('Bank Alerts &lt;alerts@mybank.example&gt;', 'bounce@mybank.example', 'alerts@mybank.example', 'pass', 'pass', 'pass'), t: 'Your monthly statement is ready. Log in from the app to view it.', a: 0, why: 'The From domain is the bank\'s real one (mybank.example), all checks pass, and the message does not push a link or ask for a password.' },
    { head: H('Bank Alerts &lt;alerts@mybank.example&gt;', 'x91@bulkmail.example', 'kyc-help@freemail.example', 'fail', 'none', 'fail'), t: 'Your KYC has expired. Reply with your card number within 2 hours.', a: 1, why: 'The From line claims to be the bank, but the mail came from another domain and fails SPF and DMARC. Replies would go to a third address.' },
    { head: H('Bank Alerts &lt;alerts@mybannk.example&gt;', 'bounce@mybannk.example', 'alerts@mybannk.example', 'pass', 'pass', 'pass'), t: 'Unusual login found. Verify your account here.', a: 2, why: 'Read the domain letter by letter: <strong>mybannk</strong>. The criminal owns this domain, so every technical check passes. Checks prove <em>which domain</em> sent the mail, not that the domain is honest.' },
    { head: H('Dean Office &lt;dean@college.example&gt;', 'list@alumni.example', 'dean@college.example', 'fail', 'pass (college.example)', 'pass'), t: 'Forwarded by the alumni list: convocation is on Friday at 10 am.', a: 0, why: 'Forwarding often breaks SPF, but the college\'s DKIM signature is intact, so DMARC still passes. One failed check does not prove fraud.' },
    { head: H('Director &lt;director@college.example&gt;', 'director@college.example.pay-desk.example', 'director.office@freemail.example', 'fail', 'fail', 'fail'), t: 'I am in a meeting. Buy gift cards for ₹20,000 and send me the codes.', a: 1, why: 'All three checks fail, the Reply-To is a free mailbox, and the request is urgent and secret: spoofing combined with social engineering.' }
  ]);
  classify('seGame', ['Authority', 'Urgency', 'Greed', 'Helpfulness', 'Social proof'], [
    { t: '"This is Inspector Sharma. You must stay on this video call."', a: 0, why: 'People obey uniforms and titles. No Indian agency arrests anyone on a video call.' },
    { t: '"Your electricity will be cut at 9:30 tonight. Call now."', a: 1, why: 'A short deadline stops the victim from checking.' },
    { t: '"Earn ₹5,000 a day by liking videos. Pay ₹1,000 to join."', a: 2, why: 'A large reward for little work. Expected return is negative.' },
    { t: 'A person with both hands full asks you to hold open the server-room door.', a: 3, why: 'This is <strong>tailgating</strong>: it uses good manners.' },
    { t: '"Everyone in this group has already doubled their money. See the screenshots."', a: 4, why: 'Fake members create the look of a crowd, which starts herd behaviour.' }
  ]);
})();
