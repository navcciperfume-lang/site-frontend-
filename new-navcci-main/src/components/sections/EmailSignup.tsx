import { useState } from 'react';
import { motion } from 'framer-motion';
import { useSiteConfig } from '../../hooks/useSiteConfig';

export function EmailSignup() {
  const config = useSiteConfig();
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setEmail('');
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0.001 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, type: 'spring', bounce: 0.2 }}
      style={{
        height: 'min-content',
        overflow: 'clip',
        flexFlow: 'column',
        alignItems: 'center',
        gap: 24,
        width: '100%',
        padding: '48px 16px',
        marginBottom: -48,
        backgroundColor: '#cec3b4',
        display: 'flex',
        position: 'relative',
      }}
    >
      {/* Heading */}
      <h3
        style={{
          fontFamily: '"Instrument Serif", serif',
          fontSize: 48,
          fontWeight: 400,
          lineHeight: '1em',
          textAlign: 'center',
          color: '#000',
          margin: 0,
        }}
      >
        One Email Worth Opening
      </h3>

      {/* Description */}
      <span
        style={{
          fontFamily: '"Instrument Sans", sans-serif',
          fontSize: 13,
          letterSpacing: '0.07em',
          lineHeight: '1.2em',
          textAlign: 'center',
          color: '#655e53',
          textTransform: 'uppercase',
          width: 358,
          maxWidth: '100%',
        }}
      >
        Occasional updates about new fragrances, exclusive launches, and thoughtful offers. Nothing unnecessary.
      </span>

      {/* Form */}
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 16, width: 358, maxWidth: '100%', margin: 0, padding: 0 }}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="eMAIL ADDRESS"
          style={{
            fontFamily: '"Manrope", sans-serif',
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: '0.03em',
            lineHeight: '1em',
            backgroundColor: '#fff',
            borderRadius: 4,
            border: '1px solid rgba(255,255,255,0.1)',
            height: 48,
            flex: '1 0 0',
            minWidth: 0,
            paddingLeft: 20,
            paddingRight: 20,
            color: '#171713',
            textTransform: 'uppercase',
            outline: 'none',
          }}
        />
        <button
          type="submit"
          style={{
            backgroundColor: '#171713',
            borderRadius: 4,
            height: 48,
            minWidth: 131,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 4,
            paddingLeft: 16,
            paddingRight: 16,
            border: 'none',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontFamily: '"Instrument Sans", sans-serif',
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: '0.03em',
              lineHeight: '1em',
              color: '#f4f1ea',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}
          >
            {config.emailCta}
          </span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
            <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="#eeece6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </form>
    </motion.section>
  );
}
