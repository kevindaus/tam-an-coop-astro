// Tiny scroll-snap carousel: prev/next, dots, optional autoplay (off under prefers-reduced-motion,
// paused on hover/focus, stopped after interaction). Replaces Elementor's Swiper (no dependency).
export function initCarousels() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((root) => {
    const track = root.querySelector<HTMLElement>('[data-track]');
    if (!track) return;
    const slides = Array.from(track.children) as HTMLElement[];
    const dots = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-dot]'));
    const step = () => slides[0]?.getBoundingClientRect().width ?? track.clientWidth;
    const index = () => Math.round(track.scrollLeft / step());
    const perView = () => Math.max(1, Math.round(track.clientWidth / step()));
    const maxIndex = () => Math.max(0, slides.length - perView());
    const go = (i: number) => {
      const n = i > maxIndex() ? 0 : i < 0 ? maxIndex() : i;
      track.scrollTo({ left: n * step(), behavior: reduce ? 'auto' : 'smooth' });
    };
    const sync = () => {
      const i = index();
      dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
    };
    root.querySelector('[data-prev]')?.addEventListener('click', () => { stop(); go(index() - 1); });
    root.querySelector('[data-next]')?.addEventListener('click', () => { stop(); go(index() + 1); });
    dots.forEach((d, k) => d.addEventListener('click', () => { stop(); go(k); }));
    track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
    sync();

    const ms = Number(root.dataset.autoplay || 0);
    let timer: number | undefined;
    let stopped = false;
    const start = () => { if (!ms || reduce || stopped) return; clearInterval(timer); timer = window.setInterval(() => go(index() + 1), ms); };
    const pause = () => clearInterval(timer);
    const stop = () => { stopped = true; pause(); };
    root.addEventListener('mouseenter', pause);
    root.addEventListener('mouseleave', start);
    root.addEventListener('focusin', pause);
    root.addEventListener('focusout', start);
    track.addEventListener('pointerdown', stop, { passive: true });
    start();
  });
}
