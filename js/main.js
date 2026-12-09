// Riley Hinkson — Portfolio
// Small enhancements only; every page works without JavaScript.

document.documentElement.classList.remove('no-js');

// ---------- Light / dark theme ----------
// js/theme.js picks the starting theme in <head>. This handles the header button.
const root = document.documentElement;
const themeBtn = document.querySelector('.theme-toggle');
const themeMeta = document.querySelector('meta[name="theme-color"]');
const THEME_BAR = { dark: '#0a0a0a', light: '#f6f3ee' };   // matches --bg in style.css

const applyTheme = (theme) => {
  root.setAttribute('data-theme', theme);
  if (themeMeta) themeMeta.setAttribute('content', THEME_BAR[theme]);
  if (themeBtn) {
    themeBtn.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
  }
};
const savedTheme = () => {
  try { return localStorage.getItem('theme'); } catch (e) { return null; }
};

applyTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });
}

// Follow the device setting live, unless the visitor picked a theme themselves
if (window.matchMedia) {
  matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
    if (!savedTheme()) applyTheme(e.matches ? 'light' : 'dark');
  });
}

// ---------- Mobile menu ----------
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');

if (toggle && links) {
  const setMenu = (open) => {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  const isOpen = () => links.classList.contains('open');

  toggle.addEventListener('click', () => setMenu(!isOpen()));

  // Close after tapping a link, tapping outside the menu, or pressing Escape
  links.addEventListener('click', (e) => {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('click', (e) => {
    if (isOpen() && !e.target.closest('.site-header')) setMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) {
      setMenu(false);
      toggle.focus();
    }
  });
}

// ---------- Fade sections in as they scroll into view ----------
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  // No size threshold: tall blocks on a phone still reveal as soon as they enter the screen.
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px' }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}

// ---------- Keep the footer year current ----------
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
