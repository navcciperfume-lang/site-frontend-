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
  { heading: '1. Information We Collect', body: 'We collect information you provide directly to us, such as when you create an account, make a purchase, subscribe to our newsletter, or contact us.' },
  { heading: '2. How We Use Your Information', body: 'We use the information we collect to process transactions, send order confirmations and updates, respond to your comments and questions, provide customer support.' },
  { heading: '3. Sharing Your Information', body: 'We do not sell your personal information. We may share your data with trusted third-party service providers who assist us in operating our website.' },
  { heading: '4. Cookies and Tracking', body: 'Our site uses cookies to distinguish you from other users. Cookies help us provide you with a better experience.' },
  { heading: '5. Data Security', body: 'We implement a variety of commercially reasonable security measures to maintain the safety of your personal information.' },
  { heading: '6. Your Rights', body: 'Depending on your location, you may have certain rights regarding your personal information, including the right to access, correct, delete, or port your data.' },
  { heading: '7. Changes to This Policy', body: 'We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page.' },
  { heading: '8. Contact Us', body: 'If you have any questions about this privacy policy or our practices, please contact us.' },
];

export function Privacy() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('Privacy Policy');
  const [lastUpdated, setLastUpdated] = useState('January 2026');
  const [sections, setSections] = useState<PolicySection[]>(DEFAULT_SECTIONS);
  const [email, setEmail] = useState('privacy@navcci.com');

  useEffect(() => {
    fetchWithTimeout(`${WP_API}/privacy`)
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

        {sections.map((section, i) => (
          <motion.div key={section.heading} {...sectionAnim} style={sectionStyle}>
            <h2 style={headingStyle}>{section.heading}</h2>
            <p style={bodyStyle}>{section.body}</p>
          </motion.div>
        ))}

        <motion.div {...sectionAnim} style={sectionStyle}>
          <h2 style={headingStyle}>Contact</h2>
          <p style={bodyStyle}>
            If you have any questions, please contact us at{' '}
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
