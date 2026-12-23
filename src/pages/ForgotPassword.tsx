import { Link } from 'react-router-dom';
import { Footer } from '../components/layout/Footer';
import { InnerPageNavigation } from '../components/layout/InnerPageNavigation';
import { NewsletterAndInstagram } from '../components/sections/NewsletterAndInstagram';
import { SEO } from '../components/ui/SEO';

export function ForgotPassword() {
  return (
    <div style={{ minHeight: '100vh', width: '100%', backgroundColor: 'var(--page-bg)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <SEO title="Forgot Password" description="Get help accessing your NAVCCI account." />
      <InnerPageNavigation title="FORGOT PASSWORD" backTo="/login" />
      <main style={{ width: '100%', maxWidth: 520, padding: '72px 20px 100px', boxSizing: 'border-box', textAlign: 'center', flex: 1 }}>
        <h1 style={{ fontFamily: '"Instrument Serif", serif', fontSize: 42, fontWeight: 400, color: 'var(--page-text-primary)', margin: '0 0 16px' }}>
          Need help signing in?
        </h1>
        <p style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 15, lineHeight: 1.7, color: 'var(--page-text-secondary)', margin: '0 auto 28px', maxWidth: 420 }}>
          Contact NAVCCI support and include the email address used for your account. We will help you regain access securely.
        </p>
        <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: 48, padding: '0 28px', borderRadius: 64, backgroundColor: '#1a1a1a', color: '#f4f1ea', fontFamily: '"Instrument Sans", sans-serif', fontSize: 12, fontWeight: 500, letterSpacing: '0.04em', textDecoration: 'none', textTransform: 'uppercase' }}>
          Contact Support
        </Link>
      </main>
      <NewsletterAndInstagram />
      <Footer />
    </div>
  );
}
