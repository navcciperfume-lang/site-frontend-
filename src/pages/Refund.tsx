import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Footer } from '../components/layout/Footer';
import { InnerPageNavigation } from '../components/layout/InnerPageNavigation';
import { NewsletterAndInstagram } from '../components/sections/NewsletterAndInstagram';
import { API_CONFIG } from '../config';
import { fetchWithTimeout } from '../services/http';

const WP_API = `${API_CONFIG.baseUrl}/wp-json/navcci/v1`;

const sectionAnim = {
  initial: { opacity: 0, y: 20 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true } as const,
  transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as const },
};

const headingStyle: React.CSSProperties = {
  fontFamily: '"Instrument Sans", sans-serif',
  fontSize: 16,
  fontWeight: 600,
  color: 'var(--page-text-primary)',
  marginBottom: 12,
};

const bodyStyle: React.CSSProperties = {
  fontFamily: '"Instrument Sans", sans-serif',
  fontSize: 14,
  color: '#655e53',
  lineHeight: 1.7,
  margin: 0,
};

const sectionStyle: React.CSSProperties = {
  marginBottom: 40,
};

interface PolicySection {
  heading: string;
  body: string;
}

const DEFAULT_SECTIONS: PolicySection[] = [
  { heading: '1. Eligibility for Returns', body: 'We want you to love your fragrance. If you are not completely satisfied with your purchase, you may be eligible for a return within 30 days of delivery.' },
  { heading: '2. Return Process', body: 'To initiate a return, please contact our customer care team with your order number and reason for return.' },
  { heading: '3. Refund Processing', body: 'Once your return is received and inspected, your refund will be processed within 5-10 business days.' },
  { heading: '4. Exchanges', body: 'We offer exchanges for products of equal or lesser value within 30 days of purchase.' },
  { heading: '5. Damaged or Defective Products', body: 'If you receive a damaged or defective product, please contact us immediately with photographs of the damage.' },
  { heading: '6. Non-Refundable Items', body: 'Gift cards, sample sets, and promotional items purchased at a discount are considered final sale.' },
  { heading: '7. Contact for Returns', body: 'For any questions about returns or refunds, please reach out to our customer care team.' },
];

export function Refund() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('Refund Policy');
  const [lastUpdated, setLastUpdated] = useState('January 2026');
  const [sections, setSections] = useState<PolicySection[]>(DEFAULT_SECTIONS);
  const [email, setEmail] = useState('support@navcci.com');

  useEffect(() => {
    fetchWithTimeout(`${WP_API}/refund`)
      .then(r => r.ok ? r.json() : null)
      .then(d => {
        if (d) {
          if (d.title) setTitle(d.title);
          if (d.lastUpdated) setLastUpdated(d.lastUpdated);
          if (d.sections?.length > 0) setSections(d.sections);
          if (d.contactEmail) setEmail(d.contactEmail);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--page-bg)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        transition: 'background-color var(--theme-transition)',
      }}
    >
      <InnerPageNavigation title={title} backTo="/" />

      <motion.div
        {...sectionAnim}
        style={{
          maxWidth: 800,
          width: '100%',
          padding: '48px 24px 80px',
        }}
      >

        <p
          style={{
            fontFamily: '"Instrument Sans", sans-serif',
            fontSize: 13,
            color: 'var(--page-text-secondary)',
            marginBottom: 48,
          }}
        >
          Last updated: {lastUpdated}
        </p>

        {sections.map((section) => (
          <motion.div key={section.heading} {...sectionAnim} style={sectionStyle}>
            <h2 style={headingStyle}>{section.heading}</h2>
            <p style={bodyStyle}>{section.body}</p>
          </motion.div>
        ))}

        <motion.div {...sectionAnim} style={sectionStyle}>
          <h2 style={headingStyle}>Contact</h2>
          <p style={bodyStyle}>
            For any questions, please reach out to our customer care team at{' '}
            <span style={{ color: '#987000' }}>{email}</span>.
          </p>
        </motion.div>

        <motion.p
          {...sectionAnim}
          style={{
            fontFamily: '"Instrument Sans", sans-serif',
            fontSize: 12,
            color: '#987000',
            backgroundColor: '#efe8de',
            padding: '16px 20px',
            borderRadius: 4,
            lineHeight: 1.6,
            marginTop: 48,
          }}
        >
          This is a placeholder policy. Please consult legal counsel for final policy text.
        </motion.p>
      </motion.div>

      <NewsletterAndInstagram />
      <Footer />
    </div>
  );
}
