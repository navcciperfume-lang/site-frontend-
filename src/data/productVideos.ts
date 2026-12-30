export interface ProductVideo {
  /** 720p H.264 (no audio, fast-start) for the hero and product page. */
  src: string;
  /** 480p cut for the small "Trending Now" cards. */
  small: string;
  poster: string;
}

export const PRODUCT_VIDEOS: Record<string, ProductVideo> = {
  'cozy-fox': {
    src: '/videos/cozy-fox.mp4?v=2',
    small: '/videos/cozy-fox-sm.mp4?v=2',
    poster: '/videos/posters/cozy-fox.webp',
  },
  'just-be-you': {
    src: '/videos/just-be-you.mp4?v=2',
    small: '/videos/just-be-you-sm.mp4?v=2',
    poster: '/videos/posters/just-be-you.webp',
  },
  'love-drop': {
    src: '/videos/love-drop.mp4?v=2',
    small: '/videos/love-drop-sm.mp4?v=2',
    poster: '/videos/posters/love-drop.webp',
  },
  'musky-forest': {
    src: '/videos/musky-forest.mp4?v=2',
    small: '/videos/musky-forest-sm.mp4?v=2',
    poster: '/videos/posters/musky-forest.webp',
  },
  'teen-hug': {
    src: '/videos/teen-hug.mp4?v=2',
    small: '/videos/teen-hug-sm.mp4?v=2',
    poster: '/videos/posters/teen-hug.webp',
  },
  'xoom-lady': {
    src: '/videos/xoom-lady.mp4?v=2',
    small: '/videos/xoom-lady-sm.mp4?v=2',
    poster: '/videos/posters/xoom-lady.webp',
  },
};

/** One 18-second reel (six 3-second cuts) used by the promo section. */
export const PROMO_VIDEO = {
  src: '/videos/promo-reel.mp4?v=2',
  poster: '/videos/posters/promo-reel.webp',
};

/** Ordered list of the product clips (used by the promo reel data). */
export const PROMO_VIDEO_REEL = Object.values(PRODUCT_VIDEOS).map((video) => video.src);
