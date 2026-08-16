import { motion } from 'framer-motion';

const spottedProducts = [
  { id: 'spotted-1', name: 'LOVE DROP', category: 'FOR HIM', salePrice: 120, originalPrice: 200, image: '/images/love-drop.png' },
  { id: 'spotted-2', name: 'TEEN HUG', category: 'FOR HER', salePrice: 120, originalPrice: 200, image: '/images/teen-hug.png' },
  { id: 'spotted-3', name: 'MUSKY FOREST', category: 'FOR HIM', salePrice: 120, originalPrice: 200, image: '/images/musky-forest.png' },
  { id: 'spotted-4', name: 'XOOM LADY', category: 'FOR HER', salePrice: 120, originalPrice: 200, image: '/images/xoom-lady.png' },
];

export function SpottedOnStars() {
  return (
    <motion.section
      initial={{ opacity: 0.001 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, type: 'spring', bounce: 0.2 }}
      style={{
        height: 'min-content',
        overflow: 'clip',
        flexFlow: 'column',
        alignItems: 'center',
        gap: 16,
        width: '100%',
        padding: 24,
        display: 'flex',
        position: 'relative',
      }}
    >
      {/* Section label */}
      <div className="flex w-full justify-center items-center gap-4">
        <h2 className="font-instrument-sans text-lg font-medium tracking-[0.14em] leading-none text-nav-dark uppercase m-0">
          Spotted On The Stars
        </h2>
      </div>

      {/* Subtitle */}
      <span className="font-instrument-sans text-[13px] tracking-[0.14em] leading-[1.5em] text-center text-nav-warm uppercase">
        CHECK WHAT THE STARS ARE TALKING ABOUT OUR FRAGRANCES.
      </span>

      {/* Scrollable cards */}
      <div className="hide-scrollbar h-min overflow-auto flex-none flex-row items-center justify-center gap-4 w-full p-0 flex">
        {spottedProducts.map((product) => (
          <div
            key={product.id}
            className="h-[450px] w-min gap-4 p-0 shrink-0 flex flex-col"
          >
            {/* Video area */}
            <div className="w-[270px] flex-[1_0_0] h-px bg-white rounded-[24px] overflow-hidden relative p-0 gap-1.5 flex flex-col">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              >
                <source src="https://framerusercontent.com/assets/mLRh8urVB7NFwkLvOTnFqAQjjog.mp4" type="video/mp4" />
              </video>
            </div>

            {/* Product detail card */}
            <div className="w-[270px] gap-4 p-1 flex flex-col items-center">
              <div className="flex gap-4 items-center justify-center w-[270px] p-0">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-[68px] h-auto aspect-square rounded object-cover shrink-0"
                  loading="lazy"
                />
                <div className="flex flex-col gap-1 flex-1 w-[270px] p-0">
                  <span className="font-instrument-sans text-base font-normal leading-none text-nav-warm">
                    {product.category}
                  </span>
                  <span className="font-instrument-sans text-lg font-medium tracking-[0.14em] leading-[1.5em] text-nav-dark">
                    {product.name}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="font-instrument-sans text-[13px] font-semibold leading-none text-nav-dark">
                      ${product.salePrice}
                    </span>
                    <span className="font-instrument-sans text-[13px] font-medium leading-none text-nav-dark/48 line-through">
                      ${product.originalPrice}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
