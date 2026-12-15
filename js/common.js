// Shared behaviour for all pages: progress bar, reveal-on-scroll, nav highlight, tabs, flip cards, quizzes.
(function () {
  // Reading progress bar
  const bar = document.querySelector('.progress');
  if (bar) {
    const onScroll = () => {
      const h = document.documentElement;
      const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      bar.style.width = pct + '%';
    };
    document.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Reveal sections as they enter the viewport
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  // Highlight the nav link of the section in view
  const navLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
  if (navLinks.length) {
    const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));
  }

  // Tabs: <div class="tabs" data-tabs="name"><button data-tab="id">…  and  <div class="tab-panel" data-panel="id">
  document.querySelectorAll('.tabs').forEach((tabs) => {
    const group = tabs.dataset.tabs;
    tabs.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        tabs.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === btn));
        document.querySelectorAll(`.tab-panel[data-group="${group}"]`).forEach((p) =>
          p.classList.toggle('active', p.dataset.panel === btn.dataset.tab));
      });
    });
  });

  // Flip cards (click or keyboard)
  document.querySelectorAll('.flip').forEach((card) => {
    card.setAttribute('tabindex', '0');
    const toggle = () => card.classList.toggle('flipped');
    card.addEventListener('click', toggle);
    card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  });

  // Quiz engine: reads questions from window.QUIZ and renders into #quiz
  const host = document.getElementById('quiz');
  if (host && window.QUIZ) {
    let answered = 0, correct = 0;
    const scoreEl = document.getElementById('quizScore');
    const updateScore = () => {
      if (scoreEl) scoreEl.textContent = `Score: ${correct} / ${window.QUIZ.length}` + (answered === window.QUIZ.length ? (correct === window.QUIZ.length ? '  Excellent!' : '  Review the explanations above.') : '');
    };
    window.QUIZ.forEach((q, qi) => {
      const box = document.createElement('div');
      box.className = 'q';
      box.innerHTML = `<h4>Q${qi + 1}. ${q.q}</h4><div class="opts"></div><div class="explain"></div>`;
      const opts = box.querySelector('.opts');
      const ex = box.querySelector('.explain');
      q.options.forEach((o, oi) => {
        const b = document.createElement('button');
        b.textContent = o;
        b.addEventListener('click', () => {
          answered++;
          if (oi === q.answer) correct++;
          opts.querySelectorAll('button').forEach((x, xi) => {
            x.disabled = true;
            if (xi === q.answer) x.classList.add('right');
            else if (xi === oi) x.classList.add('wrong');
          });
          ex.innerHTML = (oi === q.answer ? '<strong>Correct.</strong> ' : '<strong>Not quite.</strong> ') + q.why;
          ex.classList.add('show');
          updateScore();
        });
        opts.appendChild(b);
      });
      host.appendChild(box);
    });
    updateScore();
  }
})();
