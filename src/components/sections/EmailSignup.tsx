import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSiteConfig } from '../../hooks/useSiteConfig';
import { liftUp, T, viewport } from '../../hooks/useScrollReveal';
import { API_CONFIG } from '../../config';
import { fetchWithTimeout } from '../../services/http';

interface SignupData {
  title: string;
  description: string;
  placeholder: string;
  ctaText: string;
  successMsg: string;
}

const DEFAULT_DATA: SignupData = {
  title: 'One Email Worth Opening',
  description: 'New fragrances, exclusive offers, and the occasional note from behind the bench. Only when we have something worth sharing.',
  placeholder: 'eMAIL ADDRESS',
  ctaText: 'STAY UPDATED',
  successMsg: "You're on the list. We'll be in touch.",
};

export function EmailSignup() {
  const config = useSiteConfig();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [data, setData] = useState<SignupData>(DEFAULT_DATA);

  useEffect(() => {
    fetchWithTimeout(`${API_CONFIG.baseUrl}/wp-json/navcci/v1/email-signup`)
      .then(r => r.ok ? r.json() : null)
      .then(d => d && setData(d))
      .catch(() => {});
  }, []);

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
        backgroundColor: 'var(--page-bg)',
        display: 'flex',
        position: 'relative',
      }}
    >
      <h3
        style={{
          fontFamily: '"Instrument Serif", serif',
          fontSize: 48,
          fontWeight: 400,
          lineHeight: '1em',
          textAlign: 'center',
          color: 'var(--page-text-primary)',
          margin: 0,
          transition: 'color var(--theme-transition)',
        }}
      >
        {data.title}
      </h3>

      <span
        style={{
          fontFamily: '"Instrument Sans", sans-serif',
          fontSize: 16,
          letterSpacing: '0.07em',
          lineHeight: '1.2em',
          textAlign: 'center',
          color: 'var(--page-text-secondary)',
          textTransform: 'uppercase',
          width: 560,
          maxWidth: '100%',
          transition: 'color var(--theme-transition)',
        }}
      >
        {data.description}
      </span>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 358, maxWidth: '100%', margin: 0, padding: 0 }}>
        <div style={{ display: 'flex', gap: 16, width: '100%' }}>
          <input
            type="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); if (status === 'error') setStatus('idle'); }}
            placeholder={data.placeholder}
            disabled={status === 'loading' || status === 'success'}
            style={{
              fontFamily: '"Manrope", sans-serif',
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: '0.03em',
              lineHeight: '1em',
              backgroundColor: 'var(--page-bg)',
              borderRadius: 4,
              border: status === 'error' ? '1px solid #c0392b' : '1px solid var(--page-border)',
              height: 48,
              flex: '1 0 0',
              minWidth: 0,
              paddingLeft: 20,
              paddingRight: 20,
              color: 'var(--page-text-primary)',
              textTransform: 'uppercase',
              outline: 'none',
              opacity: (status === 'loading' || status === 'success') ? 0.6 : 1,
              transition: 'background-color var(--theme-transition), border-color var(--theme-transition), color var(--theme-transition)',
            }}
          />
          <button
            type="submit"
            disabled={status === 'loading' || status === 'success'}
            style={{
              backgroundColor: 'var(--page-text-primary)',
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
              transition: 'background-color var(--theme-transition), opacity 0.2s ease',
            }}
          >
            <span
              style={{
                fontFamily: '"Instrument Sans", sans-serif',
                fontSize: 13,
                fontWeight: 500,
                lineHeight: '1em',
                color: 'var(--page-bg)',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
              }}
            >
              {status === 'loading' ? 'SENDING...' : status === 'success' ? 'SENT!' : data.ctaText}
            </span>
            {status !== 'loading' && status !== 'success' && (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="var(--page-bg)" strokeWidth="2.5" strokeLinecap="butt" strokeLinejoin="miter" />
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
            {data.successMsg}
          </span>
        )}
      </form>
    </motion.section>
  );
}
