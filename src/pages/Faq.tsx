import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Footer } from '../components/layout/Footer';
import { NewsletterAndInstagram } from '../components/sections/NewsletterAndInstagram';

interface FaqItem {
  question: string;
  answer: string;
}

const DEFAULT_ITEMS: FaqItem[] = [
  { question: 'What makes NAVCCI fragrances different?', answer: 'NAVCCI fragrances are crafted by master perfumers using the finest natural and synthetic ingredients sourced from around the world.' },
  { question: 'How long do NAVCCI fragrances last?', answer: 'Our Eau de Parfum concentrations typically last 8–12 hours on skin.' },
  { question: 'Are NAVCCI fragrances unisex?', answer: 'Yes — all NAVCCI fragrances are designed to be gender-inclusive.' },
  { question: 'What does EDP (Eau de Parfum) concentration mean?', answer: 'Eau de Parfum contains a higher concentration of fragrance oils — typically 15–20%.' },
  { question: 'Do you offer samples or discovery sets?', answer: 'Yes. We offer a Discovery Set featuring 2ml samples of our full collection.' },
  { question: 'What are your shipping options and delivery times?', answer: 'Standard shipping (3–5 business days) is free on US orders over $100.' },
  { question: 'What is your return and exchange policy?', answer: 'We accept returns within 30 days of purchase for unopened, unused products.' },
  { question: 'How should I store my fragrances?', answer: 'Store your fragrances in a cool, dry place away from direct sunlight and heat sources.' },
  { question: 'Are your fragrances cruelty-free?', answer: 'Absolutely. NAVCCI is committed to ethical practices. We never test on animals.' },
  { question: 'Can I find NAVCCI fragrances in physical stores?', answer: 'Currently, NAVCCI is available exclusively through our online store.' },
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
  const navigate = useNavigate();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [items, setItems] = useState<FaqItem[]>(DEFAULT_ITEMS);
  const [heading, setHeading] = useState('Frequently Asked Questions');
  const [subtitle, setSubtitle] = useState('Everything you need to know about our fragrances, orders, and policies.');

  useEffect(() => {
    fetch('http://navcci.local/wp-json/navcci/v1/faq')
      .then(r => r.ok ? r.json() : null)
      .then(d => {
        if (d) {
          if (d.heading) setHeading(d.heading);
          if (d.subtitle) setSubtitle(d.subtitle);
          if (d.items?.length > 0) {
            setItems(d.items.map((i: any) => ({ question: i.question, answer: i.answer })));
          }
        }
      })
      .catch(() => {});
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        minHeight: '100vh',
        width: '100%',
        backgroundColor: '#f4f1ea',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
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
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 20 }}>
            <button
              type="button"
              onClick={() => navigate(-1)}
              style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(23,23,19,0.08)', transition: 'color 0.2s ease' }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'rgba(23,23,19,0.25)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(23,23,19,0.08)'; }}
              aria-label="Go back"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="butt" strokeLinejoin="miter">
                <path d="M19 12H5M12 19L5 12L12 5" />
              </svg>
            </button>
            <h1
              style={{
                fontFamily: '"Instrument Serif", serif',
                fontSize: 48,
                fontWeight: 400,
                lineHeight: '1.1em',
                color: '#171713',
                margin: 0,
              }}
            >
              {heading}
            </h1>
          </div>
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
            {subtitle}
          </p>
        </motion.section>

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
            {items.map((item, index) => (
              <div
                key={item.question}
                style={{
                  width: '100%',
                  borderBottom: index < items.length - 1 ? '1px solid #655e53' : 'none',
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
                      {item.question}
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
                          {item.answer}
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
