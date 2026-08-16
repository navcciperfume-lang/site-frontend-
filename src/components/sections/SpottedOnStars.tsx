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

            {/* Same bottom block as the product cards */}
            <div className="spotted-foot">
              <img src={product.image} alt="" loading="lazy" draggable={false} />
              <div className="pcard-info">
                <p className="pcard-category">{product.category}</p>
                <div className="pcard-row">
                  <span className="pcard-name">{product.name}</span>
                  <div className="pcard-prices">
                    <span className="pcard-was">${product.originalPrice}</span>
                    <span className="pcard-now">${product.salePrice}</span>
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
