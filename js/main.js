// Riley Hinkson — Portfolio
// Small enhancements only; every page works without JavaScript.

document.documentElement.classList.remove('no-js');

// ---------- Light / dark theme ----------
// js/theme.js picks the starting theme in <head>. This handles the header button.
const root = document.documentElement;
const themeBtn = document.querySelector('.theme-toggle');
const themeMeta = document.querySelector('meta[name="theme-color"]');
const THEME_BAR = { dark: '#ffffff', light: '#0a0a0a' };   // matches --header-bg in style.css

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

// ---------- Case study tabs ----------
// Each tab link points at a section. Show one section at a time instead of a long scroll.
const tabsBar = document.querySelector('.tabs-bar');
const tabLinks = Array.from(document.querySelectorAll('.tabs a'));
const tabPanels = tabLinks.map((a) => document.getElementById(a.hash.slice(1)));

if (tabsBar && tabPanels.length && tabPanels.every(Boolean)) {
  const showTab = (id) => {
    const active = Math.max(0, tabPanels.findIndex((p) => p.id === id));
    tabPanels.forEach((p, i) => { p.hidden = i !== active; });
    tabLinks.forEach((a, i) => {
      if (i === active) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    tabLinks[active].scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };

  tabLinks.forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      showTab(a.hash.slice(1));
      history.replaceState(null, '', a.hash);
      // If the reader was partway down a section, bring the new one to the top
      const header = document.querySelector('.site-header');
      const panelTop = tabPanels.find((p) => !p.hidden).getBoundingClientRect().top + window.scrollY
        - tabsBar.offsetHeight - (header ? header.offsetHeight : 0);
      if (window.scrollY > panelTop) window.scrollTo(0, panelTop);
    });
  });
  window.addEventListener('hashchange', () => showTab(location.hash.slice(1)));
  showTab(location.hash.slice(1));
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
