export interface Order {
  id: string;
  date: string;
  total: number;
  items: OrderItem[];
  status: OrderStatus;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  statusMessage?: string;
  updatedAt?: string;
}

export type OrderStatus = 'pending' | 'approved' | 'rejected' | 'returned';

export interface OrderItem {
  productId: number;
  title: string;
  category: string;
  price: number;
  quantity: number;
}

export interface CategorySale {
  category: string;
  label: string;
  count: number;
  revenue: number;
}

export interface DashboardStats {
  totalEarnings: number;
  totalOrders: number;
  totalItemsSold: number;
  totalProfit: number;
  averageOrderValue: number;
  totalProducts: number;
  categorySales: CategorySale[];
  totalReturns: number;
  pendingOrders: number;
  mostSelling: ProductSalesRank | null;
  leastSelling: ProductSalesRank[];
}

export interface ProductSalesRank {
  productId: number;
  title: string;
  quantity: number;
  revenue: number;
}

export interface AdminUser {
  username: string;
  role: 'admin' | 'superadmin';
}

import { ProductDetailSpec } from './product.model';

export interface ProductFormData {
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  subcategory?: string;
  image: string;
  onSale: boolean;
  soldOut: boolean;
  detailSpec: ProductDetailSpec;
}

export interface HomeSectionConfig {
  id: string;
  title: string;
  subtitle?: string;
  collectionSlug: string;
  category: string;
  showRating: boolean;
  enabled: boolean;
  order: number;
}

export interface MenuItem {
  id: string;
  label: string;
  route: string;
  fragment?: string;
  enabled: boolean;
  order: number;
}

export interface HomeBanner {
  id: string;
  image: string;
  title?: string;
  link?: string;
  enabled: boolean;
  order: number;
}

/** Homepage banner auto-slider settings (admin-controlled) */
export type BannerSlideDirection = 'left' | 'right' | 'up' | 'down';

export interface BannerSliderSettings {
  /** Seconds each banner stays before changing */
  intervalSeconds: number;
  /** Slide animation direction */
  direction: BannerSlideDirection;
  /** Design frame width in px (e.g. 1974) */
  width: number;
  /** Design frame height in px (e.g. 941) */
  height: number;
}

export interface CustomPage {
  id: string;
  slug: string;
  title: string;
  description?: string;
  enabled: boolean;
}

export interface SubMenuItem {
  id: string;
  label: string;
  slug: string;
  parentSlug?: string;
  enabled: boolean;
  order: number;
}

export interface AnnouncementItem {
  id: string;
  text: string;
  /** Show on website top bar / public offers list */
  show: boolean;
  /** Coupon can be applied at checkout even if not shown publicly */
  active: boolean;
  /** Secret/public coupon code — only applied when active */
  couponCode?: string;
  /** Percent off when coupon is applied (e.g. 50) */
  discountPercent?: number;
  /** @deprecated use `show` — kept for localStorage migration */
  enabled?: boolean;
  order: number;
}

export interface SiteContent {
  brandName: string;
  logoUrl: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  footerTagline: string;
  newsletterTitle: string;
  newsletterText: string;
  contactEmail: string;
  contactPhone: string;
  contactInstagram: string;
  contactShippingNote: string;
  refundPolicy: string;
  privacyPolicy: string;
  termsAndConditions: string;
  shippingPolicy: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  order: number;
}
