import { useState, useEffect, useRef, useCallback } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { useSiteConfig } from '../../hooks/useSiteConfig';
import { FullscreenMenu } from './FullscreenMenu';
import { useCart } from '../../context/CartContext';
import { loginUser } from '../../services/auth';

const HamburgerIcon = () => (
  <svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: 24, height: 24 }}>
    <path
      d="M 0 0 L 16.5 0 M 0 5.25 L 16.5 5.25 M 0 10.5 L 16.5 10.5"
      fill="transparent"
      strokeLinecap="butt"
      strokeLinejoin="miter"
      strokeWidth="2.5"
      stroke="var(--nav-pill-icon)"
      transform="translate(3.75 6.75)"
    />
  </svg>
);

const ProfileIcon = () => (
  <svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: 24, height: 24 }}>
    <circle cx="12" cy="8" r="3.5" fill="transparent" stroke="var(--nav-pill-icon)" strokeWidth="2" />
    <path
      d="M 4.5 20 C 5.2 15.9 7.7 14 12 14 C 16.3 14 18.8 15.9 19.5 20"
      fill="transparent"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.5"
      stroke="var(--nav-pill-icon)"
    />
  </svg>
);

const GoogleMark = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285F4" d="M21.35 12.27c0-.71-.06-1.24-.2-1.79H12v3.39h5.36a4.58 4.58 0 0 1-1.99 3.01v2.5h3.22c1.89-1.74 2.76-4.3 2.76-7.11Z" />
    <path fill="#34A853" d="M12 21.75c2.7 0 4.97-.89 6.63-2.41l-3.22-2.5c-.9.6-2.04.96-3.41.96-2.61 0-4.83-1.76-5.62-4.13H3.05v2.58A10 10 0 0 0 12 21.75Z" />
    <path fill="#FBBC05" d="M6.38 13.67a6 6 0 0 1 0-3.34V7.75H3.05a10 10 0 0 0 0 8.5l3.33-2.58Z" />
    <path fill="#EA4335" d="M12 6.2c1.47 0 2.79.51 3.83 1.5l2.87-2.87C16.97 3.25 14.7 2.25 12 2.25a10 10 0 0 0-8.95 5.5l3.33 2.58C7.17 7.96 9.39 6.2 12 6.2Z" />
  </svg>
);

const AppleMark = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.05 12.54c-.02-2.08 1.7-3.08 1.78-3.13a3.83 3.83 0 0 0-3.02-1.63c-1.27-.13-2.5.76-3.15.76-.66 0-1.67-.75-2.74-.73a4.04 4.04 0 0 0-3.4 2.07c-1.46 2.53-.37 6.26 1.04 8.3.7 1 1.5 2.1 2.57 2.06 1.03-.04 1.42-.67 2.66-.67 1.24 0 1.6.67 2.68.65 1.11-.02 1.8-1 2.49-2 .79-1.14 1.11-2.25 1.13-2.3-.03-.02-2.01-.77-2.04-3.38ZM14.98 6.43c.57-.69.95-1.65.84-2.61-.82.03-1.81.55-2.4 1.23-.52.6-.98 1.57-.86 2.5.91.07 1.84-.46 2.42-1.12Z" />
  </svg>
);

