import { useEffect } from 'react';

/* ── Theme definitions ── */

const LIGHT_THEME: Record<string, string> = {
  '--page-bg': '#fafafa',
  '--page-text': 'rgba(23, 23, 19, 0.8)',
  '--page-text-primary': '#1a1a1a',
  '--page-text-secondary': '#817767',
  '--page-text-muted': '#655e53',
  '--page-border': 'rgba(23, 23, 19, 0.1)',
  '--nav-pill-bg': '#1a1a1a',
  '--nav-pill-icon': '#cec3b4',
  '--nav-bg': 'rgba(250, 250, 250, 0)',
  '--nav-bg-scrolled': 'rgba(250, 250, 250, 0.78)',
  '--nav-border': 'rgba(204, 204, 204, 1)',
  '--logo-filter': 'none',
};

const DARK_THEME: Record<string, string> = {
  '--page-bg': '#0d0d0d',
  '--page-text': 'rgba(250, 250, 250, 0.85)',
  '--page-text-primary': '#fafafa',
  '--page-text-secondary': '#a09a90',
  '--page-text-muted': '#a09a90',
  '--page-border': 'rgba(250, 250, 250, 0.1)',
  '--nav-pill-bg': '#fafafa',
  '--nav-pill-icon': '#655e53',
  '--nav-bg': 'rgba(10, 10, 10, 0)',
  '--nav-bg-scrolled': 'rgba(10, 10, 10, 0.55)',
  '--nav-border': 'rgba(250, 250, 250, 0.12)',
  '--logo-filter': 'none',
};

let currentTheme: 'light' | 'dark' = 'light';

function applyTheme(vars: Record<string, string>, state: 'light' | 'dark') {
  if (currentTheme === state) return;
  currentTheme = state;
  const root = document.documentElement;
  for (const [key, value] of Object.entries(vars)) {
    root.style.setProperty(key, value);
  }
}

/*
 * DARK ZONE — two precise scroll boundaries:
 *
 *   Boundary A (start): video transition completion position
 *     = promo.offsetTop + promo.offsetHeight − vh
 *     (when scrollYProgress = 1, the sticky section bottom aligns with viewport bottom)
 *
 *   Boundary B (end): Instagram section center = viewport center
 *     = igSection.offsetTop + igSection.offsetHeight / 2 − vh / 2
 *
 *   scrollY >= A  &&  scrollY < B  →  DARK
 *   otherwise                       →  LIGHT
 */

export function DarkTransition() {
  useEffect(() => {
    const promoEl = document.getElementById('promo-video') as HTMLElement | null;
    const igEl = document.querySelector('.ig-section') as HTMLElement | null;
    if (!promoEl || !igEl) return;

    function getBoundaries() {
      const vh = window.innerHeight;
      const darkZoneStart = promoEl!.offsetTop + promoEl!.offsetHeight - vh;
      const darkZoneEnd = igEl!.offsetTop + igEl!.offsetHeight / 2 - vh / 2;
      return { darkZoneStart, darkZoneEnd };
    }

    function onScroll() {
      const scrollY = window.scrollY;
      const { darkZoneStart, darkZoneEnd } = getBoundaries();
      const inDarkZone = scrollY >= darkZoneStart && scrollY < darkZoneEnd;
      applyTheme(inDarkZone ? DARK_THEME : LIGHT_THEME, inDarkZone ? 'dark' : 'light');
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return null;
}
