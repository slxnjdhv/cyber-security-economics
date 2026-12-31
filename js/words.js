// Shows a keyword list as clickable cards (#kw, #kwCard) and as a glossary table (#kwPrint).
// Each word = [word, group, plain meaning, everyday comparison, technical meaning]
window.showWords = function (KW) {
  const $ = (id) => document.getElementById(id);
  if ($('kw')) {
    $('kw').innerHTML = KW.map((k, i) => (i === 0 || KW[i - 1][1] !== k[1] ? `${i ? '</div>' : ''}<h4 style="margin:14px 0 0">${k[1]}</h4><div class="kw-grid">` : '') + `<button type="button" data-k="${i}">${k[0]}</button>`).join('') + '</div>';
    const show = (i) => {
      document.querySelectorAll('[data-k]').forEach((b) => b.classList.toggle('on', +b.dataset.k === i));
      const k = KW[i];
      $('kwCard').innerHTML = `<h3>${k[0]}</h3><dl class="kv"><dt>In simple words</dt><dd><strong>${k[2]}</strong></dd><dt>Think of</dt><dd>${k[3]}</dd><dt>Technical</dt><dd>${k[4]}</dd></dl>`;
    };
    $('kw').onclick = (e) => { const b = e.target.closest('[data-k]'); if (b) show(+b.dataset.k); };
    show(0);
  }
  if ($('kwPrint')) $('kwPrint').innerHTML = '<tr><th>Word</th><th>Simple meaning</th><th>Technical meaning</th></tr>' + KW.map((k) => `<tr><td><strong>${k[0]}</strong></td><td>${k[2]}</td><td>${k[4]}</td></tr>`).join('');
};
