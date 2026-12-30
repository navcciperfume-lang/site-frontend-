import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Footer } from '../components/layout/Footer';
import { InnerPageNavigation } from '../components/layout/InnerPageNavigation';
import { NewsletterAndInstagram } from '../components/sections/NewsletterAndInstagram';
import { SEO } from '../components/ui/SEO';
import { API_CONFIG } from '../config';
import { fetchWithTimeout } from '../services/http';

interface FaqItem {
  question: string;
  answer: string;
}

const DEFAULT_ITEMS: FaqItem[] = [
  { question: 'What makes NAVCCI fragrances different?', answer: 'Each fragrance is crafted by independent perfumers using concentrated Eau de Parfum formulas — 15–20% fragrance oil content. That means stronger scent and longer wear than most commercial perfumes.' },
  { question: 'How long do NAVCCI fragrances last?', answer: 'Our Eau de Parfum concentrations typically last 8–12 hours on skin. Applying to pulse points (wrists, neck, behind the ears) while skin is slightly damp helps the scent hold even longer.' },
  { question: 'Are NAVCCI fragrances unisex?', answer: 'Yes. Every NAVCCI fragrance is designed to be gender-inclusive. Each scent is built around a mood and character, not a gender.' },
  { question: 'What does EDP (Eau de Parfum) concentration mean?', answer: 'Eau de Parfum contains 15–20% fragrance oil concentration — significantly higher than Eau de Toilette (5–15%). This means the scent lasts longer and projects better with fewer applications.' },
  { question: 'Do you offer samples?', answer: 'Yes. A complimentary 2ml sample is included with every fragrance order. This lets you try the scent before committing to the full bottle.' },
  { question: 'What is the discount?', answer: 'We currently offer 40% off sitewide on all fragrances. This is applied automatically at checkout — no code needed.' },
  { question: 'How long does shipping take?', answer: 'Standard shipping takes 5–7 business days across India. Express options are available at checkout for select pin codes.' },
  { question: 'What is your return policy?', answer: 'We accept returns within 30 days of purchase for unopened, unused products. If the seal is intact, we will arrange a pickup and issue a full refund.' },
  { question: 'How should I store my fragrances?', answer: 'Store your fragrances in a cool, dry place away from direct sunlight and heat sources. The bathroom counter is the worst spot — temperature swings break down the formula faster.' },
  { question: 'Are your fragrances cruelty-free?', answer: 'Yes. NAVCCI is committed to ethical practices. We never test on animals.' },
  { question: 'Can I find NAVCCI in physical stores?', answer: 'Currently, NAVCCI is available exclusively through our online store at navcci.com.' },
  { question: 'What payment methods do you accept?', answer: 'We accept UPI, debit/credit cards, net banking, and popular wallets through our secure payment gateway.' },
];

const ChevronIcon = ({ isOpen }: { isOpen: boolean }) => (
  <motion.svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    initial={false}
    animate={{ rotate: isOpen ? 180 : 0 }}
    transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
    style={{ aspectRatio: 1, cursor: 'pointer', flexShrink: 0 }}
  >
    <path
      d="M6 9L12 15L18 9"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </motion.svg>
);

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [items, setItems] = useState<FaqItem[]>(DEFAULT_ITEMS);
  const [heading, setHeading] = useState('Frequently Asked Questions');
  const [subtitle, setSubtitle] = useState('Everything you need to know about our fragrances, orders, and policies.');

  useEffect(() => {
    fetchWithTimeout(`${API_CONFIG.baseUrl}/wp-json/navcci/v1/faq`)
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
        backgroundColor: 'var(--page-bg)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        transition: 'background-color var(--theme-transition)',
      }}
    >
      <SEO title="FAQ" description="Frequently asked questions about NAVCCI luxury fragrances — shipping, returns, orders, and more." />
      <InnerPageNavigation title="FAQ" backTo="/" variant="compact" />

      <div
        style={{
          width: '100%',
          maxWidth: 1280,
          padding: '48px 32px 0',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >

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
              borderTop: '1px solid rgba(23, 23, 19, 0.1)',
              borderBottom: '1px solid rgba(23, 23, 19, 0.1)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {items.map((item, index) => (
              <div
                key={item.question}
                style={{
                  width: '100%',
                  borderBottom: index < items.length - 1 ? '1px solid rgba(23, 23, 19, 0.1)' : 'none',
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
                        fontSize: 16,
                        fontWeight: 400,
                        letterSpacing: '-0.01em',
                        lineHeight: '1.5em',
                        color: 'var(--page-text-primary)',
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
                            fontSize: 14,
                            fontWeight: 400,
                            letterSpacing: '0.01em',
                            lineHeight: '1.7em',
                            color: 'rgba(23, 23, 19, 0.6)',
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
