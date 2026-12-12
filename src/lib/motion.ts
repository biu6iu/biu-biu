export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Calls frame on every animation frame while root is on screen */
export function whileVisible(root: Element, frame: (now: number) => void): void {
  let id = 0;
  const loop = (now: number) => {
    frame(now);
    id = requestAnimationFrame(loop);
  };

  new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(id);
    if (entry.isIntersecting) {
      id = requestAnimationFrame(loop);
    }
  }).observe(root);
}
