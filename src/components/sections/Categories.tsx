import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useSiteConfig } from '../../hooks/useSiteConfig';

export function Categories() {
  const config = useSiteConfig();

  return (
    <motion.section
      initial={{ opacity: 0.001 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, type: 'spring', bounce: 0.2 }}
      style={{
        height: 'min-content',
        overflow: 'clip',
        flexFlow: 'column',
        alignItems: 'center',
        gap: 16,
        width: '100%',
        padding: '16px 8px',
        display: 'flex',
        position: 'relative',
      }}
    >
      {/* Section label */}
      <div
        style={{
          height: 'min-content',
          flexFlow: 'row',
          justifyContent: 'center',
          gap: 6,
          width: '100%',
          display: 'flex',
          position: 'relative',
        }}
      >
        <h2
          style={{
            fontFamily: '"Instrument Sans", sans-serif',
            fontSize: 18,
            fontWeight: 500,
            letterSpacing: '0.14em',
            lineHeight: '1em',
            color: '#171713',
            textTransform: 'uppercase',
            margin: 0,
          }}
        >
          CATEGORIES
        </h2>
      </div>

      {/* Category cards container */}
      <div
        style={{
          height: 'min-content',
          overflow: 'clip',
          flexFlow: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 8,
          width: '100%',
          padding: 0,
          display: 'flex',
          position: 'relative',
        }}
      >
        {config.categories.map((cat) => (
          <a
            key={cat.slug}
            href={cat.href}
            style={{
              background: 'transparent',
              borderBottomLeftRadius: 20,
              borderBottomRightRadius: 20,
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              flexFlow: 'column',
              gap: 0,
              width: 212,
              height: 323,
              padding: 0,
              display: 'flex',
              position: 'relative',
              textDecoration: 'none',
              color: 'inherit',
              flexShrink: 0,
              overflow: 'clip',
            }}
          >
            {/* Inner card with background */}
            <div
              style={{
                backgroundColor: 'rgb(239, 231, 223)',
                borderBottomLeftRadius: 16,
                borderBottomRightRadius: 16,
                borderTopLeftRadius: 16,
                borderTopRightRadius: 16,
                flexFlow: 'column',
                gap: 0,
                width: '100%',
                height: '100%',
                padding: '0 0 12px',
                display: 'flex',
                position: 'relative',
                overflow: 'clip',
              }}
            >
              {/* Image container */}
              <div
                style={{
                  flex: '1 0 0',
                  overflow: 'clip',
                  width: '100%',
                  position: 'relative',
                }}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  style={{
                    display: 'block',
                    width: '100%',
                    height: '100%',
                    borderRadius: 'inherit',
                    objectPosition: 'center',
                    objectFit: 'cover',
                  }}
                  loading="lazy"
                />
              </div>

              {/* Text overlay */}
              <div
                style={{
                  flex: 'none',
                  width: '100%',
                  height: 'auto',
                  position: 'relative',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  padding: '8px 8px 0',
                }}
              >
                <p
                  style={{
                    fontFamily: '"Instrument Serif", serif',
                    fontSize: 32,
                    fontWeight: 400,
                    lineHeight: '1em',
                    textAlign: 'center',
                    color: '#171713',
                    margin: 0,
                  }}
                >
                  {cat.name}
                </p>
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* VIEW ALL FRAGRANCES link */}
      <Link
        to="/shop"
        style={{
          borderBottom: '1px solid #171713',
          backgroundColor: 'transparent',
          height: 'min-content',
          flexFlow: 'row',
          alignItems: 'center',
          gap: 4,
          width: 'min-content',
          padding: '0 0 2px',
          display: 'flex',
          position: 'relative',
          textDecoration: 'none',
        }}
      >
        <span
          style={{
            fontFamily: '"Instrument Sans", sans-serif',
            fontSize: 13,
            fontWeight: 500,
            letterSpacing: '0.14em',
            lineHeight: '1em',
            color: '#171713',
            backgroundColor: 'transparent',
            whiteSpace: 'nowrap',
          }}
        >
          VIEW ALL FRAGRANCES
        </span>
      </Link>
    </motion.section>
  );
}
