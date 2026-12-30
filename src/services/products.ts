import { API_CONFIG } from '../config';
import { fetchWithTimeout } from './http';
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
    opening: '/images/notes/just-be-you-opening.webp',
    heart: '/images/notes/just-be-you-heart.webp',
    dryDown: '/images/notes/just-be-you-dry-down.webp',
  },
  'cozy-fox': {
    opening: '/images/notes/cozy-fox-opening.webp',
    heart: '/images/notes/cozy-fox-heart.webp',
    dryDown: '/images/notes/cozy-fox-dry-down.webp',
  },
  'musky-forest': {
    opening: '/images/notes/musky-forest-opening.webp',
    heart: '/images/notes/musky-forest-heart.webp',
    dryDown: '/images/notes/musky-forest-dry-down.webp',
  },
  'love-drop': {
    opening: '/images/notes/love-drop-opening.webp',
    heart: '/images/notes/love-drop-heart.webp',
    dryDown: '/images/notes/love-drop-dry-down.webp',
  },
  'xoom-lady': {
    opening: '/images/notes/xoom-lady-opening.webp',
    heart: '/images/notes/xoom-lady-heart.webp',
    dryDown: '/images/notes/xoom-lady-dry-down.webp',
  },
  'teen-hug': {
    opening: '/images/notes/teen-hug-opening.webp',
    heart: '/images/notes/teen-hug-heart.webp',
    dryDown: '/images/notes/teen-hug-dry-down.webp',
  },
};

const LOCAL_IMAGES: Record<string, string[]> = {
  'cozy-fox': ['/images/cozy-fox-product.webp', '/images/cozy-fox-green-label.webp', '/images/cozy-fox-still-life.webp'],
  'xoom-lady': ['/images/xoom-lady-dusty-rose.webp', '/images/xoom-lady-product.webp', '/images/xoom-lady-still-life.webp'],
  'musky-forest': ['/images/musky-forest-luxury.webp', '/images/musky-forest-product.webp', '/images/musky-forest-still-life.webp'],
  'love-drop': ['/images/love-drop-orange.webp', '/images/love-drop-amber.webp', '/images/love-drop-still-life.webp'],
  'teen-hug': ['/images/teen-hug-product.webp', '/images/teen-hug-luxury.webp', '/images/teen-hug-still-life.webp'],
  'just-be-you': ['/images/just-be-you-product.webp', '/images/just-be-you-olive.webp', '/images/just-be-you-still-life.webp'],
};

function getMeta(meta: { key: string; value: unknown }[], key: string): string {
  const entry = meta?.find((m) => m.key === key);
  return entry && entry.value !== null && entry.value !== undefined ? String(entry.value).trim() : '';
}

