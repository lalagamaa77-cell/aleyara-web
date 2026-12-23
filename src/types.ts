export type TabKey = 'home' | 'catalog' | 'loyca' | 'testi' | 'cart' | 'howto' | 'admin';

export type PaymentMethodId = 'qris' | 'dana' | 'gopay' | 'shopeepay' | 'bank';

export type StockStatus = 'ready' | 'limited' | 'empty';

export interface PriceOption {
  id: string;
  duration: string;
  price: number; // in Rupiah (e.g., 40000)
  note?: string;
}

export interface ProductPlan {
  id: string;
  name: string;
  options: PriceOption[];
}

export interface ProductAddon {
  id: string;
  name: string;
  price: number;
  note?: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  brandColor: string;
  textColor?: string;
  initials: string;
  simpleIconKey?: string;
  plans: ProductPlan[];
  addons?: ProductAddon[];
  notes?: string[];
  badge?: string;
  sortOrder?: number;
  active?: boolean;
}

export interface CategoryInfo {
  id: string;
  name: string;
  emoji: string;
  shortDesc: string;
  pastelBg: string;
  pastelBorder: string;
  pastelGlow: string;
  accentColor: string;
  iconName:
    | 'book'
    | 'tv'
    | 'clapper'
    | 'palette'
    | 'music'
    | 'film'
    | 'sparkles';
}

export interface CartItem {
  cartKey: string;
  productId: string;
  productSlug: string;
  productName: string;
  brandColor: string;
  textColor?: string;
  initials: string;
  simpleIconKey?: string;
  planName: string;
  duration: string;
  unitPrice: number;
  addons: { name: string; price: number }[];
  quantity: number;
}

export interface PaymentMethodConfig {
  id: PaymentMethodId;
  label: string;
  shortLabel: string;
  accountNumber: string;
  accountName: string;
  bankName?: string;
  qrisImage?: string;
}

export interface LoycaItem {
  id: string;
  title: string;
  stampsRequired: number;
  priceLabel: string;
  description: string;
  sortOrder: number;
  active: boolean;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface StockItem {
  id: string;
  appName: string;
  category: string;
  status: StockStatus;
  quantityLabel: string;
  note: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface Testimonial {
  id: string;
  authorUid: string;
  customerName: string;
  appBought: string;
  rating: number;
  message: string;
  createdAtMs: number;
  updatedAtMs: number;
}
