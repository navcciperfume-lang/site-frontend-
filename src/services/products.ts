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

const LOCAL_IMAGES: Record<string, string[]> = {
  'cozy-fox': ['/images/cozy-fox.png', '/images/cozy-fox-angled.png', '/images/cozy-fox-lifestyle.png'],
  'xoom-lady': ['/images/xoom-lady.png'],
  'musky-forest': ['/images/musky-forest.png'],
  'love-drop': ['/images/love-drop.png'],
  'teen-hug': ['/images/teen-hug.png'],
  'just-be-you': ['/images/just-be-you.png'],
};

function getMeta(meta: { key: string; value: unknown }[], key: string): string {
  const entry = meta?.find((m) => m.key === key);
  return entry ? String(entry.value) : '';
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').trim();
}

function fixImageUrl(url: string): string {
  return url.replace('https://navcci.local', 'http://navcci.local');
}

function buildAuthParams(): Record<string, string> {
  return {
    consumer_key: API_CONFIG.wcKey,
    consumer_secret: API_CONFIG.wcSecret,
  };
}

async function wcFetch<T>(endpoint: string, extraParams?: Record<string, string | number>): Promise<T> {
  const allParams: Record<string, string> = { ...buildAuthParams() };
  if (extraParams) {
    for (const [k, v] of Object.entries(extraParams)) {
      allParams[k] = String(v);
    }
  }
  const params = new URLSearchParams(allParams);
  const url = `${API_CONFIG.baseUrl}/wp-json/wc/v3${endpoint}?${params}`;
  const res = await fetch(url, { headers: { 'Content-Type': 'application/json' } });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || `WC API error: ${res.status}`);
  }
  return res.json();
}

function mapProduct(p: WcV3Product): ProductDetail {
  const meta = p.meta_data || [];

  const gender = getMeta(meta, 'gender');
  let category: Product['category'] = 'UNISEX';
  if (gender === 'men') category = 'FOR HIM';
  else if (gender === 'women') category = 'FOR HER';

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
      image: NOTE_IMAGE.citrus,
    });
  }
  if (heartNotes) {
    notes.push({
      title: 'Heart',
      caption: getMeta(meta, 'heart_caption') || 'Rich & layered',
      detail: heartNotes,
      image: NOTE_IMAGE.floral,
    });
  }
  if (baseNotes) {
    notes.push({
      title: 'Dry Down',
      caption: getMeta(meta, 'base_caption') || 'Deep & lasting',
      detail: baseNotes,
      image: NOTE_IMAGE.wood,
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
    image: allImages[0] || '/images/placeholder.png',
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
