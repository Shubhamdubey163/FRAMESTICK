export interface ProductSize {
  id: string;
  label: string;
  dimensions: string;
  price: number;
  originalPrice?: number;
}

export interface ProductDetailSpec {
  categoryLabel: string;
  size: string;
  finish: string;
  material: string;
  quality: string;
  packaging: string;
  freeAccessories: string[];
  deliveryPrepaid: string;
  deliveryCod: string;
}

export interface Product {
  id: number;
  slug: string;
  title: string;
  image: string;
  images: string[];
  price: number;
  originalPrice?: number;
  sizes: ProductSize[];
  rating?: number;
  reviewCount?: number;
  onSale?: boolean;
  soldOut?: boolean;
  /** Main category — from header menus / collections (e.g. posters, combos) */
  category: string;
  /** Theme subcategory — from admin Category panel (e.g. religious) */
  subcategory?: string;
  description?: string;
  detailSpec?: ProductDetailSpec;
}

export interface CartItem {
  id: string;
  productId: number;
  slug: string;
  title: string;
  image: string;
  category: string;
  size: ProductSize;
  quantity: number;
  price: number;
  originalPrice?: number;
}

export interface Review {
  id: number;
  name: string;
  date: string;
  text: string;
  photo: string;
  verified?: boolean;
}

export interface NavItem {
  label: string;
  route: string;
  fragment?: string;
}

export interface Collection {
  slug: string;
  title: string;
  category: string;
  description?: string;
}

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'name-asc'
  | 'name-desc'
  | 'newest';