const CartIcon = () => (
  <svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: 24, height: 24 }}>
    <path
      d="M 12.625 8.25 L 12.625 3.75 C 12.625 1.679 10.947 0 8.875 0 C 6.804 0 5.125 1.679 5.125 3.75 L 5.125 8.25 M 16.481 6.257 L 17.745 18.257 C 17.815 18.922 17.294 19.5 16.626 19.5 L 1.125 19.5 C 0.457 19.5 -0.064 18.922 0.006 18.257 L 1.269 6.257 C 1.33 5.685 1.813 5.25 2.388 5.25 L 15.363 5.25 C 15.938 5.25 16.421 5.685 16.481 6.257 Z M 5.5 8.25 C 5.5 8.457 5.333 8.625 5.125 8.625 C 4.918 8.625 4.75 8.457 4.75 8.25 C 4.75 8.043 4.918 7.875 5.125 7.875 C 5.333 7.875 5.5 8.043 5.5 8.25 Z M 13 8.25 C 13 8.457 12.833 8.625 12.625 8.625 C 12.418 8.625 12.25 8.457 12.25 8.25 C 12.25 8.043 12.418 7.875 12.625 7.875 C 12.833 7.875 13 8.043 13 8.25 Z"
      fill="transparent"
      strokeLinecap="butt"
      strokeLinejoin="miter"
      strokeWidth="2.5"
      stroke="var(--nav-pill-icon)"
      transform="translate(3.125 2.25)"
    />
  </svg>
);

