import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Footer } from '../components/layout/Footer';
import { NewsletterAndInstagram } from '../components/sections/NewsletterAndInstagram';

const faqItems = [
  {
    title: 'What makes NAVCCI fragrances different?',
    content: 'NAVCCI fragrances are crafted by master perfumers using the finest natural and synthetic ingredients sourced from around the world. Each scent is designed to evoke emotion and leave a lasting impression, blending artistry with meticulous formulation.',
  },
  {
    title: 'How long do NAVCCI fragrances last?',
    content: 'Our Eau de Parfum concentrations typically last 8–12 hours on skin, with noticeable projection for the first 4–6 hours. Longevity varies based on skin type, weather, and application. For best results, apply to pulse points.',
  },
  {
    title: 'Are NAVCCI fragrances unisex?',
    content: 'Yes — all NAVCCI fragrances are designed to be gender-inclusive. Our compositions are balanced to complement any wearer, regardless of gender.',
  },
  {
    title: 'What does EDP (Eau de Parfum) concentration mean?',
    content: 'Eau de Parfum contains a higher concentration of fragrance oils — typically 15–20% — compared to Eau de Toilette (5–15%). This means richer scent, stronger projection, and longer-lasting wear throughout the day.',
  },
  {
    title: 'Do you offer samples or discovery sets?',
    content: 'Yes. We offer a Discovery Set featuring 2ml samples of our full collection, so you can experience each fragrance before committing to a full bottle. Samples ship free within the US.',
  },
  {
    title: 'What are your shipping options and delivery times?',
    content: 'Standard shipping (3–5 business days) is free on US orders over $100. Express shipping (1–2 business days) is available for a flat fee. International shipping is available to select countries and typically takes 7–14 business days.',
  },
  {
    title: 'What is your return and exchange policy?',
    content: 'We accept returns within 30 days of purchase for unopened, unused products in original packaging. Opened fragrances can be exchanged for store credit. Contact our support team to initiate a return.',
  },
  {
    title: 'How should I store my fragrances?',
    content: 'Store your fragrances in a cool, dry place away from direct sunlight and heat sources. The bathroom counter is not ideal — temperature fluctuations can degrade the scent over time. A bedroom drawer or closet is perfect.',
  },
  {
    title: 'Are your fragrances cruelty-free?',
    content: 'Absolutely. NAVCCI is committed to ethical practices. We never test on animals, and all our ingredients are sourced from suppliers who share our commitment to cruelty-free standards.',
  },
  {
    title: 'Can I find NAVCCI fragrances in physical stores?',
    content: 'Currently, NAVCCI is available exclusively through our online store and select authorized retail partners. We are expanding our retail presence — sign up for our newsletter to be the first to know when we launch in a store near you.',
  },
];

const ChevronIcon = ({ isOpen }: { isOpen: boolean }) => (
  <motion.svg
    width="25"
    height="25"
    viewBox="0 0 25 25"
    fill="none"
    initial={false}
    animate={{ rotate: isOpen ? 180 : 0 }}
    transition={{ duration: 0.2 }}
    style={{ aspectRatio: 1, cursor: 'pointer', flexShrink: 0 }}
  >
    <path
      d="M6.5 9.5L12.5 15.5L18.5 9.5"
      stroke="#171713"
      strokeWidth="2.5"
      strokeLinecap="butt"
      strokeLinejoin="miter"
    />
  </motion.svg>
);

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        minHeight: '100vh',
        width: '100%',
        backgroundColor: '#fafafa',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Page Content */}
      <div
        style={{
          width: '100%',
          maxWidth: 1280,
          padding: '120px 32px 0',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Heading Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            textAlign: 'center',
            marginBottom: 64,
            maxWidth: 640,
          }}
        >
          <h1
            style={{
              fontFamily: '"Instrument Serif", serif',
              fontSize: 48,
              fontWeight: 400,
              lineHeight: '1.1em',
              color: '#171713',
              margin: '0 0 20px',
            }}
          >
            Frequently Asked Questions
          </h1>
          <p
            style={{
              fontFamily: '"Instrument Sans", sans-serif',
              fontSize: 13,
              letterSpacing: '0.07em',
              lineHeight: '1.6em',
              color: '#655e53',
              margin: 0,
            }}
          >
            Everything you need to know about our fragrances, orders, and policies.
          </p>
        </motion.section>

        {/* Accordion */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{
            width: '100%',
            maxWidth: 720,
            marginBottom: 96,
          }}
        >
          <div
            style={{
              borderTop: '1px solid #655e53',
              borderBottom: '1px solid #655e53',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {faqItems.map((item, index) => (
              <div
                key={item.title}
                style={{
                  width: '100%',
                  borderBottom: index < faqItems.length - 1 ? '1px solid #655e53' : 'none',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  style={{
                    padding: 24,
                    backgroundColor: 'transparent',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 16,
                    width: '100%',
                    border: 'none',
                    cursor: 'pointer',
                    boxSizing: 'border-box',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 10,
                      flex: '1 1 auto',
                      minWidth: 0,
                      maxWidth: 500,
                      textAlign: 'left',
                    }}
                  >
                    <p
                      style={{
                        fontFamily: '"Instrument Sans", sans-serif',
                        fontSize: 18,
                        fontWeight: 400,
                        letterSpacing: '-0.02em',
                        lineHeight: '1.6em',
                        color: '#171713',
                        margin: 0,
                      }}
                    >
                      {item.title}
                    </p>
                  </div>
                  <ChevronIcon isOpen={openIndex === index} />
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div style={{ padding: '0 24px 24px' }}>
                        <p
                          style={{
                            fontFamily: '"Instrument Sans", sans-serif',
                            fontSize: 16,
                            fontWeight: 400,
                            letterSpacing: '-0.02em',
                            lineHeight: '1.6em',
                            color: '#655e53',
                            margin: 0,
                            whiteSpace: 'pre-line',
                          }}
                        >
                          {item.content}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.section>
      </div>

      <NewsletterAndInstagram />
      <Footer />
    </motion.div>
  );
}
