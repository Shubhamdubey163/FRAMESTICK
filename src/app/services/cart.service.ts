import { Injectable, Injector, signal, computed, inject } from '@angular/core';
import { CartItem, Product, ProductSize } from '../models/product.model';
import { OrderStoreService } from './order-store.service';
import { OfferStoreService } from './offer-store.service';

@Injectable({ providedIn: 'root' })
export class CartService {
  private injector = inject(Injector);
  private offerStore = inject(OfferStoreService);
  private items = signal<CartItem[]>([]);
  isOpen = signal(false);

  private appliedCoupon = signal<{
    code: string;
    percent: number;
    offerText: string;
  } | null>(null);
  couponError = signal('');

  readonly cartItems = this.items.asReadonly();
  readonly appliedCouponInfo = this.appliedCoupon.asReadonly();

  readonly itemCount = computed(() =>
    this.items().reduce((sum, item) => sum + item.quantity, 0)
  );
  readonly subtotal = computed(() =>
    this.items().reduce((sum, item) => sum + item.price * item.quantity, 0)
  );
  /** @deprecated use subtotal — kept for existing templates */
  readonly total = this.subtotal;

  readonly discountProgress = computed(() => {
    const count = this.itemCount();
    if (count >= 20) return { current: 50, next: null, remaining: 0, message: 'You unlocked 50% discount!' };
    if (count >= 14) return { current: 40, next: 50, remaining: 20 - count, message: `Add ${20 - count} more to get a 50% discount` };
    if (count >= 10) return { current: 30, next: 40, remaining: 14 - count, message: `Add ${14 - count} more to get a 40% discount` };
    if (count >= 6) return { current: 20, next: 30, remaining: 10 - count, message: `Add ${10 - count} more to get a 30% discount` };
    return { current: 0, next: 20, remaining: 6 - count, message: `Add ${6 - count} more to get a 20% discount on this order` };
  });

  /** Best of quantity-tier discount and active coupon */
  readonly effectiveDiscountPercent = computed(() => {
    const qty = this.discountProgress().current;
    const coupon = this.appliedCoupon()?.percent ?? 0;
    return Math.max(qty, coupon);
  });

  readonly discountAmount = computed(() => {
    const pct = this.effectiveDiscountPercent();
    if (pct <= 0) return 0;
    return Math.round((this.subtotal() * pct) / 100);
  });

  readonly payableTotal = computed(() => Math.max(0, this.subtotal() - this.discountAmount()));

  openCart(): void {
    this.isOpen.set(true);
    document.body.style.overflow = 'hidden';
  }

  closeCart(): void {
    this.isOpen.set(false);
    document.body.style.overflow = '';
  }

  addToCart(product: Product, size: ProductSize, quantity = 1): void {
    if (product.soldOut) return;

    const existing = this.items().find(
      (item) => item.productId === product.id && item.size.id === size.id
    );

    if (existing) {
      this.items.update((items) =>
        items.map((item) =>
          item.id === existing.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      );
    } else {
      const newItem: CartItem = {
        id: `${product.id}-${size.id}-${Date.now()}`,
        productId: product.id,
        slug: product.slug,
        title: product.title,
        image: product.image,
        category: product.category,
        size,
        quantity,
        price: size.price,
        originalPrice: size.originalPrice ?? product.originalPrice,
      };
      this.items.update((items) => [...items, newItem]);
    }

    this.openCart();
  }

  removeItem(itemId: string): void {
    this.items.update((items) => items.filter((item) => item.id !== itemId));
  }

  updateQuantity(itemId: string, quantity: number): void {
    if (quantity < 1) {
      this.removeItem(itemId);
      return;
    }
    this.items.update((items) =>
      items.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    );
  }

  applyCoupon(code: string): boolean {
    this.couponError.set('');
    const offer = this.offerStore.findActiveByCoupon(code);
    if (!offer) {
      this.couponError.set('Invalid or inactive coupon code');
      this.appliedCoupon.set(null);
      return false;
    }
    this.appliedCoupon.set({
      code: offer.couponCode!.toUpperCase(),
      percent: offer.discountPercent!,
      offerText: offer.text,
    });
    return true;
  }

  clearCoupon(): void {
    this.appliedCoupon.set(null);
    this.couponError.set('');
  }

  checkout(extraAmount = 0): string | null {
    const items = this.items();
    if (!items.length) return null;
    const total = this.payableTotal() + extraAmount;
    const order = this.injector.get(OrderStoreService).placePendingOrder(items, total);
    this.items.set([]);
    this.clearCoupon();
    this.closeCart();
    return order.id;
  }
}
