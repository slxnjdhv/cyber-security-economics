// Notes section: expand/collapse all, print. Printing opens every note first.
(function () {
  const all = () => document.querySelectorAll('details.note');
  const set = (open) => all().forEach((d) => (d.open = open));
  const ex = document.getElementById('notesExpand');
  const co = document.getElementById('notesCollapse');
  const pr = document.getElementById('notesPrint');
  if (ex) ex.addEventListener('click', () => set(true));
  if (co) co.addEventListener('click', () => set(false));
  if (pr) pr.addEventListener('click', () => { set(true); setTimeout(() => window.print(), 100); });
  window.addEventListener('beforeprint', () => set(true));
})();
