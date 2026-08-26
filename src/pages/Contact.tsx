import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Footer } from '../components/layout/Footer';
import { NewsletterAndInstagram } from '../components/sections/NewsletterAndInstagram';
import { API_CONFIG } from '../config';

const WP_API = 'http://navcci.local/wp-json/navcci/v1';

const sectionAnim = {
  initial: { opacity: 0, y: 20 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true } as const,
  transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
};

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

interface FormData {
  name: string;
  email: string;
  address: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  address?: string;
  message?: string;
}

const inputStyle = (hasError?: boolean): React.CSSProperties => ({
  fontFamily: '"Instrument Sans", sans-serif',
  fontSize: 14,
  fontWeight: 400,
  letterSpacing: '0.01em',
  lineHeight: '1em',
  backgroundColor: '#fff',
  borderRadius: 0,
  border: hasError ? '1px solid #c0392b' : '1px solid rgba(23, 23, 19, 0.14)',
  height: 48,
  width: '100%',
  paddingLeft: 16,
  paddingRight: 16,
  color: '#171713',
  outline: 'none',
  boxSizing: 'border-box' as const,
});

const labelStyle: React.CSSProperties = {
  fontFamily: '"Instrument Sans", sans-serif',
  fontSize: 13,
  fontWeight: 500,
  letterSpacing: '0.03em',
  lineHeight: '1em',
  color: '#171713',
  textTransform: 'uppercase' as const,
  marginBottom: 8,
  display: 'block',
};

