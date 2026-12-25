import { API_CONFIG } from '../config';
import type { Product, ProductDetail, FragranceNote } from '../types';

interface WcV3Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  short_description: string;
  price: string;
  regular_price: string;
  sale_price: string;
  on_sale: boolean;
  images: { id: number; src: string; name: string; alt: string }[];
  categories: { id: number; name: string; slug: string }[];
  meta_data: { key: string; value: unknown }[];
}

const NOTE_IMAGE = {
  citrus: '/images/note-citrus-berry-cutout.webp',
  floral: '/images/note-vanilla-floral-cutout.webp',
  wood: '/images/note-wood-cutout.webp',
};

const PRODUCT_NOTE_IMAGES: Record<string, { opening?: string; heart?: string; dryDown?: string }> = {
  'just-be-you': {
    opening: '/images/notes/just-be-you-opening.png',
    heart: '/images/notes/just-be-you-heart.png',
    dryDown: '/images/notes/just-be-you-dry-down.png',
  },
  'cozy-fox': {
    opening: '/images/notes/cozy-fox-opening.png',
    heart: '/images/notes/cozy-fox-heart.png',
    dryDown: '/images/notes/cozy-fox-dry-down.png',
  },
  'musky-forest': {
    opening: '/images/notes/musky-forest-opening.png',
    heart: '/images/notes/musky-forest-heart.png',
    dryDown: '/images/notes/musky-forest-dry-down.png',
  },
  'love-drop': {
    opening: '/images/notes/love-drop-opening.png',
    heart: '/images/notes/love-drop-heart.png',
    dryDown: '/images/notes/love-drop-dry-down.png',
  },
  'xoom-lady': {
    opening: '/images/notes/xoom-lady-opening.png',
    heart: '/images/notes/xoom-lady-heart.png',
    dryDown: '/images/notes/xoom-lady-dry-down.png',
  },
  'teen-hug': {
    opening: '/images/notes/teen-hug-opening.png',
    heart: '/images/notes/teen-hug-heart.png',
    dryDown: '/images/notes/teen-hug-dry-down.png',
  },
};

const LOCAL_IMAGES: Record<string, string[]> = {
  'cozy-fox': ['/images/cozy-fox-product.png', '/images/cozy-fox-green-label.png', '/images/cozy-fox-still-life.png'],
  'xoom-lady': ['/images/xoom-lady-dusty-rose.png', '/images/xoom-lady-product.png', '/images/xoom-lady-still-life.png'],
  'musky-forest': ['/images/musky-forest-luxury.png', '/images/musky-forest-product.png', '/images/musky-forest-still-life.png'],
  'love-drop': ['/images/love-drop-orange.png', '/images/love-drop-amber.png', '/images/love-drop-still-life.png'],
  'teen-hug': ['/images/teen-hug-product.png', '/images/teen-hug-luxury.png', '/images/teen-hug-still-life.png'],
  'just-be-you': ['/images/just-be-you-product.png', '/images/just-be-you-olive.png', '/images/just-be-you-still-life.png'],
};

function getMeta(meta: { key: string; value: unknown }[], key: string): string {
  const entry = meta?.find((m) => m.key === key);
  return entry ? String(entry.value) : '';
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').trim();
}

export function fixImageUrl(url: string): string {
  // WordPress stores absolute upload URLs. When the database still holds the
  // local dev host (http or https), rewrite it to the configured API origin so
  // images resolve wherever the storefront is deployed. Production URLs from a
  // migrated database are left untouched.
  return url.replace(
    /^https?:\/\/(?:[^/]*\.local|localhost|127\.0\.0\.1)(?::\d+)?/i,
    API_CONFIG.baseUrl
  );
}

async function wcFetch<T>(endpoint: string, extraParams?: Record<string, string | number>): Promise<T> {
  const allParams: Record<string, string> = {};
  if (extraParams) {
    for (const [k, v] of Object.entries(extraParams)) {
      allParams[k] = String(v);
    }
  }
  const params = new URLSearchParams(allParams);
  const url = `${API_CONFIG.baseUrl}/wp-json/navcci/v1${endpoint}?${params}`;
  // Always hit the network: products/prices edited in wp-admin must appear on
  // the next fetch instead of being served from the browser HTTP cache.
  const res = await fetch(url, { headers: { 'Content-Type': 'application/json' }, cache: 'no-store' });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || `WC API error: ${res.status}`);
  }
  return res.json();
}

