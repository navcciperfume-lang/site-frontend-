import { motion } from 'framer-motion';
import { ProductCard } from '../cards/ProductCard';
import type { Product } from '../../types';
import { liftUp, liftUpSubtle, T, viewport } from '../../hooks/useScrollReveal';

interface YouMayAlsoLikeProps {
  products: Product[];
}

export function YouMayAlsoLike({ products }: YouMayAlsoLikeProps) {
  return (
    <div className="you-may-also-like-section" style={{ paddingTop: 24 }}>
      <motion.h2
        className="you-may-also-like-heading"
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={liftUp}
        transition={T.lift}
      >
        YOU MAY ALSO LIKE
      </motion.h2>

      <div className="hide-scrollbar you-may-also-like-grid">
        {products.map((product, i) => (
          <motion.div
            key={product.id}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={liftUpSubtle}
            transition={{ ...T.gentle, delay: i * 0.08 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
