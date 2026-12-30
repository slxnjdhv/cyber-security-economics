// Shared by all pages of a teaching module: faculty/student mode, progress, word tooltips, reveal buttons.
// Settings stay in this browser (localStorage). Nothing is sent anywhere.
window.MOD = (function () {
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } } };

  /* ---------- One tooltip for words and charts ---------- */
  const tip = document.createElement('div');
  tip.className = 'tip'; tip.id = 'tip'; tip.setAttribute('role', 'tooltip'); tip.hidden = true;
  document.body.appendChild(tip);
  const showTip = (html, x, y) => {
    tip.innerHTML = html; tip.hidden = false;
    const r = tip.getBoundingClientRect(), w = document.documentElement.clientWidth;
    tip.style.left = Math.max(8, Math.min(w - r.width - 8, x - r.width / 2)) + 'px';
    tip.style.top = (y - r.height - 12 < 8 ? y + 22 : y - r.height - 12) + 'px';
  };
  const hideTip = () => { tip.hidden = true; };
  document.querySelectorAll('.term').forEach((t) => {
    t.tabIndex = 0; t.setAttribute('aria-describedby', 'tip');
    const on = () => { const r = t.getBoundingClientRect(); showTip(`<strong>${t.textContent}</strong><br>${t.dataset.d}`, r.left + r.width / 2, r.top); };
    t.addEventListener('mouseenter', on); t.addEventListener('focus', on); t.addEventListener('click', on);
    t.addEventListener('mouseleave', hideTip); t.addEventListener('blur', hideTip);
  });
  document.addEventListener('keydown', (e) => e.key === 'Escape' && hideTip());
  document.addEventListener('scroll', hideTip, { passive: true });

  /* ---------- Faculty / student mode ---------- */
  const modeBtn = document.getElementById('modeBtn');
  const setMode = (f) => {
    document.body.classList.toggle('faculty', f);
    if (modeBtn) { modeBtn.textContent = f ? 'Faculty mode: on' : 'Faculty mode: off'; modeBtn.setAttribute('aria-pressed', f); }
    store.set('t3831-mode', f ? 'faculty' : 'student');
    window.dispatchEvent(new Event('resize'));
  };
  if (modeBtn) modeBtn.onclick = () => setMode(!document.body.classList.contains('faculty'));
  setMode(store.get('t3831-mode') === 'faculty');

  /* ---------- Progress ---------- */
  const key = (id) => 't3831-done-' + id;
  const paint = () => {
    const parts = [...document.querySelectorAll('.modnav [data-part]')];
    parts.forEach((a) => a.classList.toggle('done', store.get(key(a.dataset.part)) === '1'));
    const n = parts.filter((a) => a.classList.contains('done')).length, p = document.getElementById('modProg');
    if (p) p.textContent = `${n} of ${parts.length} parts done`;
    document.querySelectorAll('[data-mark]').forEach((b) => { const d = store.get(key(b.dataset.mark)) === '1'; b.textContent = d ? '✓ Done. Click to undo' : 'Mark this part as done'; b.setAttribute('aria-pressed', d); });
  };
  document.querySelectorAll('[data-mark]').forEach((b) => { b.onclick = () => { store.set(key(b.dataset.mark), store.get(key(b.dataset.mark)) === '1' ? '0' : '1'); paint(); }; });
  paint();

  /* ---------- Reveal answer points ---------- */
  document.querySelectorAll('.reveal-btn').forEach((b) => {
    const t = b.nextElementSibling; t.hidden = true; b.setAttribute('aria-expanded', 'false');
    const label = b.textContent;
    b.onclick = () => { t.hidden = !t.hidden; b.textContent = t.hidden ? label : 'Hide'; b.setAttribute('aria-expanded', !t.hidden); };
  });
  return { showTip, hideTip };
})();
