import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useProducts } from '../../hooks/useProducts';
import { ProductCard } from '../cards/ProductCard';
import { liftUp, T, viewport } from '../../hooks/useScrollReveal';

export function Bestsellers() {
  const products = useProducts();
  const displayProducts = products.slice(0, 4);

  return (
    <section
      id="bestsellers"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: 'min-content',
        overflow: 'clip',
        flex: 'none',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 16,
        width: '100%',
        padding: '0 0 8px',
        position: 'relative',
      }}
    >
      {/* Section label */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={liftUp}
        transition={T.lift}
        style={{
          display: 'flex',
          flexDirection: 'row',
          height: 'min-content',
          overflow: 'clip',
          flex: 'none',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 16,
          width: '100%',
          padding: '16px 20px 0',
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
          BESTSELLERS
        </h2>
      </motion.div>

      {/* Product grid */}
      <div
        className="bestseller-grid"
        style={{
          display: 'flex',
          flexDirection: 'row',
          height: 'min-content',
          overflow: 'clip',
          flex: 'none',
          justifyContent: 'center',
          alignItems: 'stretch',
          gap: 16,
          width: '100%',
          padding: '8px 16px 16px',
          position: 'relative',
        }}
      >
        {displayProducts.map((product, i) => (
          <motion.div
            key={product.id}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={liftUp}
            transition={{ ...T.gentle, delay: i * 0.08 }}
            style={{ flex: '1 1 0', minWidth: 0 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>

      {/* VIEW ALL FRAGRANCES - only visible on mobile */}
      <Link
        to="/shop"
        className="view-all-link"
        style={{
          height: 'min-content',
          display: 'flex',
          flexDirection: 'row',
          flex: 'none',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 4,
          width: 'min-content',
          padding: '0 0 2px',
          borderBottom: '1px solid #171713',
          position: 'relative',
          alignSelf: 'flex-end',
          textDecoration: 'none',
        }}
      >
        <span
          style={{
            fontFamily: '"Instrument Sans", sans-serif',
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.14em',
            lineHeight: '1em',
            color: '#171713',
          }}
        >
          VIEW ALL FRAGRANCES
        </span>
      </Link>

      <style>{`
        @media (max-width: 809.98px) {
          .bestseller-grid {
            display: grid !important;
            grid-template-rows: repeat(2, minmax(0, 1fr));
            grid-template-columns: repeat(2, minmax(50px, 1fr));
            grid-auto-rows: minmax(0, 1fr);
            gap: 8px !important;
            align-items: unset;
            align-content: unset;
            padding: 8px 0 16px !important;
          }
          .view-all-link {
            display: flex !important;
            align-self: center !important;
            white-space: nowrap !important;
          }
        }
        @media (min-width: 810px) {
          .view-all-link {
            display: flex !important;
            align-self: center !important;
            white-space: nowrap !important;
          }
        }
      `}</style>
    </section>
  );
}