export const LogoSVG = () => (
  <svg viewBox="0 0 35.099 39.207" overflow="visible" style={{ width: '100%', height: '100%' }}>
    <path d="M 17.245 35.167 C 17.371 34.996 17.49 34.854 17.509 34.852 C 17.528 34.85 17.709 35.034 17.911 35.262 C 18.442 35.859 19.214 36.115 20.434 36.1 C 21.571 36.086 21.524 36.03 21.363 37.184 L 21.286 37.745 L 14.18 37.682 L 14.144 36.885 L 14.108 36.089 L 15.019 36.021 C 16.063 35.943 16.913 35.617 17.245 35.167 Z M 24.41 20.605 C 26.534 18.557 27.257 17.926 27.313 18.073 C 27.354 18.18 27.489 18.771 27.614 19.385 L 27.841 20.503 L 26.38 21.978 C 25.576 22.789 24.46 23.921 23.899 24.493 L 22.879 25.534 L 23.381 29.084 C 23.657 31.036 23.882 32.798 23.882 32.998 C 23.882 33.408 23.678 33.625 22.967 33.973 C 21.577 34.653 20.102 34.835 19.385 34.417 C 18.829 34.093 18.39 33.168 18.39 32.322 L 18.39 31.653 L 20.131 30.008 L 21.871 28.362 L 21.726 25.847 L 21.582 23.332 L 24.41 20.605 Z M 7.701 19.139 C 7.83 18.424 7.978 17.854 8.03 17.873 C 8.082 17.891 9.344 19.144 10.834 20.656 L 13.543 23.406 L 13.455 25.952 L 13.367 28.499 L 15.088 30.136 L 16.809 31.773 L 16.806 32.376 C 16.798 33.675 16.289 34.51 15.405 34.674 C 14.413 34.858 11.636 34 11.317 33.412 C 11.213 33.219 11.294 32.361 11.675 29.634 C 11.947 27.693 12.196 25.985 12.23 25.838 C 12.28 25.618 11.856 25.131 9.879 23.14 C 8.553 21.804 7.467 20.65 7.467 20.575 C 7.467 20.5 7.573 19.854 7.701 19.139 Z M 25.866 13.293 C 27.058 12.15 28.082 11.214 28.142 11.214 C 28.499 11.214 29.847 13.955 30.314 15.631 C 30.608 16.684 30.647 17.036 30.651 18.69 C 30.655 20.137 30.603 20.764 30.425 21.463 C 30.089 22.775 29.392 24.304 28.575 25.516 C 27.838 26.612 25.402 29.219 25.184 29.147 C 25.116 29.125 24.908 28.337 24.721 27.397 L 24.381 25.688 L 25.016 25.101 C 25.366 24.778 26.476 23.768 27.482 22.856 C 28.489 21.943 29.332 21.118 29.354 21.021 C 29.377 20.924 29.107 19.543 28.756 17.953 L 28.117 15.061 L 26.518 16.603 C 25.639 17.451 24.151 18.891 23.211 19.803 C 22.271 20.715 21.487 21.393 21.469 21.311 C 21.451 21.229 21.366 20.415 21.28 19.503 L 21.125 17.844 L 22.412 16.608 C 23.12 15.928 24.674 14.436 25.866 13.293 Z M 6.657 11.539 C 6.874 11.228 7.097 10.973 7.153 10.973 C 7.208 10.973 8.771 12.504 10.625 14.375 L 13.997 17.777 L 13.988 19.048 C 13.983 19.746 13.941 20.541 13.896 20.814 L 13.814 21.311 L 10.523 18.198 C 8.713 16.485 7.219 15.097 7.203 15.113 C 7.188 15.128 6.891 16.434 6.545 18.014 L 5.915 20.887 L 6.63 21.627 C 7.023 22.034 8.119 23.154 9.065 24.116 L 10.785 25.865 L 10.633 27.532 C 10.549 28.448 10.449 29.229 10.41 29.267 C 10.17 29.505 8.176 27.734 7.144 26.367 C 4.673 23.095 3.925 19.509 4.912 15.676 C 5.278 14.254 6.064 12.392 6.657 11.54 Z M 3.946 10.223 C 4.387 9.574 4.8 9.043 4.863 9.043 C 4.993 9.043 5.818 9.901 5.819 10.037 C 5.82 10.086 5.545 10.6 5.209 11.179 C 3.474 14.167 2.836 17.39 3.277 20.934 L 3.419 22.078 L 2.763 22.735 C 2.401 23.097 2.069 23.393 2.024 23.393 C 1.978 23.393 1.815 22.945 1.661 22.398 C 1.443 21.624 1.369 20.998 1.33 19.579 C 1.227 15.878 2.014 13.064 3.946 10.223 Z M 29.87 9.338 L 30.407 8.797 L 30.625 9.071 C 31.036 9.588 31.905 11.05 32.334 11.946 C 32.86 13.043 33.317 14.452 33.607 15.872 C 33.929 17.444 33.901 20.622 33.552 22.23 C 33.41 22.884 33.265 23.447 33.23 23.482 C 33.195 23.516 32.846 23.27 32.453 22.934 L 31.74 22.324 L 31.893 21.321 C 32.103 19.94 32.095 17.288 31.877 15.956 C 31.549 13.958 30.83 12.105 29.771 10.529 L 29.333 9.878 L 29.87 9.338 Z M 6.614 7.008 C 6.949 6.74 7.275 6.518 7.337 6.516 C 7.399 6.514 9.568 8.599 12.157 11.15 L 16.865 15.788 L 16.884 20.361 C 16.904 25.171 16.935 25.444 17.449 25.441 C 18.243 25.435 18.268 25.274 18.274 20.236 L 18.279 15.736 L 23.052 11.154 C 25.677 8.634 27.885 6.557 27.96 6.539 C 28.034 6.52 28.387 6.797 28.743 7.154 L 29.391 7.802 L 24.55 12.504 L 19.709 17.205 L 20.024 22.426 L 20.339 27.646 L 19.376 28.685 C 18.847 29.256 18.246 29.881 18.041 30.073 L 17.668 30.422 L 17.267 30.106 C 17.046 29.933 16.4 29.362 15.832 28.838 L 14.799 27.886 L 15.148 22.613 L 15.497 17.34 L 10.632 12.532 C 7.531 9.467 5.809 7.682 5.884 7.609 C 5.95 7.547 6.278 7.276 6.613 7.008 Z M 16.027 5.97 C 17.362 5.755 19.067 5.827 20.476 6.158 C 21.612 6.424 23.235 7.163 23.887 7.71 L 24.31 8.064 L 17.56 14.747 L 14.07 11.333 C 12.15 9.456 10.58 7.887 10.58 7.847 C 10.58 7.722 12.832 6.78 13.91 6.456 C 14.478 6.284 15.431 6.066 16.026 5.97 Z M 16.682 2.769 C 19.749 2.455 23.082 3.268 25.936 5.025 L 26.833 5.577 L 26.26 6.152 L 25.687 6.727 L 24.205 6.022 C 21.555 4.762 19.79 4.341 17.152 4.341 C 14.595 4.341 12.379 4.943 10.3 6.204 L 9.42 6.737 L 8.932 6.258 L 8.444 5.779 L 8.749 5.541 C 9.298 5.113 11.958 3.89 13.143 3.521 C 14.523 3.091 15.446 2.895 16.682 2.769 Z M 4.91 2.296 C 3.631 1.033 2.553 0 2.515 0 C 2.416 0 1.828 1.831 1.586 2.894 C 1.428 3.584 1.381 4.369 1.384 6.21 C 1.387 7.536 1.442 8.779 1.505 8.972 L 1.622 9.323 L 2.104 8.674 L 2.586 8.025 L 2.599 6.394 C 2.611 4.859 2.914 2.607 3.126 2.478 C 3.174 2.448 3.891 3.096 4.72 3.916 L 6.226 5.408 L 5.53 6.036 C 4.63 6.849 3.134 8.693 2.259 10.068 C -0.251 14.013 -0.702 19.659 1.072 24.93 C 1.278 25.543 1.478 26.045 1.517 26.045 C 1.555 26.045 2.067 25.611 2.655 25.081 C 3.242 24.55 3.751 24.116 3.786 24.116 C 3.821 24.116 4.201 24.645 4.631 25.291 C 5.652 26.827 6.704 28.107 7.735 29.067 C 8.597 29.87 9.656 30.627 9.917 30.627 C 10.176 30.627 10.183 30.896 9.955 32.195 C 9.59 34.279 9.758 34.618 11.516 35.342 L 12.512 35.752 L 12.783 37.479 L 13.054 39.207 L 17.583 39.122 C 20.075 39.075 22.128 39.024 22.147 39.008 C 22.166 38.993 22.396 38.206 22.658 37.259 C 22.92 36.313 23.18 35.5 23.234 35.453 C 23.289 35.406 23.773 35.218 24.31 35.034 C 24.847 34.851 25.362 34.64 25.455 34.565 C 25.623 34.43 25.607 33.48 25.404 31.592 L 25.333 30.929 L 25.92 30.534 C 27.625 29.389 29.685 26.875 30.737 24.654 L 31.116 23.853 L 32.046 24.742 C 32.557 25.23 33.117 25.752 33.292 25.901 L 33.608 26.173 L 33.993 25.174 C 35.034 22.471 35.323 19.662 34.933 16.035 C 34.734 14.182 34.363 12.985 33.387 11.055 C 32.399 9.097 31.33 7.651 29.85 6.268 L 29.009 5.483 L 32.155 2.381 L 32.302 3.03 C 32.383 3.386 32.479 4.698 32.516 5.944 L 32.582 8.21 L 33.707 9.16 L 33.82 8.83 C 33.882 8.649 33.936 7.443 33.939 6.15 C 33.945 4.06 33.914 3.684 33.664 2.773 C 33.365 1.682 32.833 0.258 32.652 0.064 C 32.584 -0.009 31.644 0.834 30.178 2.281 L 27.813 4.615 L 27.099 4.19 C 25.425 3.194 23.906 2.584 21.791 2.056 C 17.017 0.865 12.371 1.499 8.415 3.882 L 7.236 4.592 L 4.91 2.296 Z" fill="#987000" />
  </svg>
);

