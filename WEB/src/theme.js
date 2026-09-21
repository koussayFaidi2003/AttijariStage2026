// =========================================================
// THEME — Dark / Light Mode Manager
// =========================================================

const STORAGE_KEY = 'nidp-theme';

export function initTheme() {
  const savedTheme = localStorage.getItem(STORAGE_KEY);
  if (savedTheme) {
    setTheme(savedTheme);
  } else {
    // Check system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(prefersDark ? 'dark' : 'dark'); // Default dark
  }

  // Accessibility
  const highContrast = localStorage.getItem('highContrast') === 'true';
  const textSize = localStorage.getItem('textSize') || 'default';
  
  document.documentElement.setAttribute('data-high-contrast', highContrast);
  document.documentElement.setAttribute('data-text-size', textSize);
}

export function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(STORAGE_KEY, theme);
}

export function getTheme() {
  return document.documentElement.getAttribute('data-theme') || 'dark';
}

export function toggleTheme() {
  const current = getTheme();
  setTheme(current === 'dark' ? 'light' : 'dark');
  return getTheme();
}
