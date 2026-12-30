import type { SiteConfig } from '../types';

export const siteConfig: SiteConfig = {
  brandName: 'NAVCCI',
  tagline: 'Private Luxury Fragrances',
  promoText: 'Complimentary Discovery Samples with Every Order',
  heroVideo: 'https://framerusercontent.com/assets/mLRh8urVB7NFwkLvOTnFqAQjjog.mp4',
  promoVideo: 'https://framerusercontent.com/assets/mLRh8urVB7NFwkLvOTnFqAQjjog.mp4',
  navItems: [
    { label: 'Shop', href: '#bestsellers' },
    { label: 'All Fragrances', href: '#bestsellers' },
    { label: 'For Her', href: '#bestsellers' },
    { label: 'For Him', href: '#bestsellers' },
    { label: 'Unisex', href: '#bestsellers' },
  ],
  footerLinks: [
    { label: 'SHOP', href: '#bestsellers' },
    { label: 'MY ACCOUNT', href: '#' },
    { label: 'FAQ', href: '#' },
    { label: 'CONTACT US', href: '#' },
  ],
  policyLinks: [
    { label: 'PRIVACY POLICY', href: '#' },
    { label: 'REFUND POLICY', href: '#' },
  ],
  brandDetails: [
    { stat: '04', label: 'OLFACTORY FAMILIES', description: 'Four distinct scent families to explore' },
    { stat: '30%', label: 'EDP CONCENTRATION', description: 'Long-lasting eau de parfum intensity' },
    { stat: 'Rare', label: 'BATCHES, BY DESIGN', description: 'Limited quantities, crafted with intention' },
    { stat: 'Gift', label: 'SAMPLE IN EVERY ORDER', description: 'Discovery samples with every purchase' },
  ],
  categories: [
    { name: 'For Her', slug: 'for-her', image: '/images/xoom-lady-dusty-rose.webp', href: '/shop' },
    { name: 'For Him', slug: 'for-him', image: '/images/musky-forest-luxury.webp', href: '/shop' },
  ],
  emailPlaceholder: 'eMAIL ADDRESS',
  emailCta: 'STAY UPDATED',
  copyright: '\u00A9 2026 NAVCCI. All rights reserved.',
};