/** Two independent signals:
 *  - `compact`  follows scroll direction (down = compact, up = resting size).
 *  - `scrolled` stays true anywhere off the top, so the background fill only
 *    clears once you actually reach the top. */
function useNavState(topThreshold = 12, delta = 4) {
  const [compact, setCompact] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y <= topThreshold) {
        setCompact(false);
      } else if (y > lastY + delta) {
        setCompact(true);
      } else if (y < lastY - delta) {
        setCompact(false);
      }
      setScrolled(y > topThreshold);
      lastY = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [topThreshold, delta]);

  return { compact, scrolled };
}

interface NavbarProps {
  /** Overrides the route-based default. */
  forceDark?: boolean;
}

export function Navbar({ forceDark }: NavbarProps = {}) {
  const { pathname } = useLocation();
  const isDark = forceDark ?? pathname !== '/';
  const config = useSiteConfig();
  const navigate = useNavigate();
  const { compact: isCompact, scrolled: isScrolled } = useNavState();
  const [atBestsellers, setAtBestsellers] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [authMethod, setAuthMethod] = useState<'mobile' | 'email'>('mobile');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const { totalItems, openCart } = useCart();
  const [pageDropdownOpen, setPageDropdownOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth <= 809);
  const dropdownTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const [dropdownPos, setDropdownPos] = useState<{ top: number; left: number }>({ top: 0, left: 0 });
  const [heroProgress, setHeroProgress] = useState(0);
  const [pastHeroHalf, setPastHeroHalf] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 809);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const handleDropdownEnter = useCallback(() => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    if (labelRef.current) {
      const rect = labelRef.current.getBoundingClientRect();
      setDropdownPos({ top: rect.bottom + 6, left: rect.left });
    }
    setPageDropdownOpen(true);
  }, []);

  const handleDropdownLeave = useCallback(() => {
    dropdownTimeoutRef.current = setTimeout(() => setPageDropdownOpen(false), 120);
  }, []);

  useEffect(() => {
    if (menuOpen || profileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen, profileOpen]);

  useEffect(() => {
    if (!profileOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setProfileOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [profileOpen]);

  const openProfile = () => {
    setAuthError('');
    setProfileOpen(true);
  };

  const handleEmailLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!email || !password) {
      setAuthError('Enter your email and password to continue.');
      return;
    }
    setAuthLoading(true);
    setAuthError('');
    try {
      await loginUser(email, password);
      setProfileOpen(false);
      navigate('/account');
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : 'Unable to sign in. Please check your details.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleUnavailableLogin = (method: string) => {
    setAuthError(`${method} sign-in will be available soon. Please use email for now.`);
  };

  useEffect(() => {
    const bestsellers = document.getElementById('bestsellers');
    if (!bestsellers) return;

    const observer = new IntersectionObserver(
      ([entry]) => setAtBestsellers(entry.isIntersecting),
      { threshold: 0 }
    );

    observer.observe(bestsellers);
    return () => observer.disconnect();
  }, []);

  // Hero scroll progress — fills the progress bar as user scrolls through the hero
  useEffect(() => {
    if (pathname !== '/') { setHeroProgress(0); return; }
    const onScroll = () => {
      const vh = window.innerHeight;
      const y = window.scrollY;
      const progress = Math.min(y / vh, 1);
      setHeroProgress(progress);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  /* Nav glass: fully clear over the hero, blur + fill only once the user has
     scrolled past half the carousel height (the hero mounts lazily, so re-measure
     on a couple of ticks after mount as well as on scroll/resize). */
  const onHome = pathname === '/';
  useEffect(() => {
    if (!onHome) { setPastHeroHalf(false); return; }
    let raf = 0;
    const measure = () => {
      raf = 0;
      const hero = document.getElementById('hero');
      const fallback = window.innerWidth < 768 ? window.innerHeight * 0.85 : window.innerHeight;
      const height = hero ? hero.offsetHeight : fallback;
      setPastHeroHalf(window.scrollY > height * 0.5);
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(measure); };
    measure();
    const t1 = window.setTimeout(schedule, 300);
    const t2 = window.setTimeout(schedule, 1000);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [onHome]);

  // Resting state: pill capped at 840px with the promo bar showing.
  // Compact state: pill uncapped, promo collapsed, bar filled so page content
  // no longer shows through around it.
  const expanded = isCompact;
  const pillMaxWidth = expanded ? '100%' : '840px';
  const promoOpacity = expanded ? 0 : 1;
  const promoHeight = expanded ? 0 : 12;
  const pillBg = 'var(--nav-pill-bg)';

  return (
    <>
    <div
      className="nav-container"
      style={{
        transition: 'transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        transform: (isCompact && !menuOpen) || menuOpen ? 'translateY(-100%)' : 'translateY(0)',
      }}
    >
      <div
        className="nav-wrapper"
        style={{
          backgroundColor: (onHome ? pastHeroHalf : isScrolled) ? 'var(--nav-bg-scrolled)' : 'var(--nav-bg)',
          ...(onHome && !pastHeroHalf
            ? { backdropFilter: 'none', WebkitBackdropFilter: 'none' }
            : {}),
        }}
      >
        <div
          className="nav-inner"
          style={{ padding: expanded ? '8px 16px' : '16px 8px 8px' }}
        >
          <div
            className="nav-promo"
            style={{
              opacity: promoOpacity,
              height: promoHeight,
            }}
          >
            <div className="nav-promo-line nav-promo-line-left" />
            <span className="nav-promo-text">
              {config.promoText}
            </span>
            <div className="nav-promo-line nav-promo-line-right" />
          </div>

          <div
            className="nav-pill"
            data-border="true"
            style={{ width: '100%', maxWidth: pillMaxWidth, backgroundColor: pillBg }}
          >
            <div className="nav-left">
              <button type="button" className="nav-hamburger-link" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
                <div className="nav-hamburger-icon">
                  {menuOpen ? (
                    <svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: 24, height: 24 }}>
                      <path d="M 6 6 L 18 18 M 18 6 L 6 18" fill="transparent" strokeLinecap="butt" strokeLinejoin="miter" strokeWidth="2.5" stroke="var(--nav-pill-icon)" />
                    </svg>
                  ) : (
                    <HamburgerIcon />
                  )}
                </div>
              </button>
              {!isCompact && !isMobile && (
                <div ref={labelRef} className="nav-page-label-wrap" onMouseEnter={handleDropdownEnter} onMouseLeave={handleDropdownLeave}>
                  <span className="nav-page-label">
                    {pathname === '/' ? 'HOME' : pathname === '/shop' ? 'SHOP' : pathname === '/about' ? 'ABOUT US' : pathname === '/contact' ? 'CONTACT US' : pathname.startsWith('/product/') ? 'PRODUCT DETAILS' : pathname.replace(/^\//, '').replace(/-/g, ' ').toUpperCase() || 'HOME'}
                  </span>
                </div>
              )}
              <div className="nav-spacer" />
            </div>

            <div className="nav-center">
              <Link to="/" className="nav-logo-container">
                <div className="nav-logo-svg">
                  <LogoSVG />
                </div>
                <span className="nav-logo-wordmark">NAVCCI</span>
              </Link>
            </div>

            <div className="nav-right">
              <button type="button" className="nav-profile-link" onClick={openProfile} aria-label="Open account sign-in">
                <div className="nav-profile-icon">
                  <ProfileIcon />
                </div>
              </button>
              <button type="button" className="nav-cart-link" onClick={openCart} aria-label="Open cart">
                <div className="nav-cart-icon">
                  <CartIcon />
                  {totalItems > 0 && <span className="nav-cart-badge">{totalItems}</span>}
                </div>
              </button>
            </div>
          </div>
        </div>
        {/* Scroll progress bar — fills as user scrolls through hero */}
        {pathname === '/' && (
          <div style={{ position: 'relative', width: '100%', height: 2, backgroundColor: 'transparent', overflow: 'hidden' }}>
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                height: '100%',
                width: `${heroProgress * 100}%`,
                backgroundColor: '#987000',
                transition: 'width 0.1s linear',
              }}
            />
          </div>
        )}
      </div>
      </div>

      {/* Fullscreen navigation menu — rendered outside nav-container to avoid overflow:clip */}
      <FullscreenMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* Page dropdown — rendered outside nav-container to avoid overflow:clip */}
      {!isCompact && !isMobile && (
        <div
          className={`nav-page-dropdown ${pageDropdownOpen ? 'nav-page-dropdown-open' : ''}`}
          style={{ top: dropdownPos.top, left: dropdownPos.left }}
          onMouseEnter={handleDropdownEnter}
          onMouseLeave={handleDropdownLeave}
        >
          <Link to="/" className="nav-page-dropdown-item" onClick={() => setPageDropdownOpen(false)}>HOME</Link>
          <Link to="/shop" className="nav-page-dropdown-item" onClick={() => setPageDropdownOpen(false)}>SHOP</Link>
          <Link to="/about" className="nav-page-dropdown-item" onClick={() => setPageDropdownOpen(false)}>ABOUT US</Link>
          <Link to="/contact" className="nav-page-dropdown-item" onClick={() => setPageDropdownOpen(false)}>CONTACT US</Link>
        </div>
      )}

      {profileOpen && (
        <div className="account-modal-backdrop" role="presentation" onMouseDown={() => setProfileOpen(false)}>
          <section
            className="account-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="account-modal-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button type="button" className="account-modal-close" onClick={() => setProfileOpen(false)} aria-label="Close sign-in">
              <span aria-hidden="true">&times;</span>
            </button>
            <p className="account-modal-kicker">NAVCCI ACCOUNT</p>
            <h2 id="account-modal-title">Welcome back</h2>
            <p className="account-modal-intro">Sign in to track orders, manage your details, and save your preferences.</p>

            <div className="account-modal-methods" role="tablist" aria-label="Sign-in method">
              <button
                type="button"
                role="tab"
                aria-selected={authMethod === 'mobile'}
                className={authMethod === 'mobile' ? 'is-active' : ''}
                onClick={() => { setAuthMethod('mobile'); setAuthError(''); }}
              >
                Mobile
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={authMethod === 'email'}
                className={authMethod === 'email' ? 'is-active' : ''}
                onClick={() => { setAuthMethod('email'); setAuthError(''); }}
              >
                Email
              </button>
            </div>

            {authMethod === 'mobile' ? (
              <form onSubmit={(event) => { event.preventDefault(); handleUnavailableLogin('Mobile OTP'); }}>
                <label className="account-modal-label" htmlFor="account-mobile">Mobile number</label>
                <div className="account-mobile-input">
                  <span>+91</span>
                  <input
                    id="account-mobile"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    placeholder="98765 43210"
                    value={mobile}
                    onChange={(event) => setMobile(event.target.value.replace(/\D/g, '').slice(0, 10))}
                    aria-describedby="account-mobile-help"
                  />
                </div>
                <p id="account-mobile-help" className="account-modal-help">We will send a one-time password to your number.</p>
                <button type="submit" className="account-modal-primary">Continue with mobile</button>
              </form>
            ) : (
              <form onSubmit={handleEmailLogin}>
                <label className="account-modal-label" htmlFor="account-email">Email address</label>
                <input
                  id="account-email"
                  className="account-modal-input"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
                <label className="account-modal-label" htmlFor="account-password">Password</label>
                <input
                  id="account-password"
                  className="account-modal-input"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
                <button type="submit" className="account-modal-primary" disabled={authLoading}>
                  {authLoading ? 'Signing in...' : 'Sign in with email'}
                </button>
              </form>
            )}

            {authError && <p className="account-modal-error" role="alert">{authError}</p>}

            <div className="account-modal-divider"><span>or</span></div>
            <div className="account-modal-socials">
              <button type="button" className="account-modal-social account-modal-google" onClick={() => handleUnavailableLogin('Google')}>
                <GoogleMark />
                <span>Google</span>
              </button>
              <button type="button" className="account-modal-social account-modal-apple" onClick={() => handleUnavailableLogin('Apple ID')}>
                <AppleMark />
                <span>Apple ID</span>
              </button>
            </div>
            <p className="account-modal-register">
              New to NAVCCI? <Link to="/register" onClick={() => setProfileOpen(false)}>Create an account</Link>
            </p>
          </section>
        </div>
      )}
    </>
  );
}
