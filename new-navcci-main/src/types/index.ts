export interface Product {
  id: string;
  name: string;
  category: 'FOR HIM' | 'FOR HER';
  volume: string;
  salePrice: number;
  originalPrice: number;
  discount: number;
  image: string;
  slug: string;
}

export interface ProductDetail extends Product {
  description: string;
  scentFeel: string;
  notesDescription: string;
  accordions: { title: string; content: string }[];
  notes: { title: string; description: string }[];
  images: string[];
}

export interface BrandDetail {
  stat: string;
  label: string;
  description: string;
}

export interface Category {
  name: string;
  slug: string;
  image: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  promoText: string;
  heroVideo: string;
  promoVideo: string;
  navItems: NavItem[];
  footerLinks: FooterLink[];
  policyLinks: FooterLink[];
  brandDetails: BrandDetail[];
  categories: Category[];
  emailPlaceholder: string;
  emailCta: string;
  copyright: string;
}

export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  href?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  disabled?: boolean;
}

export interface ProductCardProps {
  product: Product;
  className?: string;
  showThirdCard?: boolean;
}
