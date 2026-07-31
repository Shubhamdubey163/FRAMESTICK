import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { ProductService } from '../../services/product.service';
import { OfferStoreService } from '../../services/offer-store.service';
import { GLUE_TAPE_ADDON } from '../../data/dummy-data';

@Component({
  selector: 'app-cart-drawer',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './cart-drawer.component.html',
  styleUrl: './cart-drawer.component.scss',
})
export class CartDrawerComponent {
  cartService = inject(CartService);
  private productService = inject(ProductService);
  private offerStore = inject(OfferStoreService);

  get upsell() {
    const combos = this.productService.getCombos();
    return combos[3] ?? combos[0];
  }
  glueAddon = GLUE_TAPE_ADDON;
  glueSelected = signal(false);
  activeTab = signal<'cart' | 'offers'>('cart');
  lastOrderId = signal<string | null>(null);
  couponInput = '';

  get visibleOffers() {
    return this.offerStore.getVisibleOffers();
  }

  close(): void {
    this.cartService.closeCart();
  }

  removeItem(itemId: string): void {
    this.cartService.removeItem(itemId);
  }

  decreaseQty(itemId: string, qty: number): void {
    this.cartService.updateQuantity(itemId, qty - 1);
  }

  increaseQty(itemId: string, qty: number): void {
    this.cartService.updateQuantity(itemId, qty + 1);
  }

  addUpsell(): void {
    const product = this.upsell;
    if (product) {
      this.cartService.addToCart(product, product.sizes[0], 1);
    }
  }

  applyCoupon(): void {
    if (!this.couponInput.trim()) return;
    const ok = this.cartService.applyCoupon(this.couponInput);
    if (ok) this.couponInput = '';
  }

  clearCoupon(): void {
    this.cartService.clearCoupon();
    this.couponInput = '';
  }

  checkout(): void {
    const extra = this.glueSelected() ? this.glueAddon.price : 0;
    const orderId = this.cartService.checkout(extra);
    if (orderId) {
      this.lastOrderId.set(orderId);
      this.glueSelected.set(false);
      this.couponInput = '';
    }
  }

  clearOrderSuccess(): void {
    this.lastOrderId.set(null);
  }

  formatPrice(price: number): string {
    return price.toLocaleString('en-IN');
  }

  get cartPayable(): number {
    return this.cartService.payableTotal() + (this.glueSelected() ? this.glueAddon.price : 0);
  }

  get progressPercent(): number {
    const count = this.cartService.itemCount();
    if (count >= 20) return 100;
    if (count >= 14) return 75;
    if (count >= 10) return 50;
    if (count >= 6) return 25;
    return Math.min((count / 6) * 25, 25);
  }
}
