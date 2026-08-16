import { useState, useRef, useEffect, useCallback } from 'react';

interface ProductImageCarouselProps {
  images: string[];
}

export function ProductImageCarousel({ images }: ProductImageCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateActiveIndex = useCallback(() => {
    if (!scrollRef.current) return;
    const { scrollLeft, clientWidth } = scrollRef.current;
    const index = Math.round(scrollLeft / clientWidth);
    setActiveIndex(Math.min(index, images.length - 1));
  }, [images.length]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateActiveIndex, { passive: true });
    return () => el.removeEventListener('scroll', updateActiveIndex);
  }, [updateActiveIndex]);

  const scrollToIndex = (index: number) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTo({
      left: index * scrollRef.current.clientWidth,
      behavior: 'smooth',
    });
  };

  return (
    <div
      style={{
        display: 'flex',
        overflow: 'hidden',
        width: '100%',
        position: 'relative',
      }}
    >
      {/* Image scroll container */}
      <div
        ref={scrollRef}
        style={{
          display: 'flex',
          flexDirection: 'row',
          overflowX: 'auto',
          overflowY: 'hidden',
          scrollbarWidth: 'none',
          scrollSnapType: 'x mandatory',
          width: '100%',
          scrollBehavior: 'smooth',
        }}
      >
        {images.map((img, index) => (
          <div
            key={index}
            style={{
              scrollSnapAlign: 'center',
              scrollSnapStop: 'always',
              flex: '0 0 100%',
              width: '100%',
            }}
          >
            <div
              style={{
                width: '100%',
                position: 'relative',
              }}
            >
              <img
                src={img}
                alt={`Product image ${index + 1}`}
                style={{
                  display: 'block',
                  width: '100%',
                  height: 'auto',
                  aspectRatio: '0.76947',
                  objectPosition: 'center',
                  objectFit: 'cover',
                }}
                loading="lazy"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Dot indicators */}
      {images.length > 1 && (
        <div
          style={{
            position: 'absolute',
            bottom: 16,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: 8,
            zIndex: 2,
          }}
        >
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToIndex(index)}
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                backgroundColor: index === activeIndex ? '#171713' : 'rgba(23, 23, 19, 0.25)',
                transition: 'background-color 0.2s ease',
              }}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
      )}

      <style>{`
        div::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
