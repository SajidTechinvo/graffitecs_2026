/* Shared boot for marketing pages */
(function () {
  'use strict';
  // Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Sticky header bg
  const header = document.getElementById('site-header');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 30) {
        header.classList.add('py-3','backdrop-blur-md','bg-paper/75','border-b','border-ink/5');
        header.classList.remove('py-6','bg-transparent');
      } else {
        header.classList.remove('py-3','backdrop-blur-md','bg-paper/75','border-b','border-ink/5');
        header.classList.add('py-6','bg-transparent');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Magnet effect
  document.querySelectorAll('[data-magnet]').forEach(el => {
    const strength = +(el.dataset.strength || 16);
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width/2;
      const y = e.clientY - r.top - r.height/2;
      el.style.transform = `translate(${x/strength}px, ${y/strength}px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });

  // Counters
  const cio = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target; const to = +el.dataset.counter; const suf = el.dataset.suffix || '';
      const dur = 1400; const start = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t-start)/dur);
        const eased = 1 - Math.pow(1-p, 3);
        el.textContent = Math.round(to * eased) + suf;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick); cio.unobserve(el);
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('[data-counter]').forEach(el => cio.observe(el));

  // Year
  const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();

  // Cursor dot
  const dot = document.getElementById('cursor');
  if (dot && matchMedia('(hover: hover)').matches) {
    let tx=0,ty=0,cx=0,cy=0;
    window.addEventListener('mousemove', (e) => { tx = e.clientX; ty = e.clientY; });
    const tick = () => { cx += (tx-cx)*0.18; cy += (ty-cy)*0.18; dot.style.transform = `translate(${cx}px, ${cy}px) translate(-50%,-50%)`; requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
    document.querySelectorAll('a, button, [data-magnet]').forEach(el => {
      el.addEventListener('mouseenter', () => dot.classList.add('hover'));
      el.addEventListener('mouseleave', () => dot.classList.remove('hover'));
    });
  }

  // Chip toggles (used on Contact)
  document.querySelectorAll('[data-chip-group]').forEach(group => {
    const multi = group.dataset.multi === 'true';
    group.querySelectorAll('.chip-toggle').forEach(chip => {
      chip.addEventListener('click', () => {
        if (!multi) group.querySelectorAll('.chip-toggle').forEach(c => c.classList.remove('is-on'));
        chip.classList.toggle('is-on');
      });
    });
  });
})();
