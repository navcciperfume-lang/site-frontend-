import type { Category } from '../../types';
import { Link } from 'react-router-dom';

interface CategoryCardProps {
  category: Category;
  className?: string;
}

export function CategoryCard({ category, className = '' }: CategoryCardProps) {
  return (
    <Link
      to={category.href}
      className={`block overflow-hidden ${className}`}
      style={{
        borderRadius: '16px',
        aspectRatio: '4/5',
        backgroundColor: '#f4f1ea',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <img
        src={category.image}
        alt={category.name}
        className="w-full h-full object-cover"
        style={{ borderRadius: '16px' }}
        loading="lazy"
      />
      {/* Overlay */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center"
        style={{
          background: 'rgba(23,23,19,0.35)',
          transition: 'background 0.3s',
        }}
      >
        <span
          style={{
            fontFamily: '"Instrument Serif", serif',
            fontSize: 'clamp(24px, 3vw, 36px)',
            fontWeight: 400,
            lineHeight: '1em',
            color: '#fff',
            textAlign: 'center',
            marginBottom: '16px',
          }}
        >
          {category.name}
        </span>
        <span
          style={{
            fontFamily: '"Instrument Sans", sans-serif',
            fontSize: '11px',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            padding: '10px 24px',
            border: '1px solid rgba(255,255,255,0.6)',
            borderRadius: '31px',
            color: '#fff',
          }}
        >
          Shop Now
        </span>
      </div>
    </Link>
  );
}
