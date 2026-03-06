// ========================================
// Utility: safe query helpers
// ========================================
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

// ========================================
// Mobile menu toggle
// ========================================
const menuToggle = $('#menu-toggle');
const globalNav = $('#global-nav');

if (menuToggle && globalNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = globalNav.classList.toggle('is-open');
    menuToggle.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // メニュー内リンクを押したらモバイルメニューを閉じる
  $$('a[href^="#"]', globalNav).forEach((link) => {
    link.addEventListener('click', () => {
      globalNav.classList.remove('is-open');
      menuToggle.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ========================================
// Sticky header state on scroll
// ========================================
const siteHeader = $('#site-header');
const handleHeaderScroll = () => {
  if (!siteHeader) return;
  siteHeader.classList.toggle('scrolled', window.scrollY > 12);
};

window.addEventListener('scroll', handleHeaderScroll, { passive: true });
handleHeaderScroll();

// ========================================
// Fade-up animation by IntersectionObserver
// ========================================
const fadeElements = $$('.fade-up');

if ('IntersectionObserver' in window && fadeElements.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  fadeElements.forEach((element) => observer.observe(element));
} else {
  fadeElements.forEach((element) => element.classList.add('is-visible'));
}

// ========================================
// Smooth scroll for in-page anchors
// ========================================
$$('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (event) => {
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;

    const target = $(href);
    if (!target) return;

    event.preventDefault();
    const headerOffset = siteHeader ? siteHeader.offsetHeight : 0;
    const targetY = target.getBoundingClientRect().top + window.scrollY - headerOffset;

    window.scrollTo({
      top: targetY,
      behavior: 'smooth',
    });
  });
});
