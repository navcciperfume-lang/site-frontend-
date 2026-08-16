import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AccordionItem {
  title: string;
  content: string;
}

interface AccordionFAQProps {
  items: AccordionItem[];
}

const PlusIcon = ({ isOpen }: { isOpen: boolean }) => (
  <svg
    width="25"
    height="25"
    viewBox="0 0 25 25"
    fill="none"
    style={{ aspectRatio: 1, cursor: 'pointer', flexShrink: 0 }}
  >
    <motion.line
      x1="7"
      y1="12.5"
      x2="18"
      y2="12.5"
      stroke="#171713"
      strokeWidth="1.5"
      strokeLinecap="round"
      initial={false}
      animate={{ opacity: isOpen ? 1 : 0 }}
      transition={{ duration: 0.2 }}
    />
    <motion.line
      x1="12.5"
      y1="7"
      x2="12.5"
      y2="18"
      stroke="#171713"
      strokeWidth="1.5"
      strokeLinecap="round"
      initial={false}
      animate={{ opacity: isOpen ? 0 : 1 }}
      transition={{ duration: 0.2 }}
    />
  </svg>
);

export function AccordionFAQ({ items }: AccordionFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div
      style={{
        maxWidth: 720,
        width: '100%',
        height: 'min-content',
        flexFlow: 'column',
        alignItems: 'center',
        gap: 0,
        padding: 0,
        borderTop: '1px solid #655e53',
        borderBottom: '1px solid #655e53',
        display: 'flex',
        position: 'relative',
        margin: '0 auto',
        boxSizing: 'border-box',
      }}
    >
      {items.map((item, index) => (
        <div
          key={item.title}
          style={{
            width: '100%',
            height: 'min-content',
            flexFlow: 'column',
            borderBottom: index < items.length - 1 ? '1px solid #655e53' : 'none',
            display: 'flex',
            position: 'relative',
          }}
        >
          {/* Question */}
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            style={{
              padding: 24,
              backgroundColor: 'transparent',
              flexFlow: 'row',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              width: '100%',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              position: 'relative',
              boxSizing: 'border-box',
            }}
          >
            <div style={{ maxWidth: 500, flexFlow: 'column', gap: 10, width: '100%', padding: '0 16px 0 0' }}>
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
            <PlusIcon isOpen={openIndex === index} />
          </button>

          {/* Answer */}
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
  );
}
