import { useEffect, useRef, useState, useCallback } from 'react';

/**
 * useAdaptiveProductColor
 *
 * Extracts a dominant representative color from a product image via a
 * hidden <canvas> element. The raw color is then processed:
 *   1. Desaturated toward the brand's warm neutral
 *   2. Lightness-adjusted to sit in a mid-tonal range
 *   3. Capped at low opacity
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
 * Sample a grid of pixels across the image and return the most
 * representative non-neutral color (avoids very light/dark/grey pixels).
 */
function extractDominantColor(img: HTMLImageElement): [number, number, number] | null {
  const canvas = document.createElement('canvas');
  // Use a small sampling resolution to keep it cheap
  const SIZE = 40;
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

  // Accumulate weighted color votes
  let rSum = 0, gSum = 0, bSum = 0, count = 0;

  for (let i = 0; i < data.data.length; i += 4) {
    const r = data.data[i];
    const g = data.data[i + 1];
    const b = data.data[i + 2];
    const a = data.data[i + 3];
    if (a < 128) continue; // skip transparent

    const [, s, l] = rgbToHsl(r, g, b);

    // Skip near-whites, near-blacks, and near-greys
    if (l > 0.88 || l < 0.1) continue;
    if (s < 0.08) continue;

    // Weight by saturation so vivid pixels count more
    const w = s;
    rSum += r * w;
    gSum += g * w;
    bSum += b * w;
    count += w;
  }

  if (count < 0.5) return null;
  return [Math.round(rSum / count), Math.round(gSum / count), Math.round(bSum / count)];
}

/**
 * Process the raw dominant color into a premium atmospheric hue:
 *   • Desaturate to ~45-60% of original saturation (keeps the hue readable)
 *   • Set lightness to 0.34-0.60 so dark bottles stay visible on light bg
 *   • Return as rgba with low opacity suitable for a glow
 */
function processColor(r: number, g: number, b: number, opacity = 0.32): string {
  let [h, s, l] = rgbToHsl(r, g, b);

  // Desaturate some — the atmosphere should feel like light tinted by the product
  s = clamp(s * 0.6, 0.12, 0.5);

  // Push lightness into the atmospheric range (mid-deep for visibility on cream)
  l = clamp(l, 0.34, 0.60);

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
