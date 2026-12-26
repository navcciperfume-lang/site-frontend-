import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Footer } from '../components/layout/Footer';
import { InnerPageNavigation } from '../components/layout/InnerPageNavigation';
import { SEO } from '../components/ui/SEO';
import { exchangeSocialCode, type AuthUser } from '../services/auth';

// The one-time exchange code from WordPress can only be used once, and React
// StrictMode runs mount effects twice in development. Share one in-flight
// exchange per code so the second run reuses the first request's promise.
let pendingExchange: { code: string; promise: Promise<AuthUser> } | null = null;

function exchangeOnce(code: string): Promise<AuthUser> {
  if (!pendingExchange || pendingExchange.code !== code) {
    pendingExchange = { code, promise: exchangeSocialCode(code) };
  }
  return pendingExchange.promise;
}

/**
 * Landing page for the Google / Apple OAuth redirect flow
 * (/auth/callback?code=...). Exchanges the one-time code for a NAVCCI JWT and
 * sends the customer to their account.
 */
export function AuthCallback() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const code = params.get('code') || '';
  const [error, setError] = useState<string | null>(() =>
    code ? null : 'This sign-in link is incomplete. Please return to the login page and try again.',
  );

  useEffect(() => {
    if (!code) return;
    let active = true;
    exchangeOnce(code)
      .then(() => {
        if (active) navigate('/account', { replace: true });
      })
      .catch((err) => {
        if (active) {
          setError(err instanceof Error ? err.message : 'We could not complete your sign-in. Please try again.');
        }
      });
    return () => {
      active = false;
    };
  }, [code, navigate]);

  return (
    <div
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
      <SEO title="Signing In" description="Completing your NAVCCI sign-in." />
      <InnerPageNavigation title="SIGN IN" backTo="/login" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
          width: '100%',
          maxWidth: 440,
          padding: '0 16px 80px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {error ? (
          <div
            style={{
              width: '100%',
              padding: '36px 28px',
              backgroundColor: '#fef2f2',
              border: '1px solid #fecaca',
              borderRadius: 20,
              textAlign: 'center',
              boxSizing: 'border-box',
            }}
          >
            <h1
              style={{
                fontFamily: '"Instrument Serif", serif',
                fontSize: 30,
                fontWeight: 400,
                color: 'var(--page-text-primary)',
                margin: 0,
              }}
            >
              Sign-in not completed
            </h1>
            <p
              role="alert"
              style={{
                fontFamily: '"Instrument Sans", sans-serif',
                fontSize: 13,
                color: '#c0392b',
                marginTop: 12,
                marginBottom: 28,
                lineHeight: 1.55,
              }}
            >
              {error}
            </p>
            <Link
              to="/login"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: 44,
                padding: '0 28px',
                backgroundColor: '#1a1a1a',
                color: '#f4f1ea',
                fontFamily: '"Instrument Sans", sans-serif',
                fontSize: 13,
                fontWeight: 500,
                letterSpacing: '0.03em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                borderRadius: 64,
              }}
            >
              Back to Login
            </Link>
          </div>
        ) : (
          <div
            style={{
              width: '100%',
              padding: '40px 32px',
              backgroundColor: '#f4f1ea',
              borderRadius: 20,
              textAlign: 'center',
              boxSizing: 'border-box',
            }}
          >
            <div
              aria-hidden="true"
              style={{
                width: 36,
                height: 36,
                margin: '0 auto 18px',
                border: '2px solid rgba(23,23,19,0.1)',
                borderTopColor: '#987000',
                borderRadius: '50%',
                animation: 'spin-logo 0.8s linear infinite',
              }}
            />
            <p
              role="status"
              style={{
                fontFamily: '"Instrument Sans", sans-serif',
                fontSize: 15,
                fontWeight: 600,
                color: 'var(--page-text-primary)',
                margin: 0,
              }}
            >
              Signing you in...
            </p>
            <p
              style={{
                fontFamily: '"Instrument Sans", sans-serif',
                fontSize: 13,
                color: '#655e53',
                marginTop: 8,
                marginBottom: 0,
              }}
            >
              Please wait while we finish setting up your account.
            </p>
          </div>
        )}
      </motion.div>
      <Footer />
    </div>
  );
}
