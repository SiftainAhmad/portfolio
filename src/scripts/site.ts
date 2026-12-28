// Mobile menu
const burger = document.getElementById('burger')!;
const menu = document.getElementById('menu')!;
const setMenu = (open: boolean) => {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
};
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// Clean section addresses: on the home page, /background scrolls there instead of loading a page
const isHome = document.querySelector('.hero') !== null;
const sectionAt = (path: string) => (path === '/' ? document.body : document.getElementById(path.slice(1)));
if (isHome) {
  // Opened at a section, by its address or by an old link such as /#background
  const old = location.hash.slice(1);
  const start = document.body.dataset.open ?? (old && document.querySelector(`#menu a[href="/${CSS.escape(old)}"]`) ? old : '');
  if (start) {
    history.replaceState(null, '', `/${start}`);
    const open = () => document.getElementById(start)?.scrollIntoView({ behavior: 'instant' });
    open();
    // Text can move when the fonts arrive, so line up again, unless the visitor has started scrolling
    const stop = new AbortController();
    for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(type, () => stop.abort(), { signal: stop.signal, passive: true });
    Promise.all([document.fonts.ready, new Promise((done) => addEventListener('load', done, { once: true }))]).then(() => {
      if (!stop.signal.aborted) open();
      stop.abort();
    });
  }

  document.addEventListener('click', (e) => {
    const link = (e.target as HTMLElement).closest('a');
    if (!link || link.target || link.origin !== location.origin || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const target = sectionAt(link.pathname);
    if (!target) return;
    e.preventDefault();
    if (location.pathname !== link.pathname) history.pushState(null, '', link.pathname);
    target.scrollIntoView();
    if (target !== document.body) {
      target.tabIndex = -1; // keyboard focus follows the jump
      target.focus({ preventScroll: true });
    }
  });
}

// My local time, so a visitor knows whether I am awake
const clock = document.getElementById('clock');
if (clock) {
  const format = new Intl.DateTimeFormat('en-US', { timeZone: clock.dataset.zone, hour: 'numeric', minute: '2-digit' });
  const tick = () => { clock.textContent = `${format.format(new Date())} for me now`; };
  tick();
  setInterval(tick, 15_000);
}

// How far people read: one event per section, the first time it is on screen for a second
const waiting = new Map<Element, number>();
const seen = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    clearTimeout(waiting.get(target));
    if (!isIntersecting) continue;
    waiting.set(target, window.setTimeout(() => {
      window.umami?.track('section-read', { section: (target as HTMLElement).dataset.section! });
      seen.unobserve(target);
    }, 1000));
  }
}, { rootMargin: '-40% 0px -40% 0px' });
document.querySelectorAll('[data-section]').forEach((s) => seen.observe(s));

// Count the first play of the walkthrough video
document.querySelectorAll('video').forEach((v) => {
  v.addEventListener('play', () => window.umami?.track('auction-video-play', { from: v.dataset.from! }), { once: true });
});
