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

export function Refund() {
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
          Refund Policy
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
          <h2 style={headingStyle}>1. Eligibility for Returns</h2>
          <p style={bodyStyle}>
            We want you to love your fragrance. If you are not completely satisfied with your purchase, you may be eligible for a return within 30 days of delivery. To be eligible, the product must be unused, in its original packaging, and in the same condition that you received it. Opened or partially used products may be eligible under our satisfaction guarantee.
          </p>
        </motion.div>

        <motion.div {...sectionAnim} style={sectionStyle}>
          <h2 style={headingStyle}>2. Return Process</h2>
          <p style={bodyStyle}>
            To initiate a return, please contact our customer care team with your order number and reason for return. We will provide you with a return authorization and shipping instructions. Please do not send products back without first obtaining a return authorization, as this may delay processing. Return shipping costs are the responsibility of the customer unless the item was damaged or defective.
          </p>
        </motion.div>

        <motion.div {...sectionAnim} style={sectionStyle}>
          <h2 style={headingStyle}>3. Refund Processing</h2>
          <p style={bodyStyle}>
            Once your return is received and inspected, we will send you an email to notify you that we have received your returned item. If approved, your refund will be processed and a credit will automatically be applied to your original method of payment within 5-10 business days. Please note that shipping costs are non-refundable.
          </p>
        </motion.div>

        <motion.div {...sectionAnim} style={sectionStyle}>
          <h2 style={headingStyle}>4. Exchanges</h2>
          <p style={bodyStyle}>
            We offer exchanges for products of equal or lesser value within 30 days of purchase. If you would like to exchange for a different fragrance, please contact us to arrange the exchange. If the replacement product is of lesser value, the difference will be refunded to your original payment method. If it is of greater value, you will be charged the difference.
          </p>
        </motion.div>

        <motion.div {...sectionAnim} style={sectionStyle}>
          <h2 style={headingStyle}>5. Damaged or Defective Products</h2>
          <p style={bodyStyle}>
            If you receive a damaged or defective product, please contact us immediately with photographs of the damage. We will arrange for a replacement or full refund at no additional cost to you. Damaged items must be reported within 7 days of delivery for expedited resolution.
          </p>
        </motion.div>

        <motion.div {...sectionAnim} style={sectionStyle}>
          <h2 style={headingStyle}>6. Non-Refundable Items</h2>
          <p style={bodyStyle}>
            Gift cards, sample sets, and promotional items purchased at a discount are considered final sale and cannot be returned or refunded. Personalized or custom-engraved products are also non-refundable unless they arrive damaged or defective.
          </p>
        </motion.div>

        <motion.div {...sectionAnim} style={sectionStyle}>
          <h2 style={headingStyle}>7. Contact for Returns</h2>
          <p style={bodyStyle}>
            For any questions about returns or refunds, please reach out to our customer care team at{' '}
            <span style={{ color: '#987000' }}>support@navcci.com</span>. We are committed to ensuring your satisfaction and will do our best to resolve any concerns promptly.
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
