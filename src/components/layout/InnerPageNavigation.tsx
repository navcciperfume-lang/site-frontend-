import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';

export type InnerPageNavVariant = 'catalog' | 'editorial' | 'compact';

interface InnerPageNavigationProps {
  title: string;
  backTo?: string;
  /** @deprecated All variants now use the shop-hero style */
  variant?: InnerPageNavVariant;
}

export function InnerPageNavigation({
  title,
  backTo = '/',
}: InnerPageNavigationProps) {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 810;

  const titleX = useTransform(scrollYProgress, [0, 0.6], [0, isMobile || prefersReducedMotion ? 0 : -1500]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.4], [1, isMobile || prefersReducedMotion ? 1 : 0]);

  return (
    <header className="shop-hero" ref={heroRef}>
      <motion.div
        className="shop-hero-left"
        style={{ x: titleX, opacity: titleOpacity }}
      >
        <button type="button" className="shop-back-btn" onClick={() => navigate(backTo)} aria-label="Go back">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="butt" strokeLinejoin="miter">
            <path d="M19 12H5M12 19L5 12L12 5" />
          </svg>
        </button>
        <h1 className="shop-hero-title">{title}</h1>
      </motion.div>
      <div className="shop-hero-divider" />
    </header>
  );
}