export function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    address: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');

  const validateEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.address.trim()) newErrors.address = 'Please enter your address.';
    if (!formData.message.trim()) newErrors.message = 'Please enter your message.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('loading');
    try {
      const res = await fetch(`${API_CONFIG.baseUrl}/wp-json/navcci/v1/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error('Failed to send message');
      setStatus('success');
      setFormData({ name: '', email: '', address: '', message: '' });
      setErrors({});
    } catch {
      setStatus('error');
    }
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        minHeight: '100vh',
        width: '100%',
        backgroundColor: '#f4f1ea',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Hero */}
      <motion.section
        {...sectionAnim}
        style={{
          padding: '120px 32px 64px',
          width: '100%',
          maxWidth: 1280,
          textAlign: 'center',
        }}
      >
        <p style={{
          fontFamily: '"Instrument Sans", sans-serif',
          fontSize: 13,
          fontWeight: 500,
          letterSpacing: '0.12em',
          lineHeight: '1.2em',
          color: '#a1968a',
          textTransform: 'uppercase',
          margin: '0 0 16px',
        }}>
          get in touch
        </p>
        <h1 style={{
          fontFamily: '"Instrument Serif", serif',
          fontSize: 48,
          fontWeight: 400,
          lineHeight: '1.1em',
          color: '#171713',
          margin: 0,
        }}>
          Contact
        </h1>
      </motion.section>

      {/* Two-column layout */}
      <div style={{
        width: '100%',
        maxWidth: 1280,
        padding: '0 32px 96px',
        display: 'flex',
        flexDirection: 'column',
        gap: 48,
      }}
        className="contact-two-col"
      >
        {/* LEFT: Contact Details + Social */}
        <motion.div
          {...sectionAnim}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 40,
          }}
        >
          <div>
            <h2 style={{
              fontFamily: '"Instrument Sans", sans-serif',
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: '0.14em',
              lineHeight: '1em',
              textTransform: 'uppercase',
              color: '#171713',
              margin: '0 0 24px',
            }}>
              Contact Details
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {/* Phone */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#987000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 2 }}>
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                </svg>
                <div>
                  <p style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 12, fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#817767', margin: '0 0 4px' }}>Phone</p>
                  <p style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 15, color: '#171713', margin: 0 }}>+91 8979 700 700</p>
                </div>
              </div>

              {/* Email */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#987000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 2 }}>
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M22 7L13.03 12.7a1.94 1.94 0 01-2.06 0L2 7" />
                </svg>
                <div>
                  <p style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 12, fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#817767', margin: '0 0 4px' }}>Email</p>
                  <p style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 15, color: '#171713', margin: 0 }}>navccifashion@gmail.com</p>
                </div>
              </div>

              {/* Address */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#987000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 2 }}>
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <div>
                  <p style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 12, fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#817767', margin: '0 0 4px' }}>Address</p>
                  <p style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 15, color: '#171713', margin: 0, lineHeight: 1.6 }}>Shop No. 02, Main Market,<br />Kamla Nagar, Agra - 282005</p>
                </div>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h2 style={{
              fontFamily: '"Instrument Sans", sans-serif',
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: '0.14em',
              lineHeight: '1em',
              textTransform: 'uppercase',
              color: '#171713',
              margin: '0 0 20px',
            }}>
              Follow Us
            </h2>
            <div style={{ display: 'flex', gap: 12 }}>
              {[
                { label: 'Facebook', href: '#', icon: <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /> },
                { label: 'Instagram', href: 'https://www.instagram.com/navcci.perfume/', icon: <><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" /></> },
                { label: 'YouTube', href: '#', icon: <><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.43z" /><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" /></> },
                { label: 'Pinterest', href: '#', icon: <path d="M12 2C6.48 2 2 6.48 2 12c0 4.25 2.67 7.9 6.44 9.34-.09-.78-.17-1.99.04-2.85.18-.78 1.2-5.08 1.2-5.08s-.31-.61-.31-1.51c0-1.42.82-2.48 1.84-2.48.87 0 1.29.65 1.29 1.43 0 .87-.56 2.18-.84 3.39-.24 1.01.51 1.83 1.51 1.83 1.81 0 3.2-1.91 3.2-4.66 0-2.44-1.75-4.14-4.25-4.14-2.89 0-4.59 2.17-4.59 4.41 0 .87.34 1.81.76 2.32.08.1.1.19.07.29l-.28 1.14c-.05.19-.15.23-.35.14-1.31-.61-2.13-2.53-2.13-4.07 0-3.31 2.41-6.36 6.94-6.36 3.64 0 6.48 2.6 6.48 6.07 0 3.62-2.28 6.53-5.45 6.53-1.06 0-2.07-.55-2.41-1.21l-.66 2.5c-.24.91-.88 2.06-1.32 2.75.99.31 2.04.47 3.13.47 5.52 0 10-4.48 10-10S17.52 2 12 2z" /> },
                { label: 'Twitter', href: '#', icon: <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" /> },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    border: '1px solid rgba(23,23,19,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#171713',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#171713';
                    e.currentTarget.style.color = '#f4f1ea';
                    e.currentTarget.style.borderColor = '#171713';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = '#171713';
                    e.currentTarget.style.borderColor = 'rgba(23,23,19,0.15)';
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {social.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* RIGHT: Contact Form */}
        <motion.div {...sectionAnim}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Name */}
            <div>
              <label style={labelStyle}>Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="Name"
                disabled={status === 'loading' || status === 'success'}
                style={{
                  ...inputStyle(!!errors.name),
                  opacity: (status === 'loading' || status === 'success') ? 0.6 : 1,
                }}
              />
              {errors.name && (
                <span style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 12, color: '#c0392b', marginTop: 4, display: 'block' }}>{errors.name}</span>
              )}
            </div>

            {/* Email */}
            <div>
              <label style={labelStyle}>Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="abc@gmail.com"
                disabled={status === 'loading' || status === 'success'}
                style={{
                  ...inputStyle(!!errors.email),
                  opacity: (status === 'loading' || status === 'success') ? 0.6 : 1,
                }}
              />
              {errors.email && (
                <span style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 12, color: '#c0392b', marginTop: 4, display: 'block' }}>{errors.email}</span>
              )}
            </div>

            {/* Address */}
            <div>
              <label style={labelStyle}>Address</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => handleChange('address', e.target.value)}
                placeholder="eg. H. N. Gandhi Nagar, Noida"
                disabled={status === 'loading' || status === 'success'}
                style={{
                  ...inputStyle(!!errors.address),
                  opacity: (status === 'loading' || status === 'success') ? 0.6 : 1,
                }}
              />
              {errors.address && (
                <span style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 12, color: '#c0392b', marginTop: 4, display: 'block' }}>{errors.address}</span>
              )}
            </div>

            {/* Message */}
            <div>
              <label style={labelStyle}>Message</label>
              <textarea
                value={formData.message}
                onChange={(e) => handleChange('message', e.target.value)}
                placeholder="Message"
                rows={4}
                disabled={status === 'loading' || status === 'success'}
                style={{
                  ...inputStyle(!!errors.message),
                  height: 'auto',
                  minHeight: 120,
                  padding: '16px',
                  resize: 'vertical' as const,
                  opacity: (status === 'loading' || status === 'success') ? 0.6 : 1,
                }}
              />
              {errors.message && (
                <span style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 12, color: '#c0392b', marginTop: 4, display: 'block' }}>{errors.message}</span>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={status === 'loading' || status === 'success'}
              style={{
                backgroundColor: '#171713',
                borderRadius: 0,
                height: 48,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: 'none',
                cursor: (status === 'loading' || status === 'success') ? 'default' : 'pointer',
                marginTop: 8,
                opacity: (status === 'loading' || status === 'success') ? 0.6 : 1,
                transition: 'opacity 0.2s ease',
              }}
              onMouseEnter={(e) => { if (status === 'idle') e.currentTarget.style.opacity = '0.85'; }}
              onMouseLeave={(e) => { if (status === 'idle') e.currentTarget.style.opacity = '1'; }}
            >
              <span style={{
                fontFamily: '"Instrument Sans", sans-serif',
                fontSize: 13,
                fontWeight: 500,
                letterSpacing: '0.03em',
                lineHeight: '1em',
                color: '#fafafa',
                textTransform: 'uppercase' as const,
              }}>
                {status === 'loading' ? 'Sending...' : status === 'success' ? 'Sent!' : 'Send'}
              </span>
            </button>

            {status === 'success' && (
              <span style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 13, color: '#2e7d32', textAlign: 'center' }}>
                Thank you! We'll get back to you within 24 hours.
              </span>
            )}
            {status === 'error' && (
              <span style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 13, color: '#c0392b', textAlign: 'center' }}>
                Something went wrong. Please try again or email us directly.
              </span>
            )}
          </form>
        </motion.div>
      </div>

      {/* Google Map */}
      <motion.div
        {...sectionAnim}
        style={{ width: '100%', maxWidth: 1280, padding: '0 32px 96px' }}
      >
        <div style={{ width: '100%', height: 400, borderRadius: 8, overflow: 'hidden', backgroundColor: '#efe8de' }}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.4!2d78.0!3d27.18!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sKamla+Nagar%2C+Agra!5e0!3m2!1sen!2sin!4v1"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="NAVCCI store location"
          />
        </div>
      </motion.div>

      <NewsletterAndInstagram />
      <Footer />

      <style>{`
        @media (min-width: 810px) {
          .contact-two-col {
            flex-direction: row !important;
            align-items: flex-start;
            gap: 48px !important;
          }
          .contact-two-col > * {
            flex: 1;
            min-width: 0;
          }
        }
      `}</style>
    </motion.div>
  );
}
