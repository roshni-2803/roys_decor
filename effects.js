// Frosted header at 40px scroll
const siteHeader = document.querySelector('header');
if (siteHeader) {
  siteHeader.id = 'site-header';
  window.addEventListener('scroll', () => {
    siteHeader.classList.toggle('header-scrolled', window.scrollY > 40);
  }, { passive: true });
}

// Staggered IntersectionObserver reveals
function initScrollReveals() {
  const targets = document.querySelectorAll('section article, section .grid > div');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = `${(i % 4) * 70}ms`;
        entry.target.classList.add('reveal-item', 'is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach((el) => {
    el.classList.add('reveal-item');
    observer.observe(el);
  });
}

// Run after initial render and whenever switchPage() updates #main-content
window.addEventListener('DOMContentLoaded', () => setTimeout(initScrollReveals, 100));
