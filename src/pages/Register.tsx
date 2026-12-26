import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Footer } from '../components/layout/Footer';
import { InnerPageNavigation } from '../components/layout/InnerPageNavigation';
import { NewsletterAndInstagram } from '../components/sections/NewsletterAndInstagram';
import { SEO } from '../components/ui/SEO';
import { SocialButtons } from '../components/auth/SocialButtons';
import { registerUser } from '../services/auth';

type Strength = 'weak' | 'medium' | 'strong';

function getPasswordStrength(pw: string): Strength {
  if (pw.length < 8) return 'weak';
  let score = 0;
  if (/[a-z]/.test(pw)) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^a-zA-Z0-9]/.test(pw)) score++;
  if (pw.length >= 12) score++;
  if (score <= 2) return 'weak';
  if (score <= 3) return 'medium';
  return 'strong';
}

const strengthColor: Record<Strength, string> = {
  weak: '#c0392b',
  medium: '#e67e22',
  strong: '#27ae60',
};

const strengthLabel: Record<Strength, string> = {
  weak: 'Weak',
  medium: 'Medium',
  strong: 'Strong',
};

export function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const strength = useMemo(() => getPasswordStrength(password), [password]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Full name is required';
    if (!email) {
      next.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Please enter a valid email';
    }
    if (!password) {
      next.password = 'Password is required';
    } else if (password.length < 8) {
      next.password = 'Password must be at least 8 characters';
    }
    if (!confirm) {
      next.confirm = 'Please confirm your password';
    } else if (password !== confirm) {
      next.confirm = 'Passwords do not match';
    }
    if (!agree) next.agree = 'You must agree to the terms';
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setLoading(true);
      try {
        await registerUser({
          username: email.split('@')[0],
          email,
          password,
          first_name: name,
        });
        setSubmitted(true);
        setTimeout(() => navigate('/login'), 2000);
      } catch (err) {
        setErrors({ general: err instanceof Error ? err.message : 'Registration failed. Please try again.' });
      } finally {
        setLoading(false);
      }
    }
  };

  const clearError = (field: string) => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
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
      <SEO title="Register" description="Create your NAVCCI account to access exclusive offers and track your orders." />
      <InnerPageNavigation title="REGISTER" backTo="/" />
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
          Create Account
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
          Join the world of NAVCCI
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
              Account created successfully
            </p>
            <p
              style={{
                fontFamily: '"Instrument Sans", sans-serif',
                fontSize: 13,
                color: '#655e53',
                marginTop: 8,
              }}
            >
              Welcome to NAVCCI. Redirecting you to sign in...
            </p>
          </motion.div>
        ) : (
          <>
          <SocialButtons intent="signup" onError={(message) => setErrors({ general: message })} />
          <div className="social-auth-divider"><span>or sign up with email</span></div>
          <form onSubmit={handleSubmit} style={{ width: '100%' }}>
            {/* Full Name */}
            <div style={{ marginBottom: 20 }}>
              <label style={labelStyle}>Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  clearError('name');
                }}
                placeholder="Your full name"
                style={errors.name ? { ...inputStyle, borderColor: '#c0392b' } : inputStyle}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#987000';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = errors.name ? '#c0392b' : 'rgba(23,23,19,0.12)';
                }}
              />
              {errors.name && <p style={errorTextStyle}>{errors.name}</p>}
            </div>

            {/* Email */}
            <div style={{ marginBottom: 20 }}>
              <label style={labelStyle}>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearError('email');
                }}
                placeholder="you@example.com"
                style={errors.email ? { ...inputStyle, borderColor: '#c0392b' } : inputStyle}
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
                    clearError('password');
                  }}
                  placeholder="Min. 8 characters"
                  style={{
                    ...(errors.password ? { ...inputStyle, borderColor: '#c0392b' } : inputStyle),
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

              {/* Strength indicator */}
              {password.length > 0 && (
                <div style={{ marginTop: 8 }}>
                  <div
                    style={{
                      width: '100%',
                      height: 3,
                      backgroundColor: 'rgba(23,23,19,0.08)',
                      borderRadius: 2,
                      overflow: 'hidden',
                    }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: strength === 'weak' ? '33%' : strength === 'medium' ? '66%' : '100%',
                      }}
                      transition={{ duration: 0.3 }}
                      style={{
                        height: '100%',
                        backgroundColor: strengthColor[strength],
                        borderRadius: 2,
                      }}
                    />
                  </div>
                  <p
                    style={{
                      fontFamily: '"Instrument Sans", sans-serif',
                      fontSize: 12,
                      color: strengthColor[strength],
                      marginTop: 4,
                      marginBottom: 0,
                    }}
                  >
                    {strengthLabel[strength]}
                  </p>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div style={{ marginBottom: 24 }}>
              <label style={labelStyle}>Confirm Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showConfirm ? 'text' : 'password'}
                  value={confirm}
                  onChange={(e) => {
                    setConfirm(e.target.value);
                    clearError('confirm');
                  }}
                  placeholder="Repeat your password"
                  style={{
                    ...(errors.confirm ? { ...inputStyle, borderColor: '#c0392b' } : inputStyle),
                    paddingRight: 48,
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#987000';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = errors.confirm ? '#c0392b' : 'rgba(23,23,19,0.12)';
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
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
                  aria-label={showConfirm ? 'Hide password' : 'Show password'}
                >
                  {showConfirm ? (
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
              {errors.confirm && <p style={errorTextStyle}>{errors.confirm}</p>}
            </div>

            {/* Terms checkbox */}
            <div style={{ marginBottom: 32 }}>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 8,
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={agree}
                  onChange={(e) => {
                    setAgree(e.target.checked);
                    clearError('agree');
                  }}
                  style={{
                    width: 16,
                    height: 16,
                    marginTop: 2,
                    accentColor: '#987000',
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontFamily: '"Instrument Sans", sans-serif',
                    fontSize: 13,
                    color: '#655e53',
                    lineHeight: '1.5em',
                  }}
                >
                  I agree to the{' '}
                  <Link
                    to="/privacy"
                    style={{
                      color: '#987000',
                      textDecoration: 'none',
                      fontWeight: 500,
                    }}
                  >
                    Terms & Privacy Policy
                  </Link>
                </span>
              </label>
              {errors.agree && <p style={errorTextStyle}>{errors.agree}</p>}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '14px 24px',
                backgroundColor: loading ? '#817767' : '#987000',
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
                if (!loading) e.currentTarget.style.backgroundColor = '#7a5a00';
              }}
              onMouseLeave={(e) => {
                if (!loading) e.currentTarget.style.backgroundColor = '#987000';
              }}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>
          </>
        )}

        {/* Login link */}
        <p
          style={{
            fontFamily: '"Instrument Sans", sans-serif',
            fontSize: 13,
            color: '#655e53',
            marginTop: 32,
            textAlign: 'center',
          }}
        >
          Already have an account?{' '}
          <Link
            to="/login"
            style={{
              color: '#987000',
              textDecoration: 'none',
              fontWeight: 500,
            }}
          >
            Sign In
          </Link>
        </p>
      </motion.div>

      <NewsletterAndInstagram />
      <Footer />
    </div>
  );
}
