const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelectorAll('.nav-menu a');

function setNavOpen(isOpen) {
  document.body.classList.toggle('nav-open', isOpen);
  navToggle?.setAttribute('aria-expanded', String(isOpen));
  navToggle?.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
}

navToggle?.addEventListener('click', () => {
  setNavOpen(!document.body.classList.contains('nav-open'));
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => setNavOpen(false));
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    setNavOpen(false);
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 900) {
    setNavOpen(false);
  }
});
