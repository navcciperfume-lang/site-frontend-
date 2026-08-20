import { useState } from 'react';
import { motion } from 'framer-motion';
import { useSiteConfig } from '../../hooks/useSiteConfig';
import { liftUp, T, viewport } from '../../hooks/useScrollReveal';

export function EmailSignup() {
  const config = useSiteConfig();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const validateEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setStatus('error');
      setErrorMsg('Please enter your email address.');
      return;
    }
    if (!validateEmail(email)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1200);
  };

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={liftUp}
      transition={T.lift}
      style={{
        height: 'min-content',
        overflow: 'clip',
        flexFlow: 'column',
        alignItems: 'center',
        gap: 24,
        width: '100%',
        padding: '96px 16px 112px',
        backgroundColor: '#f4f1ea',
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
          fontSize: 16,
          letterSpacing: '0.07em',
          lineHeight: '1.2em',
          textAlign: 'center',
          color: '#655e53',
          textTransform: 'uppercase',
          width: 560,
          maxWidth: '100%',
        }}
      >
        Occasional updates about new fragrances, exclusive launches, and thoughtful offers. Nothing unnecessary.
      </span>

      {/* Form */}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 358, maxWidth: '100%', margin: 0, padding: 0 }}>
        <div style={{ display: 'flex', gap: 16, width: '100%' }}>
          <input
            type="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); if (status === 'error') setStatus('idle'); }}
            placeholder="eMAIL ADDRESS"
            disabled={status === 'loading' || status === 'success'}
            style={{
              fontFamily: '"Manrope", sans-serif',
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: '0.03em',
              lineHeight: '1em',
              backgroundColor: '#fff',
              borderRadius: 4,
              border: status === 'error' ? '1px solid #c0392b' : '1px solid rgba(23, 23, 19, 0.14)',
              height: 48,
              flex: '1 0 0',
              minWidth: 0,
              paddingLeft: 20,
              paddingRight: 20,
              color: '#171713',
              textTransform: 'uppercase',
              outline: 'none',
              opacity: (status === 'loading' || status === 'success') ? 0.6 : 1,
            }}
          />
          <button
            type="submit"
            disabled={status === 'loading' || status === 'success'}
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
              cursor: (status === 'loading' || status === 'success') ? 'default' : 'pointer',
              flexShrink: 0,
              opacity: (status === 'loading' || status === 'success') ? 0.6 : 1,
            }}
          >
            <span
              style={{
                fontFamily: '"Instrument Sans", sans-serif',
                fontSize: 13,
                fontWeight: 500,
                lineHeight: '1em',
                color: '#f4f1ea',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
              }}
            >
              {status === 'loading' ? 'SENDING...' : status === 'success' ? 'SENT!' : config.emailCta}
            </span>
            {status !== 'loading' && status !== 'success' && (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="#eeece6" strokeWidth="2.5" strokeLinecap="butt" strokeLinejoin="miter" />
              </svg>
            )}
          </button>
        </div>
        {status === 'error' && (
          <span style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 12, color: '#c0392b', letterSpacing: '0.02em' }}>
            {errorMsg}
          </span>
        )}
        {status === 'success' && (
          <span style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 12, color: '#2e7d32', letterSpacing: '0.02em' }}>
            Thank you! You&apos;ll hear from us soon.
          </span>
        )}
      </form>
    </motion.section>
  );
}