const header = document.getElementById('site-header');
const menuToggle = document.getElementById('menu-toggle');
const menuLabel = document.getElementById('menu-label');
const nav = document.getElementById('main-nav');
const mobileLayout = window.matchMedia('(max-width: 700px)');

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

const phoneStage = document.querySelector('.phone-stage');
const screenSwitch = document.querySelector('.screen-switch');
const screenButtons = Array.from(screenSwitch.querySelectorAll('button'));
const previews = Array.from(document.querySelectorAll('.phone-figure'));
let selectedScreen = 'login';

phoneStage.classList.add('enhanced');
screenSwitch.hidden = false;

function updatePreview() {
  screenButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.screen === selectedScreen)));
  previews.forEach(preview => {
    const active = preview.id === `${selectedScreen}-preview`;
    preview.classList.toggle('is-active', active);
    if (mobileLayout.matches && !active) preview.setAttribute('aria-hidden', 'true');
    else preview.removeAttribute('aria-hidden');
  });
}

screenButtons.forEach(button => button.addEventListener('click', () => {
  selectedScreen = button.dataset.screen;
  updatePreview();
}));
mobileLayout.addEventListener('change', () => {
  if (!mobileLayout.matches && screenSwitch.contains(document.activeElement)) {
    phoneStage.setAttribute('tabindex', '-1');
    phoneStage.focus({preventScroll: true});
  }
  updatePreview();
});
updatePreview();
