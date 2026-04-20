/**
 * theme.js — ScoreTrack dark/light mode switcher
 */
(function () {
  const saved = localStorage.getItem('etp_theme') || 'light';
  if (saved === 'dark') document.documentElement.classList.add('dark');

  function setTheme(mode) {
    localStorage.setItem('etp_theme', mode);
    document.documentElement.classList.toggle('dark', mode === 'dark');
    // Update all theme buttons on the page
    document.querySelectorAll('.theme-btn').forEach(btn => {
      btn.textContent = mode === 'dark' ? '☀' : '☾';
      btn.title = mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    });
  }

  // Apply immediately on load
  document.addEventListener('DOMContentLoaded', () => {
    const mode = localStorage.getItem('etp_theme') || 'light';
    document.querySelectorAll('.theme-btn').forEach(btn => {
      btn.textContent = mode === 'dark' ? '☀' : '☾';
      btn.title = mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    });
  });

  window.toggleTheme = function () {
    const isDark = document.documentElement.classList.contains('dark');
    setTheme(isDark ? 'light' : 'dark');
  };
})();
