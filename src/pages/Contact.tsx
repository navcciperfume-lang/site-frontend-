import { useState } from 'react';
import { motion } from 'framer-motion';
import { Footer } from '../components/layout/Footer';
import { NewsletterAndInstagram } from '../components/sections/NewsletterAndInstagram';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const inputStyle = (hasError?: boolean): React.CSSProperties => ({
  fontFamily: '"Manrope", sans-serif',
  fontSize: 14,
  fontWeight: 400,
  letterSpacing: '0.01em',
  lineHeight: '1em',
  backgroundColor: '#fff',
  borderRadius: 4,
  border: hasError ? '1px solid #c0392b' : '1px solid rgba(23, 23, 19, 0.14)',
  height: 48,
  width: '100%',
  paddingLeft: 20,
  paddingRight: 20,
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
    subject: '',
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
    if (!formData.subject) newErrors.subject = 'Please select a subject.';
    if (!formData.message.trim()) newErrors.message = 'Please enter your message.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    }, 1500);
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
        backgroundColor: '#fafafa',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 1280,
          padding: '120px 32px 0',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Heading Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            textAlign: 'center',
            marginBottom: 64,
            maxWidth: 640,
          }}
        >
          <h1
            style={{
              fontFamily: '"Instrument Serif", serif',
              fontSize: 48,
              fontWeight: 400,
              lineHeight: '1.1em',
              color: '#171713',
              margin: '0 0 20px',
            }}
          >
            Get In Touch
          </h1>
          <p
            style={{
              fontFamily: '"Instrument Sans", sans-serif',
              fontSize: 15,
              letterSpacing: '0.01em',
              lineHeight: '1.7em',
              color: '#655e53',
              margin: 0,
            }}
          >
            We&apos;d love to hear from you. Whether you have a question about an order, a fragrance, or anything else — our team is ready to help.
          </p>
        </motion.section>

        {/* Contact Info Cards */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{
            display: 'flex',
            gap: 24,
            marginBottom: 64,
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          {[
            {
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#987000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M22 7L13.03 12.7a1.94 1.94 0 01-2.06 0L2 7" />
                </svg>
              ),
              label: 'Email Us',
              value: 'hello@navcci.com',
            },
            {
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#987000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              ),
              label: 'Response Time',
              value: 'Within 24 hours',
            },
          ].map((card) => (
            <div
              key={card.label}
              style={{
                backgroundColor: '#efe8de',
                borderRadius: 12,
                padding: '32px 40px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 12,
                minWidth: 220,
                textAlign: 'center',
              }}
            >
              <div style={{ marginBottom: 4 }}>{card.icon}</div>
              <span
                style={{
                  fontFamily: '"Instrument Sans", sans-serif',
                  fontSize: 13,
                  fontWeight: 500,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase' as const,
                  color: '#817767',
                }}
              >
                {card.label}
              </span>
              <span
                style={{
                  fontFamily: '"Instrument Sans", sans-serif',
                  fontSize: 16,
                  fontWeight: 400,
                  color: '#171713',
                }}
              >
                {card.value}
              </span>
            </div>
          ))}
        </motion.section>

        {/* Contact Form */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            width: '100%',
            maxWidth: 560,
            marginBottom: 96,
          }}
        >
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* Name */}
            <div>
              <label style={labelStyle}>Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="Your name"
                disabled={status === 'loading' || status === 'success'}
                style={{
                  ...inputStyle(!!errors.name),
                  opacity: (status === 'loading' || status === 'success') ? 0.6 : 1,
                }}
              />
              {errors.name && (
                <span style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 12, color: '#c0392b', letterSpacing: '0.02em', marginTop: 6, display: 'block' }}>
                  {errors.name}
                </span>
              )}
            </div>

            {/* Email */}
            <div>
              <label style={labelStyle}>Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="you@example.com"
                disabled={status === 'loading' || status === 'success'}
                style={{
                  ...inputStyle(!!errors.email),
                  opacity: (status === 'loading' || status === 'success') ? 0.6 : 1,
                }}
              />
              {errors.email && (
                <span style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 12, color: '#c0392b', letterSpacing: '0.02em', marginTop: 6, display: 'block' }}>
                  {errors.email}
                </span>
              )}
            </div>

            {/* Subject */}
            <div>
              <label style={labelStyle}>Subject</label>
              <select
                value={formData.subject}
                onChange={(e) => handleChange('subject', e.target.value)}
                disabled={status === 'loading' || status === 'success'}
                style={{
                  ...inputStyle(!!errors.subject),
                  appearance: 'none' as const,
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%23817767' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 16px center',
                  paddingRight: 40,
                  opacity: (status === 'loading' || status === 'success') ? 0.6 : 1,
                  cursor: (status === 'loading' || status === 'success') ? 'default' : 'pointer',
                  color: formData.subject ? '#171713' : '#817767',
                }}
              >
                <option value="" disabled>Select a topic</option>
                <option value="general">General Inquiry</option>
                <option value="order">Order Support</option>
                <option value="wholesale">Wholesale</option>
                <option value="press">Press</option>
              </select>
              {errors.subject && (
                <span style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 12, color: '#c0392b', letterSpacing: '0.02em', marginTop: 6, display: 'block' }}>
                  {errors.subject}
                </span>
              )}
            </div>

            {/* Message */}
            <div>
              <label style={labelStyle}>Message</label>
              <textarea
                value={formData.message}
                onChange={(e) => handleChange('message', e.target.value)}
                placeholder="How can we help?"
                rows={5}
                disabled={status === 'loading' || status === 'success'}
                style={{
                  ...inputStyle(!!errors.message),
                  height: 'auto',
                  minHeight: 140,
                  padding: '16px 20px',
                  resize: 'vertical' as const,
                  opacity: (status === 'loading' || status === 'success') ? 0.6 : 1,
                }}
              />
              {errors.message && (
                <span style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 12, color: '#c0392b', letterSpacing: '0.02em', marginTop: 6, display: 'block' }}>
                  {errors.message}
                </span>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={status === 'loading' || status === 'success'}
              style={{
                backgroundColor: '#987000',
                borderRadius: 64,
                height: 48,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                paddingLeft: 32,
                paddingRight: 32,
                border: 'none',
                cursor: (status === 'loading' || status === 'success') ? 'default' : 'pointer',
                marginTop: 8,
                opacity: (status === 'loading' || status === 'success') ? 0.6 : 1,
                alignSelf: 'center',
              }}
            >
              <span
                style={{
                  fontFamily: '"Instrument Sans", sans-serif',
                  fontSize: 14,
                  fontWeight: 500,
                  letterSpacing: '0.03em',
                  lineHeight: '1em',
                  color: '#fafafa',
                  textTransform: 'uppercase' as const,
                }}
              >
                {status === 'loading' ? 'Sending...' : status === 'success' ? 'Sent!' : 'Send Message'}
              </span>
            </button>

            {/* Status messages */}
            {status === 'success' && (
              <span
                style={{
                  fontFamily: '"Instrument Sans", sans-serif',
                  fontSize: 13,
                  color: '#2e7d32',
                  letterSpacing: '0.02em',
                  textAlign: 'center',
                }}
              >
                Thank you! We&apos;ll get back to you within 24 hours.
              </span>
            )}
          </form>
        </motion.section>
      </div>

      <NewsletterAndInstagram />
      <Footer />
    </motion.div>
  );
}
