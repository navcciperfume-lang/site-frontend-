import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Footer } from '../components/layout/Footer';
import { NewsletterAndInstagram } from '../components/sections/NewsletterAndInstagram';

const sectionAnim = {
  initial: { opacity: 0, y: 20 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true } as const,
  transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as const },
};

const stats = [
  { stat: '04', label: 'Olfactory Families' },
  { stat: '30%', label: 'EDP Concentration' },
  { stat: 'Rare', label: 'Batches' },
  { stat: 'Gift', label: 'Sample in Every Order' },
];

export function About() {
  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#fafafa',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Hero */}
      <motion.section
        {...sectionAnim}
        style={{
          paddingTop: 120,
          paddingBottom: 64,
          width: '100%',
          maxWidth: 800,
          padding: '120px 24px 64px',
          textAlign: 'center',
        }}
      >
        <h1
          style={{
            fontFamily: '"Instrument Serif", serif',
            fontSize: 48,
            fontWeight: 400,
            lineHeight: '1em',
            color: '#171713',
            margin: '0 0 20px',
          }}
        >
          The Art of Private Luxury
        </h1>
        <p
          style={{
            fontFamily: '"Instrument Sans", sans-serif',
            fontSize: 13,
            fontWeight: 500,
            letterSpacing: '0.12em',
            lineHeight: '1.2em',
            color: '#a1968a',
            textTransform: 'uppercase',
            margin: 0,
          }}
        >
          Crafted for those who seek the extraordinary
        </p>
      </motion.section>

      {/* Story Section 1 */}
      <motion.section
        {...sectionAnim}
        style={{
          maxWidth: 800,
          width: '100%',
          padding: '0 24px 64px',
        }}
      >
        <p
          style={{
            fontFamily: '"Instrument Sans", sans-serif',
            fontSize: 14,
            color: '#655e53',
            lineHeight: 1.7,
            margin: 0,
          }}
        >
          NAVCCI was born from a simple belief: fragrance is the most intimate form of self-expression. Every scent tells a story, and every bottle holds a world waiting to be discovered. We set out to create fragrances that transcend the ordinary, blends that speak to the refined sensibilities of those who refuse to settle for anything less than extraordinary.
        </p>
      </motion.section>

      {/* Image Banner */}
      <motion.section
        {...sectionAnim}
        style={{
          width: '100%',
          padding: '0 24px',
          marginBottom: 64,
        }}
      >
        <div
          style={{
            maxWidth: 800,
            width: '100%',
            height: 400,
            borderRadius: 16,
            overflow: 'hidden',
            backgroundColor: '#efe8de',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <img
            src="/images/hero-image.png"
            alt="NAVCCI luxury fragrances"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>
      </motion.section>

      {/* Story Section 2 — Philosophy */}
      <motion.section
        {...sectionAnim}
        style={{
          maxWidth: 800,
          width: '100%',
          padding: '0 24px 64px',
        }}
      >
        <p
          style={{
            fontFamily: '"Instrument Sans", sans-serif',
            fontSize: 14,
            color: '#655e53',
            lineHeight: 1.7,
            margin: 0,
          }}
        >
          Our philosophy is rooted in the pursuit of rarity. Each fragrance in the NAVCCI collection is built around a distinct olfactory family, carefully composed using the finest ingredients sourced from around the world. We believe in the power of scent to evoke memory, stir emotion, and define presence. Our perfumers work with rare botanicals and accords that cannot be found in mass-market fragrances, creating compositions that are as unique as the individuals who wear them.
        </p>
      </motion.section>

      {/* Stats Row */}
      <motion.section
        {...sectionAnim}
        style={{
          width: '100%',
          padding: '0 24px',
          marginBottom: 64,
        }}
      >
        <div
          style={{
            maxWidth: 800,
            width: '100%',
            display: 'flex',
            gap: 16,
          }}
        >
          {stats.map((item) => (
            <div
              key={item.label}
              style={{
                flex: 1,
                backgroundColor: '#171713',
                borderRadius: 12,
                padding: '28px 16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
                textAlign: 'center',
              }}
            >
              <span
                style={{
                  fontFamily: '"Instrument Serif", serif',
                  fontSize: 36,
                  fontStyle: 'italic',
                  lineHeight: 1,
                  color: '#efe8de',
                }}
              >
                {item.stat}
              </span>
              <span
                style={{
                  fontFamily: '"Instrument Sans", sans-serif',
                  fontSize: 11,
                  letterSpacing: '0.07em',
                  lineHeight: '1.2em',
                  color: '#efe8de',
                  textTransform: 'uppercase',
                }}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Story Section 3 — Quality */}
      <motion.section
        {...sectionAnim}
        style={{
          maxWidth: 800,
          width: '100%',
          padding: '0 24px 64px',
        }}
      >
        <p
          style={{
            fontFamily: '"Instrument Sans", sans-serif',
            fontSize: 14,
            color: '#655e53',
            lineHeight: 1.7,
            margin: 0,
          }}
        >
          Every NAVCCI fragrance is formulated at 30% Eau de Parfum concentration, ensuring exceptional longevity and sillage that lasts from morning to night. We produce in deliberately limited batches, maintaining uncompromising quality at every stage. This is not mass-market fragrance. This is artistry made tangible, luxury distilled into a single drop.
        </p>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        {...sectionAnim}
        style={{
          maxWidth: 800,
          width: '100%',
          padding: '0 24px 96px',
          textAlign: 'center',
        }}
      >
        <h2
          style={{
            fontFamily: '"Instrument Serif", serif',
            fontSize: 36,
            fontWeight: 400,
            lineHeight: '1.1em',
            color: '#171713',
            margin: '0 0 24px',
          }}
        >
          Discover Your Signature
        </h2>
        <Link
          to="/shop"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            backgroundColor: '#171713',
            color: '#f4f1ea',
            fontFamily: '"Instrument Sans", sans-serif',
            fontSize: 13,
            fontWeight: 500,
            letterSpacing: '0.03em',
            textTransform: 'uppercase',
            textDecoration: 'none',
            padding: '16px 32px',
            borderRadius: 4,
            transition: 'opacity 0.2s',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.opacity = '0.85';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.opacity = '1';
          }}
        >
          Explore the Collection
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="#f4f1ea" strokeWidth="2.5" strokeLinecap="butt" strokeLinejoin="miter" />
          </svg>
        </Link>
      </motion.section>

      <NewsletterAndInstagram />
      <Footer />
    </div>
  );
}
