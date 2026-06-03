/* Shared footer for marketing pages */
(function () {
  'use strict';
  const mount = document.getElementById('footer-mount');
  if (!mount) return;
  const ROOT = mount.dataset.root || '..';   // path to project root
  const PAGES = mount.dataset.pages || '.';  // path to pages/ folder
  const DISC = mount.dataset.disc || '../disciplines';  // path to disciplines/
  const html = `
  <footer class="relative bg-paper border-t border-ink/10 pt-20 pb-8 mt-10">
    <div class="max-w-[1400px] mx-auto px-6 md:px-10">
      <div class="grid lg:grid-cols-12 gap-10">
        <div class="lg:col-span-5">
          <a href="${ROOT}/index.html" class="inline-flex items-center gap-2 select-none" aria-label="Graffitecs home">
            <svg width="150" height="38" viewBox="0 0 180 46" aria-hidden="true">
              <path d="M6 34 C 40 26, 100 44, 172 28" stroke="#A8D94A" stroke-width="10" stroke-linecap="round" fill="none" opacity=".95"/>
              <text x="6" y="30" font-family="Caveat, cursive" font-weight="700" font-size="34" fill="#0E0E10" style="letter-spacing:-0.5px">Graffitecs</text>
            </svg>
          </a>
          <p class="mt-6 max-w-sm text-ink/70 leading-relaxed">A small, loud studio building software that punches above its weight. Est. 2017, Dubai &amp; four timezones.</p>
          <form id="footer-newsletter" class="mt-8 max-w-md" novalidate>
            <label class="text-xs tracking-[0.22em] uppercase text-mute">Field notes — monthly, no fluff</label>
            <div class="mt-3 flex items-center gap-2 border-b-2 border-ink pb-2">
              <input required name="email" type="email" placeholder="you@company.com" class="flex-1 bg-transparent outline-none placeholder:text-ink/30 text-[15px] py-1"/>
              <button type="submit" class="inline-flex items-center gap-2 text-sm font-semibold">Subscribe
                <span class="inline-block w-8 h-8 rounded-full bg-lime text-ink flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 6 H10 M6 2 L10 6 L6 10" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </span>
              </button>
            </div>
            <div id="footer-newsletter-status" class="mt-2 text-xs text-mute">Unsub in one click. Never a sales email.</div>
          </form>
        </div>
        <div class="lg:col-span-7 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div class="text-xs tracking-[0.22em] uppercase text-mute font-medium">Company</div>
            <ul class="mt-4 space-y-2.5">
              <li><a href="${PAGES}/about.html" class="ftl">About</a></li>
              <li><a href="${PAGES}/careers.html" class="ftl">Careers</a></li>
              <li><a href="${PAGES}/press.html" class="ftl">Press kit</a></li>
              <li><a href="${PAGES}/contact.html" class="ftl">Contact</a></li>
            </ul>
          </div>
          <div>
            <div class="text-xs tracking-[0.22em] uppercase text-mute font-medium">Services</div>
            <ul class="mt-4 space-y-2.5">
              <li><a href="${DISC}/custom-web-apps.html" class="ftl">Web apps</a></li>
              <li><a href="${DISC}/mobile-development.html" class="ftl">Mobile</a></li>
              <li><a href="${DISC}/ai-and-automation.html" class="ftl">AI &amp; automation</a></li>
              <li><a href="${DISC}/cloud-and-devops.html" class="ftl">Cloud &amp; DevOps</a></li>
              <li><a href="${DISC}/ui-ux-design.html" class="ftl">Design</a></li>
              <li><a href="${DISC}/product-strategy.html" class="ftl">Strategy</a></li>
            </ul>
          </div>
          <div>
            <div class="text-xs tracking-[0.22em] uppercase text-mute font-medium">Resources</div>
            <ul class="mt-4 space-y-2.5">
              <li><a href="${PAGES}/insights.html" class="ftl">Insights</a></li>
              <li><a href="${PAGES}/field-notes.html" class="ftl">Field notes</a></li>
              <li><a href="${PAGES}/case-studies.html" class="ftl">Case studies</a></li>
              <li><a href="${PAGES}/open-source.html" class="ftl">Open source</a></li>
            </ul>
          </div>
          <div>
            <div class="text-xs tracking-[0.22em] uppercase text-mute font-medium">Contact</div>
            <ul class="mt-4 space-y-2.5">
              <li><a href="mailto:hassan@graffitecs.com" class="ftl">hassan@graffitecs.com</a></li>
              <li><a href="tel:+923204345450" class="ftl">+92 320 4345450</a></li>
              <li><a href="${PAGES}/contact.html#offices" class="ftl">Lahore, Pakistan</a></li>
              <li class="pt-1"><a href="tel:+61745170005" class="ftl">(07) 4517 0005</a></li>
              <li><a href="${PAGES}/contact.html#offices" class="ftl">7 Destination Point, Point Cook VIC 3030, Australia</a></li>
              <li><a href="${PAGES}/careers.html" class="ftl">Remote-first</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div aria-hidden="true" class="mt-20 select-none overflow-hidden">
        <div class="font-display font-bold leading-none tracking-tighter text-ink" style="font-size:clamp(64px, 17vw, 260px)">
          <span class="relative">Graffitecs<span class="font-script text-lime">.</span></span>
        </div>
      </div>

      <div class="mt-10 flex flex-col md:flex-row gap-4 md:items-center md:justify-between text-sm text-mute border-t border-ink/10 pt-8">
        <div>© <span id="year"></span> Graffitecs Studio FZ-LLC. All rights reserved.</div>
        <div class="flex items-center gap-6">
          <a href="https://x.com" target="_blank" rel="noopener" class="hover:text-ink transition-colors">Twitter/X</a>
          <a href="https://linkedin.com" target="_blank" rel="noopener" class="hover:text-ink transition-colors">LinkedIn</a>
          <a href="https://dribbble.com" target="_blank" rel="noopener" class="hover:text-ink transition-colors">Dribbble</a>
          <a href="https://github.com" target="_blank" rel="noopener" class="hover:text-ink transition-colors">GitHub</a>
          <a href="https://instagram.com" target="_blank" rel="noopener" class="hover:text-ink transition-colors">Instagram</a>
        </div>
        <div class="flex items-center gap-4">
          <a href="${PAGES}/privacy.html" class="hover:text-ink">Privacy</a>
          <a href="${PAGES}/terms.html" class="hover:text-ink">Terms</a>
        </div>
      </div>
    </div>
  </footer>
  <style>
    .ftl { font-size: 14.5px; color: rgba(14,14,16,.8); transition: color .25s; }
    .ftl:hover { color: #0E0E10; text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 2px; text-decoration-color: #A8D94A; }
  </style>
  `;
  mount.outerHTML = html;
  const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();

  /* ---------- footer newsletter → FormSubmit ---------- */
  const f = document.getElementById('footer-newsletter');
  const status = document.getElementById('footer-newsletter-status');
  if (!f || !status) return;
  const defaultText = 'Unsub in one click. Never a sales email.';
  const defaultClass = 'mt-2 text-xs text-mute';

  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = f.elements.email.value.trim();
    if (!email) return;
    const btn = f.querySelector('button[type="submit"]');
    status.textContent = 'Subscribing…';
    status.className = defaultClass;
    btn.disabled = true;
    try {
      const fd = new FormData();
      fd.append('email', email);
      fd.append('_subject', 'New Field Notes subscriber');
      fd.append('_template', 'table');
      fd.append('_captcha', 'false');
      fd.append('_source', 'Newsletter footer — ' + (location.pathname || ''));
      await fetch('https://formsubmit.co/ajax/hassan@graffitecs.com', {
        method: 'POST', mode: 'no-cors', body: fd
      });
      f.reset();
      status.textContent = 'Thanks — you’re on the list.';
      status.className = 'mt-2 text-xs font-medium text-ink';
      setTimeout(() => { status.textContent = defaultText; status.className = defaultClass; }, 6000);
    } catch (err) {
      console.error('Newsletter submit failed:', err);
      status.textContent = 'Couldn’t subscribe — try again or email hassan@graffitecs.com.';
      status.className = 'mt-2 text-xs text-red-600';
    } finally {
      btn.disabled = false;
    }
  });
})();
