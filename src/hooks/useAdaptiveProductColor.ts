import { useEffect, useRef, useState, useCallback } from 'react';

/**
 * useAdaptiveProductColor
 *
 * Extracts the representative backdrop colour from a product image via a
 * hidden <canvas> element. Full-bleed photography carries its own colour, so
 * the outer ring of the frame is sampled first (studio shots with neutral
 * surrounds fall back to a whole-frame average). The raw colour is then
 * processed:
 *   1. Hue preserved exactly as photographed
 *   2. Saturation settled into a readable atmospheric range
 *   3. Lightness clamped so the tint shows against the cream page
 *
 * Returns a processed CSS rgba string ready for an atmospheric glow layer,
 * or null if extraction fails / hasn't completed yet.
 *
 * Performance contract:
 *   • Color is extracted once per image URL.
 *   • Results are cached in a module-level Map — no repeated canvas ops.
 *   • Never runs on scroll, mouseMove, or animation frames.
 */

const cache = new Map<string, string | null>();

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

/** Convert r,g,b (0-255) to h (0-360), s (0-1), l (0-1) */
function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  else if (max === g) h = ((b - r) / d + 2) / 6;
  else h = ((r - g) / d + 4) / 6;
  return [h * 360, s, l];
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  h /= 360;
  const hue2rgb = (p: number, q: number, t: number) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  if (s === 0) {
    const v = Math.round(l * 255);
    return [v, v, v];
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return [
    Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
    Math.round(hue2rgb(p, q, h) * 255),
    Math.round(hue2rgb(p, q, h - 1 / 3) * 255),
  ];
}

/**
 * Sample the frame and return the colour that best represents the shot.
 *
 * Full-bleed product photography is dominated by its own backdrop, so the
 * outer ring of the image is the truest source — an average across the whole
 * frame gets pulled toward the bottle and props instead. Neutral (white/grey)
 * studio surrounds carry no hue, so they fall back to the whole-frame average.
 */
function extractDominantColor(img: HTMLImageElement): [number, number, number] | null {
  const canvas = document.createElement('canvas');
  // Use a small sampling resolution to keep it cheap
  const SIZE = 48;
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  try {
    ctx.drawImage(img, 0, 0, SIZE, SIZE);
  } catch {
    // Cross-origin images can throw — bail gracefully
    return null;
  }

  let data: ImageData;
  try {
    data = ctx.getImageData(0, 0, SIZE, SIZE);
  } catch {
    return null;
  }

  // Skip transparent, near-white, near-black and near-grey pixels
  const read = (x: number, y: number): [number, number, number] | null => {
    const i = (y * SIZE + x) * 4;
    if (data.data[i + 3] < 128) return null;
    const r = data.data[i];
    const g = data.data[i + 1];
    const b = data.data[i + 2];
    const [, s, l] = rgbToHsl(r, g, b);
    if (l > 0.93 || l < 0.07 || s < 0.07) return null;
    return [r, g, b];
  };

  const average = (list: [number, number, number][]): [number, number, number] | null => {
    if (list.length === 0) return null;
    let r = 0;
    let g = 0;
    let b = 0;
    for (const [rr, gg, bb] of list) {
      r += rr;
      g += gg;
      b += bb;
    }
    return [r / list.length, g / list.length, b / list.length];
  };

  // Outer ring = the backdrop of a full-bleed shot
  const edge = Math.max(2, Math.floor(SIZE * 0.14));
  const ring: [number, number, number][] = [];
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (x >= edge && x < SIZE - edge && y >= edge && y < SIZE - edge) continue;
      const c = read(x, y);
      if (c) ring.push(c);
    }
  }

  const backdrop = average(ring);
  if (backdrop) {
    const [, s] = rgbToHsl(backdrop[0], backdrop[1], backdrop[2]);
    if (s >= 0.1) return backdrop;
  }

  // Neutral studio background — average the whole frame instead
  const all: [number, number, number][] = [];
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const c = read(x, y);
      if (c) all.push(c);
    }
  }
  return average(all);
}

/**
 * Process the raw backdrop color into a premium atmospheric hue:
 *   • Hue kept exactly as photographed so the glow reads as *this* product
 *   • Saturation nudged up (and bounded) so it survives the wash of alpha
 *   • Lightness clamped to 0.34-0.56 so light backdrops still register on cream
 *   • Returned as rgba with low opacity suitable for a glow
 */
function processColor(r: number, g: number, b: number, opacity = 0.34): string {
  const [h, s0, l0] = rgbToHsl(r, g, b);

  const s = clamp(s0 * 1.15, 0.18, 0.46);
  const l = clamp(l0, 0.34, 0.56);

  const [pr, pg, pb] = hslToRgb(h, s, l);
  return `rgba(${pr}, ${pg}, ${pb}, ${opacity})`;
}

// ─────────────────────────────────────────────────────────────

interface UseAdaptiveProductColorResult {
  atmosphereColor: string | null;
  isReady: boolean;
}

export function useAdaptiveProductColor(
  imageUrl: string | undefined,
): UseAdaptiveProductColorResult {
  const [color, setColor] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const resolve = useCallback((url: string) => {
    if (cache.has(url)) {
      const cached = cache.get(url) ?? null;
      setColor(cached);
      setIsReady(true);
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    imgRef.current = img;

    img.onload = () => {
      const raw = extractDominantColor(img);
      if (!raw) {
        cache.set(url, null);
        setColor(null);
        setIsReady(true);
        return;
      }
      const processed = processColor(raw[0], raw[1], raw[2]);
      cache.set(url, processed);
      setColor(processed);
      setIsReady(true);
    };

    img.onerror = () => {
      cache.set(url, null);
      setColor(null);
      setIsReady(true);
    };

    img.src = url;
  }, []);

  useEffect(() => {
    if (!imageUrl) return;
    setIsReady(false);
    setColor(null);
    resolve(imageUrl);
    return () => {
      // Cancel any pending load
      if (imgRef.current) {
        imgRef.current.onload = null;
        imgRef.current.onerror = null;
      }
    };
  }, [imageUrl, resolve]);

  return { atmosphereColor: color, isReady };
}
