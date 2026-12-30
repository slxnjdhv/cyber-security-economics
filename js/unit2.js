// Shared by the Unit 2 lessons: a generic "sort the cases" game, sliders and file download.
window.U2 = (function () {
  const $ = (id) => document.getElementById(id);
  const rs = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
  // classify('hostId', ['Cat A', 'Cat B'], [{ t: 'case', head: 'optional header block', a: 0, why: '…' }])
  function classify(id, cats, items) {
    const host = $(id);
    let i = 0, score = 0;
    const show = () => {
      if (i >= items.length) {
        host.innerHTML = `<div class="sg-item">Finished: ${score} / ${items.length} on the first try</div><button class="btn small">Start again</button>`;
        host.querySelector('button').onclick = () => { i = 0; score = 0; show(); };
        return;
      }
      const it = items[i];
      let tried = false;
      host.innerHTML = `<span class="sg-score">${i + 1} / ${items.length} · Score ${score}</span><div style="clear:both;height:10px"></div>${it.head ? `<pre class="head">${it.head}</pre>` : ''}<div class="sg-item">${it.t}</div><div class="sg-opts" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${cats.map((c) => `<button>${c}</button>`).join('')}</div><div class="sg-feedback" aria-live="polite"></div>`;
      const fb = host.querySelector('.sg-feedback');
      host.querySelectorAll('.sg-opts button').forEach((b, n) => {
        b.onclick = () => {
          if (n === it.a) {
            if (!tried) score++;
            b.classList.add('right');
            host.querySelectorAll('.sg-opts button').forEach((x) => (x.disabled = true));
            fb.innerHTML = `<p><strong>Correct.</strong> ${it.why}</p><button class="btn small">Next ▶</button>`;
            fb.querySelector('button').onclick = () => { i++; show(); };
          } else { tried = true; b.classList.add('wrong'); b.disabled = true; fb.textContent = 'Not quite. Look again and try another answer.'; }
        };
      });
    };
    show();
  }
  function sliders(id, defs, onChange) {
    const v = {};
    $(id).innerHTML = defs.map((d) => `<div class="calc-row"><label for="${id}_${d.k}">${d.label}<b id="${id}_${d.k}_v"></b></label><input type="range" id="${id}_${d.k}" min="${d.min}" max="${d.max}" step="${d.step}" value="${d.val}"></div>`).join('');
    const read = () => { defs.forEach((d) => { v[d.k] = +$(`${id}_${d.k}`).value; $(`${id}_${d.k}_v`).textContent = d.fmt ? d.fmt(v[d.k]) : v[d.k]; }); onChange(v); };
    $(id).addEventListener('input', read);
    read();
  }
  function save(name, content, type) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(content instanceof Blob ? content : new Blob([content], { type: type || 'text/plain' }));
    a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  return { $, rs, classify, sliders, save };
})();
