/* Shared header injector for marketing pages.
   Usage: <div id="header-mount" data-active="about"></div>
   Active values: services, work, process, about, insights, '' */
(function () {
  'use strict';
  const mount = document.getElementById('header-mount');
  if (!mount) return;
  const active = mount.dataset.active || '';
  /* Path prefixes — defaults work for pages/*.html. Deeper pages
     (e.g. pages/insights/<slug>.html) override via data-root / data-pages. */
  const ROOT = mount.dataset.root || '..';   // path to project root (where index.html lives)
  const PAGES = mount.dataset.pages || '.';  // path to pages/ folder
  const a = (key, label, href) => {
    const isActive = active === key;
    return `<a href="${href}" class="relative px-4 py-2 ${isActive ? 'text-ink' : 'text-ink/80'} hover:text-ink transition-colors group"><span>${label}</span><span class="nav-underline" ${isActive ? 'style="transform:scaleX(1)"' : ''}></span></a>`;
  };
  const html = `
  <header id="site-header" class="fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-6 bg-transparent">
    <div class="max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between gap-6">
      <a href="${ROOT}/index.html" class="inline-flex items-center gap-2 select-none" aria-label="Graffitecs home">
        <svg width="150" height="38" viewBox="0 0 180 46" aria-hidden="true">
          <path d="M6 34 C 40 26, 100 44, 172 28" stroke="#A8D94A" stroke-width="10" stroke-linecap="round" fill="none" opacity=".95"/>
          <text x="6" y="30" font-family="Caveat, cursive" font-weight="700" font-size="34" fill="#0E0E10" style="letter-spacing:-0.5px">Graffitecs</text>
        </svg>
      </a>
      <nav class="hidden lg:flex items-center gap-1 text-[13.5px] font-medium">
        ${a('services','Services',`${ROOT}/index.html#services`)}
        ${a('work','Work',`${ROOT}/index.html#work`)}
        ${a('process','Process',`${ROOT}/index.html#process`)}
        ${a('about','About',`${ROOT}/index.html#why`)}
        ${a('insights','Insights',`${PAGES}/insights.html`)}
      </nav>
      <div class="flex items-center gap-3">
        <span class="magnet" data-magnet>
          <a href="${ROOT}/index.html#start-project" class="hidden md:inline-flex group relative items-center gap-2 bg-ink text-paper rounded-full pl-5 pr-2 py-2 text-[13.5px] font-medium overflow-hidden whitespace-nowrap">
            <span class="relative z-10 transition-colors group-hover:text-ink whitespace-nowrap">Start a Project</span>
            <span class="relative z-10 w-7 h-7 rounded-full bg-lime text-ink flex items-center justify-center transition-transform group-hover:rotate-45">
              <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 10 L10 2 M10 2 H4 M10 2 V8" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>
            </span>
            <span class="absolute inset-0 bg-lime scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"></span>
          </a>
        </span>
      </div>
    </div>
  </header>`;
  mount.outerHTML = html;
})();
