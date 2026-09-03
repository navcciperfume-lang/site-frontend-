import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AccordionItem {
  title: string;
  content: string;
}

interface AccordionFAQProps {
  items: AccordionItem[];
}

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
      stroke="#1a1a1a"
      strokeWidth="2.5"
      strokeLinecap="butt"
      strokeLinejoin="miter"
    />
  </motion.svg>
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
              alignItems: 'center',
              gap: 16,
              width: '100%',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              position: 'relative',
              boxSizing: 'border-box',
            }}
          >
            {/* flex:1 so the label takes the space left over by the icon
                rather than claiming a fixed 500px and squeezing it */}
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
                  color: '#1a1a1a',
                  margin: 0,
                }}
              >
                {item.title}
              </p>
            </div>
            <ChevronIcon isOpen={openIndex === index} />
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
