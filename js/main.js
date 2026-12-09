// Riley Hinkson — Portfolio
// Small enhancements only; every page works without JavaScript.

document.documentElement.classList.remove('no-js');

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
