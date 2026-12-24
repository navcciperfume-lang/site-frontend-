import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { LogoSVG } from '../layout/Navbar';

const BRAND_VALUES = [
  { stat: '04', label: 'OLFACTORY\nFAMILIES', description: 'Woody, floral, fresh, and sweet — one for every mood' },
  { stat: '30%', label: 'EDP\nCONCENTRATION', description: '15–20% fragrance oil for 8–12 hour wear' },
  { stat: 'Small', label: 'BATCHES,\nBY DESIGN', description: 'Made in limited runs, never mass-produced' },
  { stat: 'Free', label: 'SAMPLE IN\nEVERY ORDER', description: 'Try before you commit — a 2ml sample included' },
];

const staggerChildren = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const columnReveal = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export function CinematicTransition() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const logoScale = useTransform(scrollYProgress, [0, 0.35], [0.9, 1.05]);
  const logoOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.15, 0.35, 0.35, 0.1]);

  return (
    <>
      {/* Cinematic logo transition */}
      <div
        ref={sectionRef}
        className="cinematic-logo-section"
        style={{
          height: '100vh',
          background: '#0d0d0d',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'sticky',
            top: 0,
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <motion.div
            className="cinematic-logo"
            style={{
              scale: prefersReducedMotion ? 1 : logoScale,
              opacity: prefersReducedMotion ? 0.25 : logoOpacity,
              width: 'clamp(240px, 32vw, 480px)',
              height: 'clamp(268px, 36vw, 540px)',
              filter: 'drop-shadow(0 1px 0 rgba(255,255,255,0.04)) drop-shadow(0 -1px 0 rgba(0,0,0,0.6))',
              position: 'relative',
            }}
          >
            <div style={{
              width: '100%',
              height: '100%',
              filter: 'grayscale(1) brightness(0.55)',
            }}>
              <LogoSVG />
            </div>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(165deg, rgba(255,255,255,0.03) 0%, transparent 40%, rgba(0,0,0,0.15) 100%)',
                pointerEvents: 'none',
              }}
            />
            <span className="cinematic-logo-wordmark">NAVCCI</span>
          </motion.div>
        </div>
      </div>

      {/* 4-column brand values — fills viewport */}
      <motion.section
        id="brand-values"
        initial={prefersReducedMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={prefersReducedMotion ? undefined : staggerChildren}
        style={{
          background: '#0d0d0d',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'stretch',
        }}
      >
        <div
          style={{
            width: '100%',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
          }}
          className="brand-values-grid"
        >
          {BRAND_VALUES.map((item, i) => (
            <motion.div
              key={item.label}
              variants={prefersReducedMotion ? undefined : columnReveal}
              className={`brand-value-cell${i === 0 || i === 2 ? ' brand-value-cell--left' : ''}`}
              style={{
                padding: 'clamp(40px, 5vw, 80px) clamp(20px, 2.5vw, 40px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: 'clamp(16px, 2vw, 28px)',
                borderRight: i < 3 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                position: 'relative',
              }}
            >
              <span
                style={{
                  fontFamily: '"Instrument Serif", serif',
                  fontSize: 'clamp(48px, 6vw, 88px)',
                  fontStyle: 'italic',
                  lineHeight: 0.9,
                  color: 'rgba(255,255,255,0.15)',
                }}
              >
                {item.stat}
              </span>
              <span
                style={{
                  fontFamily: '"Instrument Sans", sans-serif',
                  fontSize: 'clamp(12px, 1.1vw, 15px)',
                  fontWeight: 500,
                  letterSpacing: '0.14em',
                  lineHeight: 1.6,
                  color: 'rgba(255,255,255,0.55)',
                  textTransform: 'uppercase',
                  whiteSpace: 'pre-line',
                }}
              >
                {item.label}
              </span>
              <span
                style={{
                  fontFamily: '"Instrument Sans", sans-serif',
                  fontSize: 'clamp(11px, 0.85vw, 13px)',
                  fontWeight: 400,
                  lineHeight: 1.7,
                  color: 'rgba(255,255,255,0.25)',
                }}
              >
                {item.description}
              </span>
            </motion.div>
          ))}
        </div>

        <style>{`
          /* ---- MOBILE ONLY ---- */
          @media (max-width: 809px) {
            /* Compact logo transition */
            .cinematic-logo-section {
              height: 55vh !important;
            }
            .cinematic-logo-section .cinematic-logo {
              width: 280px !important;
              height: 314px !important;
            }
            .cinematic-logo-wordmark {
              bottom: -34px !important;
              font-size: 24px !important;
            }

            /* 2×2 grid with fading dividers */
            .brand-values-grid {
              grid-template-columns: repeat(2, 1fr) !important;
              min-height: auto !important;
              position: relative;
            }
            .brand-values-grid > div {
              border-right: none !important;
              border-bottom: none !important;
            }

            /* Right-align brand value cells */
            .brand-value-cell {
              align-items: flex-end !important;
              text-align: right !important;
              padding-left: 24px !important;
              padding-right: 24px !important;
            }
            /* Keep first and third cells left-aligned */
            .brand-value-cell--left {
              align-items: flex-start !important;
              text-align: left !important;
            }

            /* Vertical fading divider between the two columns */
            .brand-values-grid::before {
              content: '';
              position: absolute;
              top: 12%;
              bottom: 12%;
              left: 50%;
              width: 1px;
              background: linear-gradient(to bottom, transparent, rgba(255,255,255,0.08), transparent);
              transform: translateX(-50%);
              z-index: 1;
              pointer-events: none;
            }
            /* Horizontal fading divider between the two rows */
            .brand-values-grid::after {
              content: '';
              position: absolute;
              left: 12%;
              right: 12%;
              top: 50%;
              height: 1px;
              background: linear-gradient(to right, transparent, rgba(255,255,255,0.08), transparent);
              transform: translateY(-50%);
              z-index: 1;
              pointer-events: none;
            }
          }
          .cinematic-logo-wordmark {
            position: absolute;
            bottom: -42px;
            left: 50%;
            transform: translateX(-50%);
            color: rgba(255, 255, 255, 0.58);
            font-family: "Instrument Sans", sans-serif;
            font-size: 28px;
            font-weight: 500;
            letter-spacing: 0.28em;
            line-height: 1;
            white-space: nowrap;
          }
        `}</style>
      </motion.section>
    </>
  );
}
