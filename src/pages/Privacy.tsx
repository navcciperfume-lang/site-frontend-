import { motion } from 'framer-motion';
import { Footer } from '../components/layout/Footer';
import { NewsletterAndInstagram } from '../components/sections/NewsletterAndInstagram';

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
  color: '#171713',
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

export function Privacy() {
  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#fafafa',
        paddingTop: 120,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <motion.div
        {...sectionAnim}
        style={{
          maxWidth: 800,
          width: '100%',
          padding: '0 24px 80px',
        }}
      >
        <h1
          style={{
            fontFamily: '"Instrument Serif", serif',
            fontSize: 48,
            fontWeight: 400,
            lineHeight: '1em',
            color: '#171713',
            margin: '0 0 16px',
          }}
        >
          Privacy Policy
        </h1>

        <p
          style={{
            fontFamily: '"Instrument Sans", sans-serif',
            fontSize: 13,
            color: '#817767',
            marginBottom: 48,
          }}
        >
          Last updated: January 2026
        </p>

        <motion.div {...sectionAnim} style={sectionStyle}>
          <h2 style={headingStyle}>1. Information We Collect</h2>
          <p style={bodyStyle}>
            We collect information you provide directly to us, such as when you create an account, make a purchase, subscribe to our newsletter, or contact us. This may include your name, email address, shipping address, payment information, and communication preferences.
          </p>
          <p style={{ ...bodyStyle, marginTop: 12 }}>
            We automatically collect certain information about your device and usage, including your IP address, browser type, operating system, referring URLs, pages viewed, and the dates and times of your visits. We also use cookies and similar tracking technologies to enhance your experience.
          </p>
        </motion.div>

        <motion.div {...sectionAnim} style={sectionStyle}>
          <h2 style={headingStyle}>2. How We Use Your Information</h2>
          <p style={bodyStyle}>
            We use the information we collect to process transactions, send order confirmations and updates, respond to your comments and questions, provide customer support, send promotional communications (with your consent), improve our website and services, and detect and prevent fraud.
          </p>
        </motion.div>

        <motion.div {...sectionAnim} style={sectionStyle}>
          <h2 style={headingStyle}>3. Sharing Your Information</h2>
          <p style={bodyStyle}>
            We do not sell your personal information. We may share your data with trusted third-party service providers who assist us in operating our website, conducting our business, or servicing you, provided those parties agree to keep this information confidential. We may also release your information when we believe release is appropriate to comply with the law, enforce our site policies, or protect ours or others rights, property, or safety.
          </p>
        </motion.div>

        <motion.div {...sectionAnim} style={sectionStyle}>
          <h2 style={headingStyle}>4. Cookies and Tracking</h2>
          <p style={bodyStyle}>
            Our site uses cookies to distinguish you from other users. Cookies help us provide you with a better experience and allow certain features of our site to function properly. You can set your browser to refuse all or some cookies, but this may affect your ability to access certain parts of our website. We may also use analytics tools to help us understand how visitors interact with our site.
          </p>
        </motion.div>

        <motion.div {...sectionAnim} style={sectionStyle}>
          <h2 style={headingStyle}>5. Data Security</h2>
          <p style={bodyStyle}>
            We implement a variety of commercially reasonable security measures to maintain the safety of your personal information. Your personal data is stored in secured networks and is only accessible by a limited number of authorized personnel who have special access rights. However, no method of transmission over the Internet or electronic storage is completely secure, and we cannot guarantee absolute security.
          </p>
        </motion.div>

        <motion.div {...sectionAnim} style={sectionStyle}>
          <h2 style={headingStyle}>6. Your Rights</h2>
          <p style={bodyStyle}>
            Depending on your location, you may have certain rights regarding your personal information, including the right to access, correct, delete, or port your data. You may also opt out of receiving promotional communications from us at any time by following the unsubscribe instructions in our emails or contacting us directly. We will respond to your request within a reasonable timeframe.
          </p>
        </motion.div>

        <motion.div {...sectionAnim} style={sectionStyle}>
          <h2 style={headingStyle}>7. Changes to This Policy</h2>
          <p style={bodyStyle}>
            We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date. We encourage you to review this policy periodically. Your continued use of the site after any changes constitutes your acceptance of the new policy.
          </p>
        </motion.div>

        <motion.div {...sectionAnim} style={sectionStyle}>
          <h2 style={headingStyle}>8. Contact Us</h2>
          <p style={bodyStyle}>
            If you have any questions about this privacy policy or our practices, please contact us at{' '}
            <span style={{ color: '#987000' }}>privacy@navcci.com</span>.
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
