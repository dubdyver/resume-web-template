(function () {
  const root = document.documentElement;
  const btn = document.getElementById('themeToggle');
  const STORAGE_KEY = 'resume_theme';

  function setTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
      btn?.setAttribute('aria-pressed', 'true');
    } else {
      root.removeAttribute('data-theme');
      btn?.setAttribute('aria-pressed', 'false');
    }
  }

  // Init year
  const y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());

  // Restore theme
  setTheme(localStorage.getItem(STORAGE_KEY) || 'light');

  // Toggle handler
  btn?.addEventListener('click', () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    setTheme(next);
    try { localStorage.setItem(STORAGE_KEY, next); } catch {}
  });
})();