function mapProduct(p: WcV3Product): ProductDetail {
  const meta = p.meta_data || [];

  const gender = getMeta(meta, 'gender');
  const categorySlugs = (p.categories || []).map((c) => (c.slug || '').toLowerCase());
  let category: Product['category'] = 'UNISEX';
  // Prefer the explicit `gender` meta, but fall back to the WooCommerce
  // product category so products added through wp-admin (which only get a
  // category, not custom fields) land in the right storefront filter.
  if (gender === 'men' || categorySlugs.includes('for-him')) category = 'FOR HIM';
  else if (gender === 'women' || categorySlugs.includes('for-her')) category = 'FOR HER';

  const volume = getMeta(meta, 'volume') || '100';
  const salePrice = parseFloat(p.sale_price) || parseFloat(p.price) || 0;
  const originalPrice = parseFloat(p.regular_price) || parseFloat(p.price) || 0;
  const slug = p.slug || String(p.id);

  const wcImages = p.images?.map((img) => fixImageUrl(img.src)) || [];
  const fallbackImages = LOCAL_IMAGES[slug] || [];
  const allImages = wcImages.length > 0 ? wcImages : fallbackImages;

  const scentFeel = getMeta(meta, 'scent_feel');
  const topNotes = getMeta(meta, 'top_notes');
  const heartNotes = getMeta(meta, 'heart_notes');
  const baseNotes = getMeta(meta, 'base_notes');

  const notes: FragranceNote[] = [];
  if (topNotes) {
      notes.push({
        title: 'Opening',
        caption: getMeta(meta, 'opening_caption') || 'Fresh & bright',
        detail: topNotes,
        image: PRODUCT_NOTE_IMAGES[slug]?.opening || NOTE_IMAGE.citrus,
      });
  }
  if (heartNotes) {
      notes.push({
        title: 'Heart',
        caption: getMeta(meta, 'heart_caption') || 'Rich & layered',
        detail: heartNotes,
        image: PRODUCT_NOTE_IMAGES[slug]?.heart || NOTE_IMAGE.floral,
      });
  }
  if (baseNotes) {
      notes.push({
        title: 'Dry Down',
        caption: getMeta(meta, 'base_caption') || 'Deep & lasting',
        detail: baseNotes,
        image: PRODUCT_NOTE_IMAGES[slug]?.dryDown || NOTE_IMAGE.wood,
      });
  }

  const howToWear =
    'Apply to pulse points \u2014 wrists, neck, behind the ears \u2014 while your skin is still slightly damp from the shower; it holds the scent far longer. For a softer trail, mist once into the air and walk through it. Never rub your wrists together: it crushes the top notes and skips you straight to the dry down.';

  const accordions: { title: string; content: string }[] = [];
  if (scentFeel) {
    accordions.push({ title: 'Scent Character', content: scentFeel });
  }
  if (topNotes || heartNotes || baseNotes) {
    let notesContent = '';
    if (topNotes) notesContent += `Opening\n${topNotes}\n\n`;
    if (heartNotes) notesContent += `Heart\n${heartNotes}\n\n`;
    if (baseNotes) notesContent += `Dry Down\n${baseNotes}`;
    accordions.push({ title: 'Fragrance Notes', content: notesContent.trim() });
  }
  accordions.push({ title: 'How To Wear', content: howToWear });

  return {
    id: String(p.id),
    name: p.name.toUpperCase(),
    category,
    volume: `${volume}ML`,
    salePrice,
    originalPrice,
    discount: p.on_sale && originalPrice > 0
      ? Math.round(((originalPrice - salePrice) / originalPrice) * 100)
      : 0,
    image: allImages[0] || '/images/placeholder.svg',
    images: allImages,
    slug,
    description: stripHtml(p.description || p.short_description || ''),
    notesDescription: getMeta(meta, 'notes_description'),
    scentFeel: scentFeel || '',
    accordions,
    notes,
  };
}

export async function fetchProducts(params?: {
  perPage?: number;
  page?: number;
  search?: string;
}): Promise<{ products: ProductDetail[]; total: number; totalPages: number }> {
  const extraParams: Record<string, string | number> = {
    per_page: params?.perPage || 50,
    page: params?.page || 1,
    status: 'publish',
  };
  if (params?.search) extraParams.search = params.search;

  const products = await wcFetch<WcV3Product[]>('/products', extraParams);
  return {
    products: products.map(mapProduct),
    total: products.length,
    totalPages: 1,
  };
}

export async function fetchProductBySlug(slug: string): Promise<ProductDetail | null> {
  const products = await wcFetch<WcV3Product[]>('/products', { slug, per_page: 1 });
  if (!products || products.length === 0) return null;
  return mapProduct(products[0]);
}

export async function fetchProductById(id: number): Promise<ProductDetail | null> {
  try {
    const product = await wcFetch<WcV3Product>(`/products/${id}`);
    return mapProduct(product);
  } catch {
    return null;
  }
}
