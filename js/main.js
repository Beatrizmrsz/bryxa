(() => {
  'use strict';

  /* ------------------------------------------------------------------ */
  /* Navbar: solid + blur on scroll                                     */
  /* ------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const onScrollNavbar = () => {
    navbar.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  onScrollNavbar();
  window.addEventListener('scroll', onScrollNavbar, { passive: true });

  /* ------------------------------------------------------------------ */
  /* Mobile menu toggle                                                  */
  /* ------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  const closeMenu = () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  const toggleMenu = () => {
    const isOpen = mobileMenu.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  menuToggle.addEventListener('click', toggleMenu);
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  /* ------------------------------------------------------------------ */
  /* Scroll reveal animations                                           */
  /* ------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------ */
  /* "Como funciona" connecting line animates once in view               */
  /* ------------------------------------------------------------------ */
  const steps = document.querySelector('.steps');
  if (steps && 'IntersectionObserver' in window) {
    const stepsObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    stepsObserver.observe(steps);
  } else if (steps) {
    steps.classList.add('in-view');
  }

  /* ------------------------------------------------------------------ */
  /* Contact form: lightweight client-side handling (no backend wired)  */
  /* ------------------------------------------------------------------ */
  const form = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      formSuccess.classList.add('is-visible');
      form.reset();
      formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Hero graphic: subtle parallax on mouse move (desktop only)         */
  /* ------------------------------------------------------------------ */
  const graphic = document.querySelector('.hero__graphic');
  const heroSection = document.querySelector('.hero');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (graphic && heroSection && window.matchMedia('(min-width: 901px)').matches && !prefersReducedMotion) {
    let ticking = false;
    let targetX = 0, targetY = 0, currentX = 0, currentY = 0;

    heroSection.addEventListener('mousemove', (e) => {
      const { innerWidth, innerHeight } = window;
      targetX = ((e.clientX / innerWidth) - 0.5) * 14;
      targetY = ((e.clientY / innerHeight) - 0.5) * 14;

      if (!ticking) {
        window.requestAnimationFrame(animateParallax);
        ticking = true;
      }
    });

    function animateParallax() {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      graphic.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;

      if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
        window.requestAnimationFrame(animateParallax);
      } else {
        ticking = false;
      }
    }
  }

  /* ------------------------------------------------------------------ */
  /* Footer year                                                         */
  /* ------------------------------------------------------------------ */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
