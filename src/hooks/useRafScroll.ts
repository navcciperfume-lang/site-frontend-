import { useEffect, useRef, type DependencyList } from 'react';

/**
 * Runs `effect` immediately and then at most once per animation frame while
 * the user scrolls or resizes. Keeps scroll-linked layout reads and React
 * state updates off the raw scroll event path (no layout thrash / jank).
 */
export function useRafScroll(effect: () => void, deps: DependencyList = []) {
  const callback = useRef(effect);
  callback.current = effect;

  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      callback.current();
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };

    run();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
