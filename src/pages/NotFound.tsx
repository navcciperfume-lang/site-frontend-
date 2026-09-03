import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Footer } from '../components/layout/Footer';

export function NotFound() {
  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#f4f1ea',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: '"Instrument Sans", sans-serif',
        padding: 24,
        textAlign: 'center',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1
          style={{
            fontFamily: '"Instrument Serif", serif',
            fontSize: 72,
            fontWeight: 400,
            color: '#1a1a1a',
            margin: '0 0 8px',
          }}
        >
          404
        </h1>
        <p
          style={{
            fontSize: 16,
            color: '#655e53',
            margin: '0 0 32px',
          }}
        >
          The page you're looking for doesn't exist.
        </p>
        <Link
          to="/"
          style={{
            display: 'inline-block',
            backgroundColor: '#1a1a1a',
            color: '#f4f1ea',
            padding: '12px 32px',
            fontFamily: '"Instrument Sans", sans-serif',
            fontSize: 13,
            fontWeight: 500,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            textDecoration: 'none',
          }}
        >
          Back to Home
        </Link>
      </motion.div>
      <div style={{ marginTop: 'auto' }}>
        <Footer />
      </div>
    </div>
  );
}
