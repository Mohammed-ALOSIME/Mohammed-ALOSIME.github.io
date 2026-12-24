let savedTheme;
try { savedTheme = localStorage.getItem('mohammed-theme'); } catch { /* OS preference still applies. */ }
document.documentElement.dataset.theme = ['light', 'dark'].includes(savedTheme)
  ? savedTheme
  : (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
