import { useState, useRef, useEffect, useCallback } from 'react';

interface ProductImageCarouselProps {
  images: string[];
}

const ChevronLeft = () => (
  <svg viewBox="0 0 24 24" fill="none" style={{ width: 18, height: 18 }}>
    <path d="M15 5L8 12L15 19" stroke="currentColor" strokeWidth="2" strokeLinecap="butt" strokeLinejoin="miter" />
  </svg>
);

const ChevronRight = () => (
  <svg viewBox="0 0 24 24" fill="none" style={{ width: 18, height: 18 }}>
    <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="butt" strokeLinejoin="miter" />
  </svg>
);

export function ProductImageCarousel({ images }: ProductImageCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  // Desktop carousel index is tracked separately from the mobile scroll track
  const [slide, setSlide] = useState(0);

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

  const hasMultiple = images.length > 1;
  const go = (dir: number) =>
    setSlide((i) => (i + dir + images.length) % images.length);

  return (
    <div className="product-gallery">
      {/* Desktop: one image at a time, toggles sitting outside the frame */}
      <div className="gallery-static hidden-mobile">
        {hasMultiple && (
          <button
            type="button"
            className="gallery-arrow"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => go(-1)}
            aria-label="Previous image"
          >
            <ChevronLeft />
          </button>
        )}

        <img className="gallery-main" src={images[slide]} alt="" draggable={false} />

        {hasMultiple && (
          <button
            type="button"
            className="gallery-arrow"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => go(1)}
            aria-label="Next image"
          >
            <ChevronRight />
          </button>
        )}
      </div>

      {/* Mobile: swipeable */}
      <div className="gallery-swipe hidden-desktop">
        <div ref={scrollRef} className="gallery-track">
          {images.map((img, index) => (
            <div key={img} className="gallery-slide">
              <img src={img} alt={`${index + 1}`} draggable={false} loading="lazy" />
            </div>
          ))}
        </div>

        {hasMultiple && (
          <div className="gallery-dots">
            {images.map((img, index) => (
              <button
                key={img}
                onClick={() => scrollToIndex(index)}
                style={{
                  backgroundColor: index === activeIndex ? '#171713' : 'rgba(23, 23, 19, 0.25)',
                }}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
