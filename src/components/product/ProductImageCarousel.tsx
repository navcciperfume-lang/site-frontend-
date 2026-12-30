import { useEffect, useRef, useState } from 'react';

interface ProductImageCarouselProps {
  images: string[];
}

export function ProductImageCarousel({ images }: ProductImageCarouselProps) {
  const galleryRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    let raf = 0;
    const updateActiveIndex = () => {
      raf = 0;
      const slideWidth = gallery.clientWidth;
      if (!slideWidth) return;
      const next = Math.min(images.length - 1, Math.round(gallery.scrollLeft / slideWidth));
      setActiveIndex((prev) => (prev === next ? prev : next));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(updateActiveIndex);
    };

    gallery.addEventListener('scroll', schedule, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      gallery.removeEventListener('scroll', schedule);
    };
  }, [images.length]);

  return (
    <>
      <div ref={galleryRef} className="product-gallery" role="region" aria-label="Product images">
      {images.map((img, i) => (
        <div className="gallery-item" key={img}>
          <img
            src={img}
            alt={`Product image ${i + 1}`}
            draggable={false}
            decoding="async"
            loading={i === 0 ? 'eager' : 'lazy'}
          />
        </div>
      ))}
      </div>
      {images.length > 1 && (
        <div className="product-gallery-progress" aria-label={`Image ${activeIndex + 1} of ${images.length}`}>
          <span
            className="product-gallery-progress-thumb"
            style={{
              width: `${100 / images.length}%`,
              transform: `translateX(${activeIndex * 100}%)`,
            }}
          />
        </div>
      )}
    </>
  );
}
