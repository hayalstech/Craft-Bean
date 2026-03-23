// Product types
export interface Product {
  id: string;
  title: string;
  handle: string;
  subtitle: string;
  description: string;
  thumbnail: string;
  metadata: {
    origin: string;
    roast_level: string;
    tasting_notes: string[];
  };
  variants: ProductVariant[];
}

export interface ProductVariant {
  id: string;
  title: string;
  prices: Price[];
  inventory_quantity?: number;
}

export interface Price {
  amount: number;
  currency_code: string;
}

// Cart types
export interface CartItem {
  id: string;
  title: string;
  handle: string;
  thumbnail: string;
  variantId: string;
  variantTitle: string;
  price: number;
  quantity: number;
}

export interface Cart {
  id: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
}

// Order types
export interface Order {
  id: string;
  status: 'pending' | 'completed' | 'canceled' | 'refunded';
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  shippingAddress: Address;
  paymentStatus: 'pending' | 'captured' | 'refunded' | 'failed';
  createdAt: string;
}

export interface Address {
  firstName: string;
  lastName: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  zip: string;
  country?: string;
  email: string;
  phone?: string;
}

// Blog types
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  author: string;
  date: string;
  excerpt: string;
  content: ContentBlock[];
  image: string;
  relatedProducts?: string[];
}

export interface ContentBlock {
  _type: 'block';
  children: { _type: 'span'; text: string }[];
}

// Analytics types
export interface AnalyticsItem {
  item_id: string;
  item_name: string;
  price: number;
  quantity?: number;
  item_category?: string;
  item_variant?: string;
}

export interface AnalyticsEvent {
  action: string;
  category?: string;
  label?: string;
  value?: number;
  items?: AnalyticsItem[];
  transaction_id?: string;
  currency?: string;
}
