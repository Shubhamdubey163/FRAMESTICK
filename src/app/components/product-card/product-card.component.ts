import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss',
})
export class ProductCardComponent {
  private cart = inject(CartService);

  @Input({ required: true }) product!: Product;
  @Input() showRating = false;

  formatPrice(price: number): string {
    return price.toLocaleString('en-IN');
  }

  addToCart(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    if (this.product.soldOut) return;
    const size = this.product.sizes?.[0];
    if (!size) return;
    this.cart.addToCart(this.product, size, 1);
  }
}
