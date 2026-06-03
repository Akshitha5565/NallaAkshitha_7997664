/**
 * script.js – Custom JavaScript for Bootstrap 5 Exercise Project
 * ----------------------------------------------------------------
 * Bootstrap's core JS plugins (modal, accordion, tabs, etc.)
 * are already handled by bootstrap.bundle.min.js loaded in index.html.
 *
 * This file adds small UI enhancements that go beyond Bootstrap.
 */

'use strict';

/* ── 1. Navbar: highlight active section on scroll ───────── */
(function () {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('#mainNav .nav-link[href^="#"]');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + entry.target.id) {
              link.classList.add('active');
            }
          });
        }
      });
    },
    { rootMargin: '-50% 0px -45% 0px' }
  );

  sections.forEach((s) => observer.observe(s));
})();


/* ── 2. Smooth scroll for all in-page anchor links ────────── */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});


/* ── 3. Initialise Bootstrap tooltips (if any [data-bs-toggle="tooltip"]) */
(function () {
  const tooltipEls = [].slice.call(
    document.querySelectorAll('[data-bs-toggle="tooltip"]')
  );
  tooltipEls.forEach((el) => new bootstrap.Tooltip(el));
})();


/* ── 4. Console greeting ─────────────────────────────────── */
console.log(
  '%c Bootstrap 5 Exercise Project ',
  'background:#0d6efd;color:#fff;font-size:14px;padding:4px 8px;border-radius:4px;',
  '\nAll 19 exercise sets loaded. Happy learning!'
);
