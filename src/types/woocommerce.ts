export interface WcProduct {
  id: number;
  name: string;
  slug: string;
  permalink: string;
  description: string;
  short_description: string;
  price: string;
  regular_price: string;
  sale_price: string;
  on_sale: boolean;
  images: WcProductImage[];
  categories: WcProductCategory[];
  meta_data: WcProductMeta[];
  attributes: WcProductAttribute[];
  stock_status: string;
  average_rating: string;
  rating_count: number;
  date_created: string;
  date_modified: string;
}

export interface WcProductImage {
  id: number;
  src: string;
  name: string;
  alt: string;
}

export interface WcProductCategory {
  id: number;
  name: string;
  slug: string;
  image: WcProductImage | null;
}

export interface WcProductMeta {
  key: string;
  value: unknown;
}

export interface WcProductAttribute {
  id: number;
  name: string;
  option: string;
}

export interface WcCategory {
  id: number;
  name: string;
  slug: string;
  parent: number;
  description: string;
  display: string;
  image: WcProductImage | null;
  count: number;
}

export interface WcCartItem {
  key: string;
  id: number;
  quantity: number;
  name: string;
  short_description: string;
  description: string;
  price: string;
  images: WcProductImage[];
  totals: WcCartTotals;
}

export interface WcCartTotals {
  total_items: string;
  total_items_tax: string;
  total_fees: string;
  total_fees_tax: string;
  total_discount: string;
  total_discount_tax: string;
  total_shipping: string;
  total_shipping_tax: string;
  total_price: string;
  total_tax: string;
  currency_minor_unit: number;
}

export interface WcCart {
  items: WcCartItem[];
  totals: WcCartTotals;
  items_count: number;
  needs_shipping: boolean;
}

export interface WcStoreAddress {
  first_name: string;
  last_name: string;
  company?: string;
  address_1: string;
  address_2?: string;
  city: string;
  state: string;
  postcode: string;
  country: string;
  email?: string;
  phone?: string;
}

export interface WcPaymentResult {
  payment_status: string;
  payment_details?: { key: string; value: string }[];
  redirect_url?: string;
}

/** Response from POST /wc/store/v1/checkout. */
export interface WcStoreCheckoutResponse {
  order_id: number;
  status: string;
  order_key?: string;
  order_number?: string;
  customer_id?: number;
  payment_method?: string;
  payment_result?: WcPaymentResult;
}

/** Order as returned by GET /wc/store/v1/order/{id}. */
export interface WcStoreOrder {
  id: number;
  status: string;
  items: WcStoreOrderItem[];
  totals: WcStoreOrderTotals;
  billing_address: WcStoreAddress;
  shipping_address: WcStoreAddress;
  needs_payment?: boolean;
}

export interface WcStoreOrderItem {
  key: string;
  id: number;
  quantity: number;
  name: string;
  images?: WcProductImage[];
  totals: {
    line_total: string;
    currency_minor_unit: number;
  };
}

export interface WcStoreOrderTotals {
  total_items: string;
  total_shipping: string;
  total_price: string;
  total_tax: string;
  total_discount: string;
  currency_code: string;
  currency_minor_unit: number;
}

export interface WcOrder {
  id: number;
  number: string;
  status: string;
  total: string;
  date_created: string;
  line_items: WcOrderLineItem[];
  shipping: WcOrderAddress;
  billing: WcOrderAddress;
}

export interface WcOrderLineItem {
  id: number;
  name: string;
  quantity: number;
  total: string;
  image: WcProductImage;
}

export interface WcOrderAddress {
  first_name: string;
  last_name: string;
  address_1: string;
  address_2: string;
  city: string;
  state: string;
  postcode: string;
  country: string;
  email: string;
  phone: string;
}

export interface WcCustomer {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  role: string;
  username: string;
}

export interface JwtAuthResponse {
  token: string;
  user_email: string;
  user_nicename: string;
  user_display_name: string;
}
