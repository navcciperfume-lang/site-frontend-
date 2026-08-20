import { EmailSignup } from './EmailSignup';
import { InstagramSection } from './InstagramSection';

export function NewsletterAndInstagram() {
  return (
    <section className="ni-section">
      <EmailSignup />
      <InstagramSection />
      <style>{`
        .ni-section {
          width: 100%;
          margin-bottom: 8px;
        }
        .home-container .ni-section {
          margin-bottom: -40px;
        }
      `}</style>
    </section>
  );
}