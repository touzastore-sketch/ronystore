export type Language = 'ar' | 'en';

export type ProductCategory = 'lingerie' | 'couple_games' | 'care_pedicure';

export type ViewType = 
  | 'home'
  | 'shop'
  | 'product_detail'
  | 'checkout'
  | 'account'
  | 'orders'
  | 'order_detail'
  | 'wishlist'
  | 'search'
  | 'stylist';

export interface ProductColor {
  nameAr: string;
  nameEn: string;
  hex: string;
  value: string;
}

export interface Product {
  id: string;
  nameAr: string;
  nameEn: string;
  subtitleAr?: string;
  subtitleEn?: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  isSale?: boolean;
  inStock: boolean;
  images: string[];
  colors: ProductColor[];
  sizes: string[];
  descriptionAr: string;
  descriptionEn: string;
  specsAr: string[];
  specsEn: string[];
  careGuideAr: string[];
  careGuideEn: string[];
  fabricAr?: string;
  fabricEn?: string;
  tagAr?: string;
  tagEn?: string;
}

export interface CartItem {
  id: string;
  product: Product;
  selectedColor: ProductColor;
  selectedSize: string;
  quantity: number;
}

export type OrderStatus = 'placed' | 'processing' | 'shipped' | 'out_for_delivery' | 'delivered';

export interface TrackingStep {
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  date: string;
  completed: boolean;
  current?: boolean;
}

export interface OrderItem {
  product: Product;
  colorNameAr: string;
  colorNameEn: string;
  colorHex: string;
  size: string;
  quantity: number;
  price: number;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  email: string;
  governorate: string;
  city: string;
  street: string;
  landmark?: string;
  notes?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  status: OrderStatus;
  paymentMethod: 'cod' | 'card' | 'vodafone_cash';
  shippingMethod: 'standard' | 'express';
  shippingAddress: ShippingAddress;
  trackingSteps: TrackingStep[];
  isDiscreetPackaging: boolean;
  notes?: string;
  whatsappUrl?: string;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  tier: string;
  points: number;
  defaultAddress: ShippingAddress;
}
