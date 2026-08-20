import { useRef } from 'react';
import { useInView, type Variant } from 'framer-motion';

const reducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Shared animation variants ── */

export const liftUp: Record<string, Variant> = {
  hidden: { opacity: 0.001, y: 24, filter: 'blur(4px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
};

export const liftUpSubtle: Record<string, Variant> = {
  hidden: { opacity: 0.001, y: 14 },
  visible: { opacity: 1, y: 0 },
};

export const fadeIn: Record<string, Variant> = {
  hidden: { opacity: 0.001 },
  visible: { opacity: 1 },
};

/* ── Transition presets ── */

export const T = {
  /** Standard lift — headings, large text */
  lift: { duration: 0.7, ease: [0.22, 0.61, 0.36, 1] as const },
  /** Gentle lift — subheadings, supporting text */
  gentle: { duration: 0.6, ease: [0.22, 0.61, 0.36, 1] as const },
  /** Quick lift — small labels, prices */
  quick: { duration: 0.5, ease: [0.22, 0.61, 0.36, 1] as const },
  /** Stagger delay calculator */
  stagger: (i: number, ms = 80) => ({ delay: i * ms / 1000 }),
} as const;

/* ── Reusable viewport config ── */

export const viewport = { once: true, margin: '-60px' } as const;

/* ── Hook: returns ref + inView boolean ── */

export function useReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: threshold });
  return { ref, inView };
}

/* ── Helper: get motion values respecting reduced motion ── */

export function motionValues(full: Record<string, Variant>, reduced: Record<string, Variant> = fadeIn) {
  return reducedMotion ? reduced : full;
}
