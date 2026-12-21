try {
  const savedTheme = localStorage.getItem('eo-short-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }
} catch (e) {}
