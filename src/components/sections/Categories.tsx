import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useSiteConfig } from '../../hooks/useSiteConfig';
import { useProducts } from '../../hooks/useProducts';
import { liftUp, liftUpSubtle, T, viewport } from '../../hooks/useScrollReveal';

export function Categories() {
  const config = useSiteConfig();
  const { products } = useProducts();

  const categoryData = config.categories.map((cat) => {
    const categoryProducts = products
      .filter((p) => p.category.toUpperCase() === cat.name.toUpperCase())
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
            color: '#171713',
            textTransform: 'uppercase',
            margin: 0,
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

      <style>{`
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
          color: #171713;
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
        }
        .cat-card:hover .cat-card-product {
          color: #171713;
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
