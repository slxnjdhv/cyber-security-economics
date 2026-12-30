// Opens the note that a link points to, for example deception-notes.html#glossary
(function () {
  const open = () => { const d = location.hash && document.querySelector('details' + location.hash); if (d) { d.open = true; d.scrollIntoView(); } };
  window.addEventListener('hashchange', open); open();
})();
