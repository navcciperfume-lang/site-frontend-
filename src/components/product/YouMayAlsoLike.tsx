import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { ProductCard } from '../cards/ProductCard';
import type { Product } from '../../types';
import { liftUp, liftUpSubtle, T } from '../../hooks/useScrollReveal';

interface YouMayAlsoLikeProps {
  products: Product[];
}

export function YouMayAlsoLike({ products }: YouMayAlsoLikeProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  return (
    <div ref={sectionRef} className="you-may-also-like-section" style={{ paddingTop: 24 }}>
      <motion.h2
        className="you-may-also-like-heading"
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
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
            animate={isInView ? 'visible' : 'hidden'}
            variants={liftUpSubtle}
            transition={{ ...T.gentle, delay: i * 0.08 }}
          >
            <ProductCard product={product} variant="shop-now" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
