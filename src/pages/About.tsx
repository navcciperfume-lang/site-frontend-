import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Footer } from '../components/layout/Footer';
import { NewsletterAndInstagram } from '../components/sections/NewsletterAndInstagram';

const sectionAnim = {
  initial: { opacity: 0, y: 20 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true } as const,
  transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
};

export function About() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f4f1ea', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* Hero */}
      <motion.section
        {...sectionAnim}
        style={{ padding: '120px 24px 64px', width: '100%', maxWidth: 1280, textAlign: 'center' }}
      >
        <p style={{
          fontFamily: '"Instrument Sans", sans-serif', fontSize: 13, fontWeight: 500,
          letterSpacing: '0.12em', lineHeight: '1.2em', color: '#a1968a',
          textTransform: 'uppercase', margin: '0 0 16px',
        }}>
          A few words
        </p>
        <h1 style={{
          fontFamily: '"Instrument Serif", serif', fontSize: 48, fontWeight: 400,
          lineHeight: '1em', color: '#171713', margin: 0,
        }}>
          About us
        </h1>
      </motion.section>

      {/* Who We Are */}
      <motion.section
        {...sectionAnim}
        style={{ maxWidth: 800, width: '100%', padding: '0 24px 64px' }}
      >
        <p style={{
          fontFamily: '"Instrument Sans", sans-serif', fontSize: 13, fontWeight: 500,
          letterSpacing: '0.12em', textTransform: 'uppercase', color: '#a1968a',
          margin: '0 0 20px',
        }}>
          who we are
        </p>
        <p style={{
          fontFamily: '"Instrument Sans", sans-serif', fontSize: 15, color: '#655e53',
          lineHeight: 1.8, margin: 0,
        }}>
          Welcome to NAVCCI, where we believe that a fragrance is more than just a scent — it's a silent language, a memory in a bottle, and the final touch to your unique identity.
        </p>
        <p style={{
          fontFamily: '"Instrument Sans", sans-serif', fontSize: 15, color: '#655e53',
          lineHeight: 1.8, margin: '16px 0 0',
        }}>
          We are a team of scent enthusiasts, artisans, and dreamers based in <strong>Kamla Nagar, Agra</strong>. Driven by a passion for olfactory excellence, we curate and craft perfumes that bridge the gap between timeless elegance and modern audacity.
        </p>
        <p style={{
          fontFamily: '"Instrument Sans", sans-serif', fontSize: 15, color: '#655e53',
          lineHeight: 1.8, margin: '16px 0 0',
        }}>
          At NAVCCI, we don't just sell bottles; we provide the invisible accessory that defines your presence before you even speak.
        </p>
      </motion.section>

      {/* Our Journey — two-column with image */}
      <motion.section
        {...sectionAnim}
        style={{ width: '100%', padding: '0 24px 64px' }}
      >
        <div className="about-journey-grid" style={{
          maxWidth: 1280, width: '100%', display: 'flex', flexDirection: 'column', gap: 32,
        }}>
          {/* Image */}
          <div style={{
            width: '100%', height: 400, borderRadius: 12, overflow: 'hidden',
            backgroundColor: '#efe8de',
          }}>
            <img
              src="/images/hero-image.png"
              alt="Our journey"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
            />
          </div>
          {/* Text */}
          <div>
            <p style={{
              fontFamily: '"Instrument Sans", sans-serif', fontSize: 13, fontWeight: 500,
              letterSpacing: '0.12em', textTransform: 'uppercase', color: '#a1968a',
              margin: '0 0 12px',
            }}>
              Since 2022
            </p>
            <h2 style={{
              fontFamily: '"Instrument Serif", serif', fontSize: 36, fontWeight: 400,
              lineHeight: '1.1em', color: '#171713', margin: '0 0 20px',
            }}>
              Our Journey
            </h2>
            <p style={{
              fontFamily: '"Instrument Sans", sans-serif', fontSize: 15, color: '#655e53',
              lineHeight: 1.8, margin: 0,
            }}>
              What started in <strong>2022</strong> as a small passion project in a sun-drenched studio has grown into a destination for fragrance lovers worldwide. Our founder spent years traveling the globe — from the jasmine fields of Grasse to the spice markets of Marrakech — obsessed with the way a single note can transport a person across time and space.
            </p>
            <p style={{
              fontFamily: '"Instrument Sans", sans-serif', fontSize: 15, color: '#655e53',
              lineHeight: 1.8, margin: '16px 0 0',
            }}>
              That obsession became our foundation. We launched our first collection with just three scents, focusing on <strong>quality over quantity</strong>, and we've remained true to that 'slow-perfumery' ethos ever since.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Mission — two-column with image */}
      <motion.section
        {...sectionAnim}
        style={{ width: '100%', padding: '0 24px 96px' }}
      >
        <div className="about-mission-grid" style={{
          maxWidth: 1280, width: '100%', display: 'flex', flexDirection: 'column', gap: 32,
        }}>
          {/* Text */}
          <div>
            <p style={{
              fontFamily: '"Instrument Sans", sans-serif', fontSize: 13, fontWeight: 500,
              letterSpacing: '0.12em', textTransform: 'uppercase', color: '#a1968a',
              margin: '0 0 12px',
            }}>
              we are visionaries
            </p>
            <h2 style={{
              fontFamily: '"Instrument Serif", serif', fontSize: 36, fontWeight: 400,
              lineHeight: '1.1em', color: '#171713', margin: '0 0 20px',
            }}>
              Mission
            </h2>
            <p style={{
              fontFamily: '"Instrument Sans", sans-serif', fontSize: 15, color: '#655e53',
              lineHeight: 1.8, margin: 0,
            }}>
              <strong>Our mission is simple:</strong> To make luxury scent accessible without compromising on soul. We believe that high-end perfumery shouldn't be gated behind exorbitant price tags or intimidating boutiques.
            </p>
            <p style={{
              fontFamily: '"Instrument Sans", sans-serif', fontSize: 15, color: '#655e53',
              lineHeight: 1.8, margin: '16px 0 0',
            }}>
              By sourcing the finest raw ingredients and prioritizing sustainable practices, we aim to bring you <strong>evocative, long-lasting fragrances</strong> that feel like they were made just for you.
            </p>
          </div>
          {/* Image */}
          <div style={{
            width: '100%', height: 400, borderRadius: 12, overflow: 'hidden',
            backgroundColor: '#efe8de',
          }}>
            <img
              src="/images/cozy-fox-lifestyle.png"
              alt="Our mission"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
            />
          </div>
        </div>
      </motion.section>

      {/* CTA */}
      <motion.section
        {...sectionAnim}
        style={{ maxWidth: 800, width: '100%', padding: '0 24px 96px', textAlign: 'center' }}
      >
        <h2 style={{
          fontFamily: '"Instrument Serif", serif', fontSize: 36, fontWeight: 400,
          lineHeight: '1.1em', color: '#171713', margin: '0 0 24px',
        }}>
          Discover Your Signature
        </h2>
        <Link
          to="/shop"
          style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            backgroundColor: '#171713', color: '#f4f1ea',
            fontFamily: '"Instrument Sans", sans-serif', fontSize: 13, fontWeight: 500,
            letterSpacing: '0.03em', textTransform: 'uppercase', textDecoration: 'none',
            padding: '16px 32px', borderRadius: 4, transition: 'opacity 0.2s',
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.85'; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1'; }}
        >
          Explore the Collection
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="#f4f1ea" strokeWidth="2.5" strokeLinecap="butt" strokeLinejoin="miter" />
          </svg>
        </Link>
      </motion.section>

      <NewsletterAndInstagram />
      <Footer />

      <style>{`
        @media (min-width: 810px) {
          .about-journey-grid {
            flex-direction: row !important;
            align-items: center;
          }
          .about-journey-grid > div {
            flex: 1;
            min-width: 0;
          }
          .about-mission-grid {
            flex-direction: row !important;
            align-items: center;
          }
          .about-mission-grid > div {
            flex: 1;
            min-width: 0;
          }
        }
      `}</style>
    </div>
  );
}
