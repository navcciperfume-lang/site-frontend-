import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Footer } from '../components/layout/Footer';
import { InnerPageNavigation } from '../components/layout/InnerPageNavigation';
import { NewsletterAndInstagram } from '../components/sections/NewsletterAndInstagram';
import { SEO } from '../components/ui/SEO';
import { SocialButtons, socialErrorMessage } from '../components/auth/SocialButtons';
import { loginUser } from '../services/auth';

export function Login() {
  const [searchParams] = useSearchParams();
  const socialErrorCode = searchParams.get('social_error');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  // WordPress sends failed OAuth flows back here as /login?social_error=<code>.
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>(() =>
    socialErrorCode ? { general: socialErrorMessage(socialErrorCode) } : {},
  );
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const next: typeof errors = {};
    if (!email) {
      next.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Please enter a valid email';
    }
    if (!password) {
      next.password = 'Password is required';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setLoading(true);
      try {
        await loginUser(email, password, remember);
        setSubmitted(true);
        setTimeout(() => navigate('/account'), 1500);
      } catch (err) {
        setErrors({ general: err instanceof Error ? err.message : 'Login failed. Please check your credentials.' });
      } finally {
        setLoading(false);
      }
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '14px 16px',
    fontFamily: '"Manrope", sans-serif',
    fontSize: 14,
    color: 'var(--page-text-primary)',
    backgroundColor: '#fafafa',
    border: '1px solid rgba(23,23,19,0.12)',
    borderRadius: 12,
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s ease',
  };

  const inputErrorStyle: React.CSSProperties = {
    ...inputStyle,
    borderColor: '#c0392b',
  };

  const labelStyle: React.CSSProperties = {
    fontFamily: '"Instrument Sans", sans-serif',
    fontSize: 13,
    fontWeight: 500,
    letterSpacing: '0.04em',
    color: '#655e53',
    marginBottom: 6,
    display: 'block',
  };

  const errorTextStyle: React.CSSProperties = {
    fontFamily: '"Instrument Sans", sans-serif',
    fontSize: 12,
    color: '#c0392b',
    marginTop: 4,
  };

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
      <SEO title="Login" description="Sign in to your NAVCCI account to access your orders and preferences." />
      <InnerPageNavigation title="LOGIN" backTo="/" />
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
        {/* Heading */}
        <h1
          style={{
            fontFamily: '"Instrument Serif", serif',
            fontSize: 32,
            fontWeight: 400,
            color: 'var(--page-text-primary)',
            margin: 0,
            textAlign: 'center',
          }}
        >
          Welcome Back
        </h1>

        <p
          style={{
            fontFamily: '"Instrument Sans", sans-serif',
            fontSize: 13,
            color: '#655e53',
            marginTop: 8,
            marginBottom: 40,
            textAlign: 'center',
          }}
        >
          Sign in to your NAVCCI account
        </p>

        {errors.general && (
          <div style={{
            width: '100%',
            padding: '12px 16px',
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            borderRadius: 12,
            marginBottom: 20,
            fontFamily: '"Instrument Sans", sans-serif',
            fontSize: 13,
            color: '#c0392b',
          }}>
            {errors.general}
          </div>
        )}

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              width: '100%',
              padding: '40px 32px',
              backgroundColor: '#f4f1ea',
              borderRadius: 20,
              textAlign: 'center',
            }}
          >
            <svg
              width="48"
              height="48"
              viewBox="0 0 48 48"
              fill="none"
              style={{ marginBottom: 16 }}
            >
              <circle cx="24" cy="24" r="24" fill="#987000" />
              <path
                d="M15 24L21 30L33 18"
                stroke="#f4f1ea"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p
              style={{
                fontFamily: '"Instrument Sans", sans-serif',
                fontSize: 15,
                fontWeight: 600,
                color: 'var(--page-text-primary)',
                margin: 0,
              }}
            >
              Signed in successfully
            </p>
            <p
              style={{
                fontFamily: '"Instrument Sans", sans-serif',
                fontSize: 13,
                color: '#655e53',
                marginTop: 8,
              }}
            >
              Redirecting you shortly...
            </p>
          </motion.div>
        ) : (
          <>
          <SocialButtons intent="signin" onError={(message) => setErrors({ general: message })} />
          <div className="social-auth-divider"><span>or continue with email</span></div>
          <form onSubmit={handleSubmit} style={{ width: '100%' }}>
            {/* Email */}
            <div style={{ marginBottom: 20 }}>
              <label style={labelStyle}>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="you@example.com"
                style={errors.email ? inputErrorStyle : inputStyle}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#987000';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = errors.email ? '#c0392b' : 'rgba(23,23,19,0.12)';
                }}
              />
              {errors.email && <p style={errorTextStyle}>{errors.email}</p>}
            </div>

            {/* Password */}
            <div style={{ marginBottom: 20 }}>
              <label style={labelStyle}>Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                  }}
                  placeholder="Enter your password"
                  style={{
                    ...(errors.password ? inputErrorStyle : inputStyle),
                    paddingRight: 48,
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#987000';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = errors.password ? '#c0392b' : 'rgba(23,23,19,0.12)';
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 4,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#817767',
                  }}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
                      <path d="M14.12 14.12a3 3 0 11-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
              {errors.password && <p style={errorTextStyle}>{errors.password}</p>}
            </div>

            {/* Remember me + Forgot */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 32,
              }}
            >
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  style={{
                    width: 16,
                    height: 16,
                    accentColor: '#987000',
                    cursor: 'pointer',
                  }}
                />
                <span
                  style={{
                    fontFamily: '"Instrument Sans", sans-serif',
                    fontSize: 13,
                    color: '#655e53',
                  }}
                >
                  Remember me
                </span>
              </label>

              <Link
                to="/forgot-password"
                style={{
                  fontFamily: '"Instrument Sans", sans-serif',
                  fontSize: 13,
                  color: '#987000',
                  textDecoration: 'none',
                  fontWeight: 500,
                }}
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '14px 24px',
                backgroundColor: loading ? '#817767' : '#1a1a1a',
                color: '#f4f1ea',
                fontFamily: '"Instrument Sans", sans-serif',
                fontSize: 13,
                fontWeight: 500,
                letterSpacing: '0.03em',
                textTransform: 'uppercase',
                border: 'none',
                borderRadius: 64,
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'background-color 0.2s ease',
                opacity: loading ? 0.7 : 1,
              }}
              onMouseEnter={(e) => {
                if (!loading) e.currentTarget.style.backgroundColor = '#2a2a24';
              }}
              onMouseLeave={(e) => {
                if (!loading) e.currentTarget.style.backgroundColor = '#1a1a1a';
              }}
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>
          </>
        )}

        {/* Register link */}
        <p
          style={{
            fontFamily: '"Instrument Sans", sans-serif',
            fontSize: 13,
            color: '#655e53',
            marginTop: 32,
            textAlign: 'center',
          }}
        >
          Don't have an account?{' '}
          <Link
            to="/register"
            style={{
              color: '#987000',
              textDecoration: 'none',
              fontWeight: 500,
            }}
          >
            Register
          </Link>
        </p>
      </motion.div>

      <NewsletterAndInstagram />
      <Footer />
    </div>
  );
}
