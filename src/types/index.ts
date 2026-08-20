export interface Product {
  id: string;
  name: string;
  category: 'FOR HIM' | 'FOR HER' | 'UNISEX';
  volume: string;
  salePrice: number;
  originalPrice: number;
  discount: number;
  image: string;
  images?: string[];
  slug: string;
  scentFeel?: string;
}

/** One stage of the fragrance's development. `caption` is the short line shown
 *  on the card; `detail` is the full note list used in the accordion. */
export interface FragranceNote {
  title: string;
  caption: string;
  detail: string;
  image: string;
}

export interface ProductDetail extends Product {
  description: string;
  scentFeel: string;
  notesDescription: string;
  accordions: { title: string; content: string }[];
  notes: FragranceNote[];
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

export interface CartItem {
  id: string;
  name: string;
  category: string;
  salePrice: number;
  originalPrice: number;
  image: string;
  scentFeel?: string;
  quantity: number;
}
