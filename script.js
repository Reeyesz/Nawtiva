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
  window.setTimeout(() => loader.remove(), 380);
};
document.body.classList.add('is-loading');
const dismissAfterDomReady = () => window.setTimeout(dismissLoader, 80);
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', dismissAfterDomReady, { once: true });
} else {
  dismissAfterDomReady();
}
window.setTimeout(dismissLoader, 180);

document.querySelectorAll('.catalog-card, .project, .roi-band, .review-band, .about-block, .contact-block, .plan-card, .bundle-card, .guarantee-points article, .faq-list details')
  .forEach((item, index) => {
    item.classList.add('reveal');
    item.style.transitionDelay = `${(index % 3) * 70}ms`;
    revealObserver.observe(item);
  });

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
  nav.classList.toggle('open', !isOpen);
});

nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Abrir menú');
}));

const topbar = document.querySelector('.topbar');
const scrollSections = [...document.querySelectorAll('.hero, .solutions, .projects, .closing, .pricing-hero, .price-service, .bundles, .guarantee, .faq, .pricing-last')];
scrollSections.forEach((section) => section.classList.add('scroll-focus-section'));
let scrollFrame = 0;
const updateScrollFocus = () => {
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    const viewportCenter = window.innerHeight * 0.52;
    const blurRange = Math.max(window.innerHeight * 0.9, 1);
    scrollSections.forEach((section) => {
      const bounds = section.getBoundingClientRect();
      const distance = viewportCenter < bounds.top
        ? bounds.top - viewportCenter
        : viewportCenter > bounds.bottom
          ? viewportCenter - bounds.bottom
          : 0;
      const depth = Math.min(distance / blurRange, 1);
      section.style.setProperty('--section-blur', `${depth * 5}px`);
      section.style.setProperty('--section-opacity', String(1 - depth * 0.14));
    });
    topbar.classList.toggle('scrolled', window.scrollY > 24);
    scrollFrame = 0;
  });
};
window.addEventListener('scroll', updateScrollFocus, { passive: true });
window.addEventListener('resize', updateScrollFocus, { passive: true });
window.addEventListener('load', updateScrollFocus, { once: true });
updateScrollFocus();
