(() => {
  const root = document.documentElement;
  const body = document.body;
  const langButton = document.querySelector('.lang-toggle');
  const themeButton = document.querySelector('.theme-toggle');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  const savedLang = localStorage.getItem('ajn-language') || 'fr';
  const savedTheme = localStorage.getItem('ajn-theme') || 'light';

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
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();