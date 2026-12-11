const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.12 });

const loader = document.querySelector('#site-loader');
const dismissLoader = () => {
  if (!loader || loader.classList.contains('is-leaving')) return;
  loader.classList.add('is-leaving');
  document.body.classList.remove('is-loading');
  document.body.classList.add('is-ready');
  window.setTimeout(() => loader.remove(), 650);
};
document.body.classList.add('is-loading');
window.addEventListener('load', () => window.setTimeout(dismissLoader, 450), { once: true });
window.setTimeout(dismissLoader, 1700);

document.querySelectorAll('.catalog-card, .project, .roi-band, .review-band, .about-block, .contact-block')
  .forEach((item, index) => {
    item.classList.add('reveal');
    item.style.transitionDelay = `${(index % 3) * 70}ms`;
    revealObserver.observe(item);
  });

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
  nav.classList.toggle('open', !isOpen);
});

nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Abrir menú');
}));

const heroCopy = document.querySelector('.hero-copy');
const heroCanvas = document.querySelector('.hero-canvas');
const topbar = document.querySelector('.topbar');
let scrollFrame = 0;
window.addEventListener('scroll', () => {
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    const progress = Math.min(window.scrollY / Math.max(heroCopy.offsetHeight * 0.7, 1), 1);
    heroCanvas.style.setProperty('--hero-blur', `${progress * 8}px`);
    heroCanvas.style.setProperty('--hero-opacity', String(1 - progress * 0.32));
    heroCanvas.style.setProperty('--hero-shift', `${progress * -10}px`);
    document.documentElement.style.setProperty('--page-wave-shift', `${Math.max(-120, window.scrollY * -0.06)}px`);
    document.documentElement.style.setProperty('--page-wave-shift-secondary', `${Math.max(-80, window.scrollY * -0.035)}px`);
    topbar.classList.toggle('scrolled', window.scrollY > 24);
    scrollFrame = 0;
  });
}, { passive: true });