/** First non-empty meta value among `keys` (new unprefixed key first, legacy navcci_* fallback). */
function getMetaAny(meta: { key: string; value: unknown }[], keys: string[]): string {
  for (const key of keys) {
    const value = getMeta(meta, key);
    if (value !== '') return value;
  }
  return '';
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

/**
 * Resolve a note card image value set in wp-admin: an uploaded media URL
 * (absolute, possibly on the local WP host) or a storefront-relative path such
 * as /images/notes/foo.png.
 */
function resolveNoteImage(value: string): string {
  const url = value.trim();
  if (!url) return '';
  if (/^https?:\/\//i.test(url)) return fixImageUrl(url);
  if (/^\/wp-(content|includes)\//i.test(url)) return `${API_CONFIG.baseUrl}${url}`;
  return url;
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
  const res = await fetchWithTimeout(url, { headers: { 'Content-Type': 'application/json' }, cache: 'no-store' }, 10000);
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || `WC API error: ${res.status}`);
  }
  return res.json();
}

function mapProduct(p: WcV3Product): ProductDetail {
  const meta = p.meta_data || [];

  const gender = getMeta(meta, 'gender').toLowerCase();
  const categorySlugs = (p.categories || []).map((c) => (c.slug || '').toLowerCase());
  let category: Product['category'] = 'UNISEX';
  // Explicit "Storefront category" from the product editor wins; otherwise fall
  // back to the WooCommerce product category.
  if (gender === 'men') category = 'FOR HIM';
  else if (gender === 'women') category = 'FOR HER';
  else if (gender === 'unisex') category = 'UNISEX';
  else if (categorySlugs.includes('for-him')) category = 'FOR HIM';
  else if (categorySlugs.includes('for-her')) category = 'FOR HER';

  const volume = getMeta(meta, 'volume') || getMeta(meta, 'navcci_volume').replace(/[^0-9.]/g, '') || '100';
  const salePrice = parseFloat(p.sale_price) || parseFloat(p.price) || 0;
  const originalPrice = parseFloat(p.regular_price) || parseFloat(p.price) || 0;
  const slug = p.slug || String(p.id);

  const wcImages = p.images?.map((img) => fixImageUrl(img.src)) || [];
  const fallbackImages = LOCAL_IMAGES[slug] || [];
  const allImages = wcImages.length > 0 ? wcImages : fallbackImages;

  // All of these are editable per product in wp-admin ("NAVCCI Storefront
  // Details" box). Legacy navcci_* keys are kept as a fallback for products
  // created by the sync script before the unprefixed keys existed.
  const scentFeel = getMetaAny(meta, ['scent_feel', 'navcci_scent_feel']);
  const scentCharacter = getMetaAny(meta, ['scent_character', 'navcci_scent_character']) || scentFeel;
  const notesDescription = getMetaAny(meta, ['notes_description', 'navcci_notes_description']);
  const topNotes = getMetaAny(meta, ['top_notes', 'navcci_top_notes']);
  const heartNotes = getMetaAny(meta, ['heart_notes', 'navcci_heart_notes']);
  const baseNotes = getMetaAny(meta, ['base_notes', 'navcci_base_notes']);

  // Note card images: custom image from wp-admin first, then the storefront's
  // built-in image for the original fragrances, then the generic stage image.
  const noteImageOpening = resolveNoteImage(getMeta(meta, 'note_image_opening'));
  const noteImageHeart = resolveNoteImage(getMeta(meta, 'note_image_heart'));
  const noteImageBase = resolveNoteImage(getMeta(meta, 'note_image_base'));

  const notes: FragranceNote[] = [];
  if (topNotes) {
      notes.push({
        title: 'Opening',
        caption: getMetaAny(meta, ['opening_caption', 'navcci_opening_caption']) || 'Fresh & bright',
        detail: topNotes,
        image: noteImageOpening || PRODUCT_NOTE_IMAGES[slug]?.opening || NOTE_IMAGE.citrus,
      });
  }
  if (heartNotes) {
      notes.push({
        title: 'Heart',
        caption: getMetaAny(meta, ['heart_caption', 'navcci_heart_caption']) || 'Rich & layered',
        detail: heartNotes,
        image: noteImageHeart || PRODUCT_NOTE_IMAGES[slug]?.heart || NOTE_IMAGE.floral,
      });
  }
  if (baseNotes) {
      notes.push({
        title: 'Dry Down',
        caption: getMetaAny(meta, ['base_caption', 'navcci_base_caption']) || 'Deep & lasting',
        detail: baseNotes,
        image: noteImageBase || PRODUCT_NOTE_IMAGES[slug]?.dryDown || NOTE_IMAGE.wood,
      });
  }

  const howToWear =
    getMetaAny(meta, ['how_to_wear', 'navcci_how_to_wear']) ||
    'Apply to pulse points \u2014 wrists, neck, behind the ears \u2014 while your skin is still slightly damp from the shower; it holds the scent far longer. For a softer trail, mist once into the air and walk through it. Never rub your wrists together: it crushes the top notes and skips you straight to the dry down.';

  const accordions: { title: string; content: string }[] = [];
  if (scentCharacter) {
    accordions.push({ title: 'Scent Character', content: scentCharacter });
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
    notesDescription,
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
