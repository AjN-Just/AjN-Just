(() => {
  const root = document.documentElement;
  const body = document.body;
  const langButton = document.querySelector('.lang-toggle');
  const themeButton = document.querySelector('.theme-toggle');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  const savedLang = localStorage.getItem('ajn-language') || 'fr';
  const savedTheme = localStorage.getItem('ajn-theme') || 'light';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function setLanguage(lang) {
    root.lang = lang;
    document.querySelectorAll('[data-fr][data-en]').forEach((node) => {
      node.innerHTML = node.dataset[lang];
    });
    if (langButton) langButton.textContent = lang === 'fr' ? 'EN' : 'FR';
    localStorage.setItem('ajn-language', lang);
  }

  function setTheme(theme) {
    body.classList.toggle('dark', theme === 'dark');
    if (themeButton) themeButton.textContent = theme === 'dark' ? '☼' : '◐';
    localStorage.setItem('ajn-theme', theme);
  }

  setLanguage(savedLang);
  setTheme(savedTheme);
  if (langButton) langButton.addEventListener('click', () => setLanguage(root.lang === 'fr' ? 'en' : 'fr'));
  if (themeButton) themeButton.addEventListener('click', () => setTheme(body.classList.contains('dark') ? 'light' : 'dark'));
  if (menuButton && nav) menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    menuButton.textContent = open ? '×' : '☰';
  });

  // Progressive reveal, with a safe fallback for older browsers and reduced motion.
  const revealTargets = document.querySelectorAll(
    'main > section, .section-head, .intro-grid, .discipline-grid article, .content-columns, .timeline article, .education-strip, .project-row, .certificate, .contact-links a, .closing'
  );
  revealTargets.forEach((element, index) => {
    element.classList.add('reveal');
    if (index % 4 === 1) element.classList.add('reveal-delay-1');
    if (index % 4 === 2) element.classList.add('reveal-delay-2');
    if (index % 4 === 3) element.classList.add('reveal-delay-3');
  });

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealTargets.forEach((element) => element.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealTargets.forEach((element) => observer.observe(element));
  }

  // Reading progress indicator.
  const progress = document.createElement('div');
  progress.className = 'reading-progress';
  progress.setAttribute('aria-hidden', 'true');
  progress.innerHTML = '<span></span>';
  body.prepend(progress);
  const progressBar = progress.firstElementChild;
  let progressTicking = false;
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    progressBar.style.transform = `scaleX(${ratio})`;
    progressTicking = false;
  };
  window.addEventListener('scroll', () => {
    if (!progressTicking) {
      window.requestAnimationFrame(updateProgress);
      progressTicking = true;
    }
  }, { passive: true });
  updateProgress();

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();