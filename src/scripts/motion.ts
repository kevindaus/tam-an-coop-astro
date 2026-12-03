// Site-wide motion, progressive enhancement only: every element is fully visible and correct without this script.
// - Sticky header: [data-header] gets data-scrolled once the page scrolls (background/shadow transition in CSS).
// - Reveals: [data-reveal] fades up once when it enters the viewport (IntersectionObserver, never re-triggers).
// - Count-up: [data-count] (verified figures only) animates from 0 to its own text; the final value is in the HTML,
//   and screen readers get it via aria-label. Skipped entirely under prefers-reduced-motion.

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function header() {
  const el = document.querySelector<HTMLElement>('[data-header]');
  if (!el) return;
  let ticking = false;
  const update = () => { el.toggleAttribute('data-scrolled', window.scrollY > 8); ticking = false; };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

function countUp(el: HTMLElement) {
  const target = el.textContent ?? '';
  const match = target.match(/[\d,.]+/);
  if (!match) return;
  const raw = match[0];
  const decimals = raw.includes('.') ? raw.split('.')[1].length : 0;
  const end = parseFloat(raw.replace(/,/g, ''));
  if (!Number.isFinite(end)) return;
  el.setAttribute('aria-label', target.trim());
  const fmt = new Intl.NumberFormat('en-PH', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  const duration = 1400;
  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = target.replace(raw, fmt.format(end * eased));
    if (t < 1) requestAnimationFrame(step); else el.textContent = target;
  };
  requestAnimationFrame(step);
}

function reveals() {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal], [data-count]');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target as HTMLElement;
      el.classList.add('is-in');
      if (el.hasAttribute('data-count')) countUp(el);
      io.unobserve(el);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  items.forEach((el) => io.observe(el));
}

header();
reveals();
