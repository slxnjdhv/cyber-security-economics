// Small teaching tools shared by the newer lessons: choice pills, step flow, bars and branching scenarios. Needs unit2.js.
window.KIT = (function () {
  const $ = U2.$;
  function pills(id, names, onPick, start) {
    $(id).innerHTML = names.map((n, i) => `<button type="button" data-i="${i}">${n}</button>`).join('');
    const pick = (i) => { [...$(id).children].forEach((b, n) => { b.classList.toggle('active', n === i); b.setAttribute('aria-pressed', n === i); }); onPick(i); };
    $(id).onclick = (e) => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); };
    pick(start || 0);
  }
  // Host is one empty element. text(i) returns the HTML of step i.
  function flow(id, names, text) {
    $(id).innerHTML = `<div class="flow">${names.map((n, k) => `<button type="button"><small>${k + 1}</small>${n}</button>`).join('')}</div><div class="step-out" aria-live="polite"></div><div class="btn-row"><button type="button" class="btn small ghost">◀ Back</button><button type="button" class="btn small">Next ▶</button></div>`;
    const [f, out, row] = $(id).children, [back, next] = row.children, bs = [...f.children];
    let i = 0;
    const go = (n) => {
      i = Math.max(0, Math.min(names.length - 1, n));
      bs.forEach((b, k) => { b.classList.toggle('on', k === i); b.classList.toggle('done', k < i); });
      out.innerHTML = text(i); back.disabled = i === 0; next.disabled = i === names.length - 1;
    };
    bs.forEach((b, k) => { b.onclick = () => go(k); });
    back.onclick = () => go(i - 1); next.onclick = () => go(i + 1); go(0);
  }
  // rows = [label, value, colour, shown text]
  const bars = (rows, max) => rows.map((r) => `<div style="margin:0 0 10px"><div style="display:flex;justify-content:space-between;gap:12px;font-size:.93rem"><span>${r[0]}</span><strong>${r[3]}</strong></div><div style="background:#e6ebf1;border-radius:6px;height:16px;overflow:hidden"><div style="width:${max ? Math.max(0, Math.min(100, r[1] / max * 100)) : 0}%;height:100%;background:${r[2]};transition:width .4s"></div></div></div>`).join('');
  // steps = [{ t: situation, o: [[choice, loss in rupees, result], ...] }]
  function scenario(id, steps, end) {
    const host = $(id);
    let i = 0, loss = 0;
    const show = () => {
      if (i >= steps.length) {
        host.innerHTML = `<div class="sg-item">Total loss: ${U2.rs(loss)}</div><div class="out ${loss ? 'bad' : 'ok'}">${end(loss)}</div><p style="margin:12px 0 0"><button type="button" class="btn small">Try again</button></p>`;
        host.querySelector('button').onclick = () => { i = 0; loss = 0; show(); };
        return;
      }
      const s = steps[i];
      host.innerHTML = `<span class="sg-score">Decision ${i + 1} of ${steps.length} · Loss so far ${U2.rs(loss)}</span><div style="clear:both;height:10px"></div><div class="sg-item" style="text-align:left">${s.t}</div><div class="sg-opts" style="grid-template-columns:1fr">${s.o.map((o) => `<button type="button">${o[0]}</button>`).join('')}</div><div class="sg-feedback" aria-live="polite"></div>`;
      const bs = [...host.querySelectorAll('.sg-opts button')], fb = host.querySelector('.sg-feedback');
      bs.forEach((b, n) => { b.onclick = () => {
        loss += s.o[n][1] || 0; bs.forEach((x) => (x.disabled = true)); b.classList.add(s.o[n][1] || s.o[n][1] === null ? 'wrong' : 'right');
        fb.innerHTML = `<p>${s.o[n][1] ? `<strong>This costs ${U2.rs(s.o[n][1])}.</strong> ` : s.o[n][1] === null ? '<strong>Be careful.</strong> ' : '<strong>Good decision.</strong> '}${s.o[n][2]}</p><button type="button" class="btn small">Next ▶</button>`;
        fb.querySelector('button').onclick = () => { i++; show(); };
      }; });
    };
    show();
  }
  return { $, pills, flow, bars, scenario };
})();
