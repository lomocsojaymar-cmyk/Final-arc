const header = document.getElementById('site-header');
const menuToggle = document.getElementById('menu-toggle');
const menuLabel = document.getElementById('menu-label');
const nav = document.getElementById('main-nav');
const mobileLayout = window.matchMedia('(max-width: 900px)');

header.classList.add('enhanced');
menuToggle.hidden = false;

function setMenu(open) {
  header.classList.toggle('menu-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuLabel.textContent = open ? 'Close' : 'Menu';
}

menuToggle.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});
nav.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || !mobileLayout.matches) return;
  setMenu(false);
  const href = link.getAttribute('href');
  if (!href || !href.startsWith('#')) return;
  const section = document.querySelector(href);
  if (section) {
    section.setAttribute('tabindex', '-1');
    section.focus({preventScroll: true});
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuToggle.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!header.contains(event.target)) setMenu(false);
});
header.addEventListener('focusout', (event) => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
});
mobileLayout.addEventListener('change', () => {
  if (!mobileLayout.matches && document.activeElement === menuToggle) nav.querySelector('a').focus();
  if (mobileLayout.matches && nav.contains(document.activeElement)) menuToggle.focus();
  setMenu(false);
});
