import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const CONSENT_KEY = 'navcci-cookie-consent';

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(CONSENT_KEY)) {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    localStorage.setItem(CONSENT_KEY, 'accepted');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
        backgroundColor: '#1a1a1a',
        color: '#f4f1ea',
        padding: '20px 24px',
        fontFamily: '"Instrument Sans", sans-serif',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
      }}
    >
      <p style={{ margin: 0, fontSize: 13, lineHeight: 1.5, flex: '1 1 400px' }}>
        We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.{' '}
        <Link to="/privacy" style={{ color: '#d4a843', textDecoration: 'underline' }}>Privacy Policy</Link>
      </p>
      <button
        onClick={accept}
        style={{
          backgroundColor: '#f4f1ea',
          color: '#1a1a1a',
          border: 'none',
          padding: '10px 24px',
          fontFamily: '"Instrument Sans", sans-serif',
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: '0.06em',
          textTransform: 'uppercase' as const,
          cursor: 'pointer',
          flexShrink: 0,
        }}
      >
        Accept
      </button>
    </div>
  );
}
