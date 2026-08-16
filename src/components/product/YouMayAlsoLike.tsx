import { ProductCard } from '../cards/ProductCard';
import type { Product } from '../../types';

interface YouMayAlsoLikeProps {
  products: Product[];
}

export function YouMayAlsoLike({ products }: YouMayAlsoLikeProps) {
  return (
    <div className="you-may-also-like-section">
      <h2 className="you-may-also-like-heading">YOU MAY ALSO LIKE</h2>

      <div className="hide-scrollbar you-may-also-like-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
