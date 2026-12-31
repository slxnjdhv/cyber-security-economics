// Demos for "Organised Crime, Terrorism and the Media": supply chain, gang profit, extortion, cost of fear, security game, news market.
(function () {
  const { $, rs, classify, sliders } = U2;
  const emit = (name, detail) => document.dispatchEvent(new CustomEvent('ov:' + name, { detail })); // tells organised-visuals.js to redraw
  const pc = (n) => n + '%';
  const sg = (n) => (n < 0 ? '−' : '') + rs(Math.abs(n));
  const cr = (n) => '₹' + (+n.toFixed(1)).toLocaleString('en-IN') + ' crore';

  function pills(id, names, onPick, start) {
    $(id).innerHTML = names.map((n, i) => `<button type="button" data-i="${i}">${n}</button>`).join('');
    const pick = (i) => { [...$(id).children].forEach((b, n) => { b.classList.toggle('active', n === i); b.setAttribute('aria-pressed', n === i); }); onPick(i); };
    $(id).onclick = (e) => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); };
    pick(start || 0);
  }
  function flow(id, names, text) {
    let i = 0;
    $(id + 'Flow').innerHTML = names.map((n, k) => `<button type="button"><small>${k + 1}</small>${n}</button>`).join('');
    $(id + 'Btns').innerHTML = '<button type="button" class="btn small ghost">◀ Back</button><button type="button" class="btn small">Next ▶</button>';
    const [back, next] = $(id + 'Btns').children, bs = [...$(id + 'Flow').children];
    const go = (n) => {
      i = Math.max(0, Math.min(names.length - 1, n));
      bs.forEach((b, k) => { b.classList.toggle('on', k === i); b.classList.toggle('done', k < i); });
      $(id + 'Out').innerHTML = text(i); emit(id, i);
      back.disabled = i === 0; next.disabled = i === names.length - 1;
    };
    bs.forEach((b, k) => { b.onclick = () => go(k); });
    back.onclick = () => go(i - 1); next.onclick = () => go(i + 1);
    go(0);
  }
  // Simple horizontal bars: rows = [label, value, colour, text]
  const bars = (rows, max) => rows.map((r) => `<div style="margin:0 0 10px"><div style="display:flex;justify-content:space-between;gap:12px;font-size:.93rem"><span>${r[0]}</span><strong>${r[3]}</strong></div><div style="background:#e6ebf1;border-radius:6px;height:16px;overflow:hidden"><div style="width:${max ? Math.max(0, r[1] / max * 100) : 0}%;height:100%;background:${r[2]};transition:width .4s"></div></div></div>`).join('');

  /* ---------- Games ---------- */
  classify('orgGame', ['Organised crime', 'Not organised crime'], [
    { t: 'A hungry man steals bread from a shop once.', a: 1, why: 'One person, one time. It is theft, but there is no group and no continuity.' },
    { t: 'A group steals cars every month. One person steals, one changes the papers and one sells.', a: 0, why: 'There are <strong>roles, repetition and profit</strong>.' },
    { t: 'Two friends fight outside a cricket match.', a: 1, why: 'It is sudden violence. There is no plan for gain.' },
    { t: 'A network sells leaked exam papers in several cities every year.', a: 0, why: 'It is a <strong>repeated business</strong> run by a group. Indian law may treat it as petty organised crime.' }
  ]);
  classify('tcGame', ['Mainly organised crime', 'Mainly terrorism'], [
    { t: 'A gang locks a hospital\'s files and asks for ₹2 crore. It makes no political demand.', a: 0, why: 'The goal is <strong>money</strong>. The harm is very serious, but that alone does not make it terrorism.' },
    { t: 'A group bombs a market and demands that the government change a policy.', a: 1, why: 'Violence is used to create <strong>fear</strong> and to <strong>force a government</strong>.' },
    { t: 'A gang smuggles gold through an airport every week and pays bribes to avoid attention.', a: 0, why: 'It wants <strong>profit</strong> and avoids publicity.' },
    { t: 'An armed group sells drugs to buy weapons for attacks on the public, to spread its ideology.', a: 1, why: 'The money is only a <strong>means</strong>. The main goal is ideological. This is where the two meet.' }
  ]);
  classify('pbGame', ['Publish', 'Hold', 'Change first'], [
    { t: '"New fake electricity-bill message: do not click the link. Report fraud on 1930."', a: 0, why: 'It <strong>warns</strong> people and harms nobody.' },
    { t: 'The name and photo of a rape survivor, without her permission.', a: 1, why: 'It can cause great harm, and <strong>BNS section 72</strong> makes it an offence, with limited exceptions.' },
    { t: '"Thief arrested": a man was arrested today. No court has heard the case.', a: 2, why: 'Say "a man <strong>accused</strong> of theft". Arrest is not proof of guilt.' },
    { t: 'Live video of police positions during a hostage rescue.', a: 1, why: 'It may help the attackers. Report it <strong>after</strong> the operation ends.' },
    { t: 'A shocking video of a riot. Nobody knows where or when it was made.', a: 1, why: 'It is <strong>not verified</strong>. It may be old, from another place or made with AI.' }
  ]);

  /* ---------- Supply chain ---------- */
  const SC = [
    ['Planner', 'Chooses the story, for example a false job or investment offer. Pays the others.', 'An entrepreneur or manager', 'Trace the money to the top. Arresting only callers leaves the business alive.'],
    ['Data seller', 'Sells lists of phone numbers and names, often taken from leaks.', 'A supplier of raw material', 'Better data protection makes this input scarce and costly.'],
    ['Caller', 'Contacts victims and builds trust. Some callers are themselves victims, tricked with a false job and forced to work.', 'The sales team', 'Awareness reduces the number of people who believe the story.'],
    ['Mule', 'Lends or sells a bank account. Stolen money passes through it.', 'The payment department', 'Banks can freeze the money quickly. Never lend your account, even for a "commission".'],
    ['Cash-out', 'Turns the balance into cash, crypto or goods, so that it is hard to trace.', 'The accounts office', 'Checks at ATMs, exchanges and across borders make this slower and riskier.']
  ];
  flow('sc', SC.map((s) => s[0]), (i) => `<p><strong>Job:</strong> ${SC[i][1]}</p><p><strong>In a normal firm:</strong> ${SC[i][2]}</p><p><strong>Where to break the chain:</strong> ${SC[i][3]}</p>`);

  /* ---------- Gang profit ---------- */
  sliders('gpIn', [
    { k: 'v', label: 'Victims each month: ', min: 0, max: 500, step: 10, val: 200 },
    { k: 'l', label: 'Average loss per victim: ', min: 5000, max: 200000, step: 5000, val: 40000, fmt: rs },
    { k: 's', label: 'Share kept after paying helpers: ', min: 5, max: 90, step: 5, val: 40, fmt: pc },
    { k: 'p', label: 'Monthly chance of being caught: ', min: 0, max: 50, step: 1, val: 2, fmt: pc },
    { k: 'c', label: 'Cost if caught: ', min: 1000000, max: 50000000, step: 1000000, val: 10000000, fmt: rs }
  ], (v) => {
    const gain = v.v * v.l * v.s / 100, pen = v.p * v.c / 100, net = gain - pen, be = gain / v.c * 100;
    const m = Math.max(gain, pen);
    $('gpOut').innerHTML = bars([['Expected gain', gain, '#0e8a87', rs(gain)], ['Expected punishment', pen, '#a33a3a', rs(pen)]], m) +
      `<p style="margin:14px 0 4px">Expected monthly profit</p><p><span class="big-num" style="font-size:1.7rem">${sg(net)}</span></p><div class="out ${net > 0 ? 'bad' : 'ok'}"><strong>${net > 0 ? 'Crime pays. The gang continues.' : 'Crime does not pay. A rational gang stops.'}</strong> ${gain === 0 ? 'With no victims there is no gain.' : be <= 100 ? `The gang breaks even when the chance of being caught is ${be.toFixed(0)}%.` : 'At this gain, even certain capture is not enough to stop it.'}</div>`;
  });

  /* ---------- Extortion: 100 shops, profit uniform on 0 to 1000 ---------- */
  sliders('exIn', [{ k: 'f', label: 'Daily fee demanded from each shop: ', min: 0, max: 1000, step: 50, val: 200, fmt: rs }], (v) => {
    emit('ex', v.f);
    const open = 100 * (1 - v.f / 1000), closed = 100 - open, gang = open * v.f, dead = closed * v.f / 2, own = open * (1000 - v.f) / 2;
    $('exOut').innerHTML = `<div class="badges"><span class="pass">${open} shops open</span><span class="fail">${closed} shops closed</span></div>` +
      bars([['Profit left with open shops', own, '#0e8a87', rs(own)], ['Taken by the gang (transfer)', gang, '#e39a1b', rs(gang)], ['Lost to everybody (deadweight loss)', dead, '#a33a3a', rs(dead)]], 50000) +
      `<div class="out">${v.f === 0 ? '<strong>No extortion.</strong> The market creates ₹50,000 of profit a day.' : v.f < 500 ? '<strong>The gang can gain by asking for more.</strong> But the loss to society is already growing.' : v.f === 500 ? '<strong>The gang earns its maximum here.</strong> A higher fee closes too many shops. Tax economists call this shape a Laffer curve.' : '<strong>The gang is now asking too much.</strong> So many shops have closed that its own income falls.'}</div>`;
  });

  /* ---------- Cost of fear ---------- */
  sliders('cfIn', [
    { k: 'y', label: 'Normal monthly tourism income: ', min: 5, max: 100, step: 5, val: 40, fmt: cr },
    { k: 'd', label: 'First fall in visitors: ', min: 0, max: 100, step: 5, val: 80, fmt: pc },
    { k: 'm', label: 'Months to recover fully: ', min: 0, max: 36, step: 1, val: 12, fmt: (n) => n + ' months' },
    { k: 'x', label: 'Direct damage (repair, medical): ', min: 1, max: 100, step: 1, val: 15, fmt: cr }
  ], (v) => {
    const lost = v.y * v.d / 100 * v.m / 2, x0 = 46, x1 = 330, yb = 150, yt = 24;
    const X = (t) => x0 + t / 36 * (x1 - x0), Y = (s) => yb - s * (yb - yt), low = 1 - v.d / 100;
    $('cfOut').innerHTML = `<svg viewBox="0 0 350 190" role="img" aria-label="Tourism income falls by ${v.d}% and returns to normal after ${v.m} months" style="width:100%;height:auto"><polygon points="${X(0)},${Y(1)} ${X(0)},${Y(low)} ${X(v.m)},${Y(1)}" fill="#f8caca"/><path d="M${x0} ${yt - 10}V${yb}H${x1}" fill="none" stroke="#8595a5"/><path d="M${x0} ${Y(1)}H${x1}" stroke="#8595a5" stroke-dasharray="5 4"/><path d="M${X(0)} ${Y(low)}L${X(v.m)} ${Y(1)}H${x1}" fill="none" stroke="#a33a3a" stroke-width="3"/><g font-size="11" fill="#4a5b6c"><text x="4" y="${Y(1) + 4}">Normal</text><text x="${x0}" y="168">0</text><text x="${X(12)}" y="168" text-anchor="middle">12</text><text x="${X(24)}" y="168" text-anchor="middle">24</text><text x="${x1}" y="168" text-anchor="end">36</text><text x="${(x0 + x1) / 2}" y="185" text-anchor="middle">Months after the attack</text></g></svg><p style="margin:6px 0 10px">The red area is income that never comes.</p>` +
      bars([['Direct damage', v.x, '#1f5a86', cr(v.x)], ['Lost income', lost, '#a33a3a', cr(lost)]], Math.max(v.x, lost)) +
      `<div class="out"><strong>${lost > v.x ? `The indirect cost is ${(lost / v.x).toFixed(1)} times the direct damage.` : 'Here the direct damage is at least as large as the lost income.'}</strong> Faster recovery of trust is an economic policy.</div>`;
  });

  /* ---------- Security game: costs in crore ---------- */
  const COST = [[[5, 5], [10, 4]], [[4, 10], [7, 7]]]; // [A][B], 0 = no protection, 1 = protection
  const MSG = ['Neither pays for protection. Each carries some risk. The total is the lowest: 10.', 'City A is now the easier target, so the risk moves there.', 'City B is now the easier target, so the risk moves there.', 'Both pay, so neither gains an advantage. The total is 14, although each made its best choice.'];
  let a = 0, b = 0, ready = false;
  const paintSg = () => {
    if (!ready) return;
    emit('sg', [a, b]);
    const c = COST[a][b], N = ['No protection', 'Protection'];
    const cell = (i, j) => `<td style="text-align:center;${i === a && j === b ? 'background:#fdebc8;outline:3px solid #e39a1b;outline-offset:-3px;' : ''}"><strong>A: ${COST[i][j][0]} &nbsp; B: ${COST[i][j][1]}</strong></td>`;
    $('sgOut').innerHTML = `<div class="table-scroll"><table class="nice"><tr><th>Cost (₹ crore)</th><th>B: ${N[0]}</th><th>B: ${N[1]}</th></tr>${[0, 1].map((i) => `<tr><td><strong>A: ${N[i]}</strong></td>${cell(i, 0)}${cell(i, 1)}</tr>`).join('')}</table></div><div class="out ${a === b && !a ? 'ok' : 'bad'}"><strong>City A pays ${c[0]}, City B pays ${c[1]}. Total: ${c[0] + c[1]}.</strong> ${MSG[a * 2 + b]}</div><p style="margin:12px 0 0">Lower cost is better. Whatever B does, is A better off with protection? Compare 5 with 4, and then 10 with 7.</p>`;
  };
  pills('sgA', ['No protection', 'Protection'], (i) => { a = i; paintSg(); });
  pills('sgB', ['No protection', 'Protection'], (i) => { b = i; paintSg(); });
  ready = true; paintSg();

  /* ---------- News and the police record ---------- */
  const NEWS = [['Murder', 50, 1], ['Robbery', 25, 9], ['Theft', 15, 55], ['Online fraud', 10, 35]];
  let shown = false;
  const paintNw = () => {
    const chart = (k, col, title) => `<div><h4 style="margin:0 0 12px">${title}</h4>${bars(NEWS.map((n) => [n[0], n[k], col, n[k] + '%']), 60)}</div>`;
    $('nwBox').innerHTML = `<div class="two">${chart(1, '#6b5bd2', 'Share of crime news')}${shown ? chart(2, '#0e8a87', 'Share of recorded crimes') : '<div class="out"><strong>Decide first:</strong> which crime seems most common in this city? Which one is most likely to happen to you?</div>'}</div><p style="margin:12px 0"><button type="button" class="btn small">${shown ? 'Hide the police record' : 'Open the police record ▶'}</button></p>${shown ? '<div class="out" aria-live="polite">Murder is half of the news but 1% of the crimes. Theft and online fraud are 90% of the crimes but only 25% of the news. <strong>Be careful with the record too:</strong> many people never report online fraud, so its true share may be higher.</div>' : ''}`;
    $('nwBox').querySelector('button').onclick = () => { shown = !shown; paintNw(); };
  };
  paintNw();

  /* ---------- Editor's choice ---------- */
  sliders('edIn', [
    { k: 'v', label: 'Extra views from the sensational headline: ', min: 0, max: 1000000, step: 50000, val: 400000, fmt: (n) => n.toLocaleString('en-IN') },
    { k: 'r', label: 'Advertising income per 1,000 views: ', min: 10, max: 300, step: 10, val: 100, fmt: rs },
    { k: 'h', label: 'Harm to the family: ', min: 0, max: 500000, step: 10000, val: 200000, fmt: rs },
    { k: 'f', label: 'Damages the site expects to pay: ', min: 0, max: 500000, step: 10000, val: 0, fmt: rs }
  ], (v) => {
    const ad = v.v / 1000 * v.r, priv = ad - v.f, soc = ad - v.h; // damages are a transfer to the family, so they cancel in the social total
    const msg = priv > 0 && soc < 0 ? ['bad', 'Market failure: good for the site, bad for society.'] : priv <= 0 && soc < 0 ? ['ok', 'The site now has a reason to choose the careful headline.'] : priv <= 0 ? ['', 'The site does not gain from the sensational headline.'] : ['', 'In money terms the gain is not smaller than the harm. But is every harm measurable in rupees?'];
    $('edOut').innerHTML = `<table class="nice"><tr><td>Extra advertising income</td><td><strong>${rs(ad)}</strong></td></tr><tr><td>Private gain of the site</td><td><strong>${sg(priv)}</strong></td></tr><tr><td>Net gain of society</td><td><strong>${sg(soc)}</strong></td></tr></table><div class="out ${msg[0]}"><strong>${msg[1]}</strong></div><p style="margin:12px 0 0">Now raise the damages until the site changes its mind. Making the site pay for the harm <strong>internalises the externality</strong>.</p>`;
  });
})();
