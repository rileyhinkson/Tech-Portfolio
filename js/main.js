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
// Each tab link points at a section of the case study. Show one section at a time
// instead of one long scroll. Without JavaScript every section shows and the tabs
// work as ordinary jump links.
const tabsBar = document.querySelector('.tabs-bar');
const tabRow = document.querySelector('.tabs');
const tabLinks = Array.from(document.querySelectorAll('.tabs a'));
const tabPanels = tabLinks.map((a) => document.getElementById(a.hash.slice(1)));

if (tabsBar && tabRow && tabPanels.length && tabPanels.every(Boolean)) {
  const showTab = (id) => {
    const active = Math.max(0, tabPanels.findIndex((p) => p.id === id));
    tabPanels.forEach((p, i) => { p.hidden = i !== active; });
    tabLinks.forEach((a, i) => {
      if (i === active) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    // On phones the tab row scrolls sideways: keep the active tab in view.
    // Only the row scrolls, never the page.
    const tab = tabLinks[active].getBoundingClientRect();
    const row = tabRow.getBoundingClientRect();
    if (tab.left < row.left || tab.right > row.right) tabRow.scrollLeft += tab.left - row.left - 16;
    return tabPanels[active];
  };

  // If the reader had scrolled down into a section, bring the new one up under the tabs
  const header = document.querySelector('.site-header');
  const scrollToPanel = (panel) => {
    const y = panel.getBoundingClientRect().top + window.scrollY
      - tabsBar.offsetHeight - (header ? header.offsetHeight : 0);
    if (window.scrollY > y) window.scrollTo(0, y);
  };

  tabLinks.forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToPanel(showTab(a.hash.slice(1)));
      history.replaceState(null, '', a.hash);
    });
  });
  window.addEventListener('hashchange', () => scrollToPanel(showTab(location.hash.slice(1))));
  showTab(location.hash.slice(1));
}

// ---------- Keep the footer year current ----------
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
