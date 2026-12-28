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
