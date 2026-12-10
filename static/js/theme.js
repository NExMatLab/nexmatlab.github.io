(() => {
  const key = 'nexmat-theme';
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let preference;
  let button;

  function restore() {
    try { preference = localStorage.getItem(key); } catch {}
    render();
  }

  function render() {
    const theme = ['light', 'dark'].includes(preference)
      ? preference : (system.matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
    if (button) button.setAttribute('aria-checked', String(theme === 'dark'));
  }

  restore();
  system.addEventListener('change', render);
  window.addEventListener('storage', restore);
  window.addEventListener('pageshow', restore);
  document.addEventListener('DOMContentLoaded', () => {
    button = document.getElementById('theme-toggle');
    button.hidden = false;
    render();
    button.addEventListener('click', () => {
      preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(key, preference); } catch {}
      render();
    });
  });
})();
