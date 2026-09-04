import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useSiteConfig } from '../../hooks/useSiteConfig';
import { useProducts } from '../../hooks/useProducts';
import { liftUp, liftUpSubtle, T, viewport } from '../../hooks/useScrollReveal';

export function Categories() {
  const config = useSiteConfig();
  const { products, loading } = useProducts();

  if (loading || products.length === 0) return null;

  const categoryData = config.categories.map((cat) => {
    const categoryProducts = products
      .filter((p) => p.category.toUpperCase() === cat.name.toUpperCase() || p.category.toUpperCase() === 'UNISEX')
      .map((p) => ({ name: p.name, slug: p.slug }));
    return { ...cat, products: categoryProducts };
  });

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={liftUp}
      transition={T.lift}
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
            color: 'var(--page-text-primary)',
            textTransform: 'uppercase',
            margin: 0,
            transition: 'color var(--theme-transition)',
          }}
        >
          CATEGORIES
        </h2>
      </div>

      {/* Horizontal editorial cards */}
      <div className="cat-cards">
        {categoryData.map((cat, i) => (
          <motion.div
            key={cat.slug}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={liftUpSubtle}
            transition={{ ...T.gentle, delay: i * 0.1 }}
            className="cat-card"
          >
            {/* Image — left side */}
            <Link to={cat.href} className="cat-card-img">
              <img src={cat.image} alt={cat.name} loading="lazy" draggable={false} />
            </Link>

            {/* Text — right side */}
            <div className="cat-card-text">
              <Link to={cat.href} className="cat-card-name">{cat.name}</Link>
              <div className="cat-card-products">
                {cat.products.map((p) => (
                  <Link key={p.slug} to={`/product/${p.slug}`} className="cat-card-product">
                    {p.name}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* VIEW ALL FRAGRANCES link — underline shrinks right-to-left on hover */}
      <Link
        to="/shop"
        className="cat-view-all-link"
      >
        <span
          style={{
            fontFamily: '"Instrument Sans", sans-serif',
            fontSize: 13,
            fontWeight: 500,
            letterSpacing: '0.14em',
            lineHeight: '1em',
            color: 'var(--page-text-primary)',
            backgroundColor: 'transparent',
            whiteSpace: 'nowrap',
            transition: 'color var(--theme-transition)',
          }}
        >
          VIEW ALL FRAGRANCES
        </span>
      </Link>

      <style>{`
        .cat-view-all-link {
          display: inline-flex;
          align-items: center;
          position: relative;
          text-decoration: none;
          padding: 0 0 2px;
          border-bottom: 1px solid var(--page-text-primary);
          transition: border-color var(--theme-transition);
        }
        .cat-view-all-link::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          width: 100%;
          height: 1px;
          background-color: var(--page-text-primary, #1a1a1a);
          transform-origin: left;
          transform: scaleX(1);
          transition: transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        .cat-view-all-link:hover::after {
          transform: scaleX(0);
        }
        .cat-cards {
          display: flex;
          flex-direction: row;
          gap: 12px;
          width: 100%;
          max-width: 1200px;
        }
        .cat-card {
          display: flex;
          flex-direction: row;
          flex: 1;
          min-width: 0;
          width: 100%;
          height: 320px;
          background-color: #efe8de;
          text-decoration: none;
          color: inherit;
          overflow: hidden;
        }
        .cat-card-img {
          width: 45%;
          height: 100%;
          flex-shrink: 0;
          overflow: hidden;
          display: block;
        }
        .cat-card-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }
        .cat-card:hover .cat-card-img img {
          transform: scale(1.04);
        }
        .cat-card-text {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 16px;
          padding: 40px 48px;
        }
        .cat-card-name {
          font-family: "Instrument Serif", serif;
          font-size: 48px;
          font-weight: 400;
          line-height: 1em;
          color: #1a1a1a;
          text-decoration: none;
          margin: 0;
        }
        .cat-card-name:hover {
          color: #817767;
        }
        .cat-card-products {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .cat-card-product {
          font-family: "Instrument Sans", sans-serif;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.04em;
          line-height: 1.4em;
          color: #817767;
          text-decoration: none;
          text-transform: uppercase;
          transition: color 0.3s ease;
          position: relative;
          display: inline-block;
          width: fit-content;
        }
        .cat-card-product::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          width: 100%;
          height: 1px;
          background-color: #1a1a1a;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        .cat-card-product:hover {
          color: #1a1a1a;
        }
        .cat-card-product:hover::after {
          transform: scaleX(1);
        }
        @media (max-width: 809.98px) {
          .cat-cards {
            flex-direction: column;
          }
          .cat-card {
            height: 260px;
          }
          .cat-card-text {
            padding: 28px 32px;
            gap: 12px;
          }
          .cat-card-name {
            font-size: 44px;
          }
          .cat-card-product {
            font-size: 12px;
          }
        }
        @media (max-width: 540px) {
          .cat-card {
            height: 200px;
          }
          .cat-card-text {
            padding: 20px 20px;
            gap: 10px;
          }
          .cat-card-name {
            font-size: 34px;
          }
          .cat-card-product {
            font-size: 11px;
          }
        }
      `}</style>
    </motion.section>
  );
}
