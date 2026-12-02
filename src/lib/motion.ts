export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Calls frame on every animation frame while root is on screen, with the time since the previous
 * frame.
 */
export function whileVisible(root: Element, frame: (now: number, elapsed: number) => void): void {
  let id = 0;
  let last = 0;
  const loop = (now: number) => {
    frame(now, Math.min(100, now - last));
    last = now;
    id = requestAnimationFrame(loop);
  };

  new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(id);
    if (entry.isIntersecting) {
      last = performance.now();
      id = requestAnimationFrame(loop);
    }
  }).observe(root);
}
