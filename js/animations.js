// Portfolio animations: scroll reveal, count-up stats, rotating role,
// scroll progress bar, active nav link and back-to-top button.
(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  /* ---------- Scroll reveal ---------- */
  const revealTargets = document.querySelectorAll(
    '.section h2, .section-kicker, .about-text p, .project, .timeline-item, .skill-card, .edu-card, .contact-inner > *, .stat'
  );
  revealTargets.forEach((el) => el.classList.add('reveal'));

  // Stagger items that sit side by side in a grid
  document.querySelectorAll('.project-grid, .skills-grid, .edu-grid, .stats-grid').forEach((grid) => {
    [...grid.children].forEach((child, i) => {
      child.style.transitionDelay = `${i * 0.12}s`;
    });
  });

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealTargets.forEach((el) => el.classList.add('visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Count-up stats ---------- */
  const counters = document.querySelectorAll('[data-count]');
  const runCounter = (el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    if (reduceMotion) { el.textContent = target + suffix; return; }
    const duration = 1200;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window) {
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          runCounter(entry.target);
          countObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => { el.textContent = '0' + (el.dataset.suffix || ''); countObserver.observe(el); });
  }

  /* ---------- Rotating, typed role ---------- */
  const typed = document.querySelector('.typed');
  if (typed && !reduceMotion) {
    const roles = typed.dataset.roles.split('|');
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let deleting = true;
    typed.textContent = roles[0];

    const step = () => {
      const word = roles[roleIndex];
      if (deleting) {
        charIndex--;
        typed.textContent = word.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          return setTimeout(step, 300);
        }
        return setTimeout(step, 40);
      }
      const next = roles[roleIndex];
      charIndex++;
      typed.textContent = next.slice(0, charIndex);
      if (charIndex === next.length) {
        deleting = true;
        return setTimeout(step, 1800);
      }
      setTimeout(step, 80);
    };
    setTimeout(step, 2500);
  }

  /* ---------- Scroll progress, back-to-top, active nav link ---------- */
  const progressBar = document.querySelector('.progress');
  const toTop = document.querySelector('.to-top');
  const navLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  const onScroll = () => {
    const scrolled = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) progressBar.style.transform = `scaleX(${max > 0 ? scrolled / max : 0})`;
    if (toTop) toTop.classList.toggle('show', scrolled > 600);

    let current = null;
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= 120) current = section.id;
    });
    navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
