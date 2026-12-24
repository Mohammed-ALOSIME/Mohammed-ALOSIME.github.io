const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
function syncTheme() {
  const isLight = root.dataset.theme === 'light';
  themeButton.setAttribute('aria-label', isLight ? themeButton.dataset.darkLabel : themeButton.dataset.lightLabel);
  themeButton.title = themeButton.getAttribute('aria-label');
  document.querySelector('meta[name="theme-color"]').content = isLight ? '#ffffff' : '#181818';
}
syncTheme();
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', event => {
  let saved;
  try { saved = localStorage.getItem('mohammed-theme'); } catch { /* Use the OS preference. */ }
  if (!['light', 'dark'].includes(saved)) {
    root.dataset.theme = event.matches ? 'dark' : 'light';
    syncTheme();
  }
});
// Initialise once, keeping subsequent visitor choices when resizing the page.
if (matchMedia('(min-width: 761px)').matches) {
  document.querySelectorAll('.career-role').forEach(role => {
    if (role.querySelector('ul')) role.open = true;
  });
}
themeButton.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('mohammed-theme', root.dataset.theme); } catch { /* The toggle also works when storage is blocked. */ }
  syncTheme();
});

const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
function closeMenu() {
  mobileNav.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', menuButton.dataset.openLabel);
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? menuButton.dataset.closeLabel : menuButton.dataset.openLabel);
  mobileNav.hidden = !open;
});
mobileNav.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobileNav.hidden) { closeMenu(); menuButton.focus(); }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});
matchMedia('(min-width: 1080px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

const languageLink = document.querySelector('.language-toggle');
languageLink.addEventListener('click', () => {
  languageLink.href = new URL(languageLink.getAttribute('href').split('#')[0] + location.hash, location.origin).href;
});

const navLinks = [...document.querySelectorAll('.desktop-nav a')];
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      for (const link of navLinks) {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }
  }
}, { rootMargin: '-15% 0px -65% 0px' });
document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
