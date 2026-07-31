import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product, ProductSize, ProductDetailSpec } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { resolveProductDetails } from '../../utils/product-details-defaults';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, ProductCardComponent],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss',
})
export class ProductDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  product: Product | undefined;
  relatedProducts: Product[] = [];
  selectedImage = 0;
  selectedSize!: ProductSize;
  quantity = 1;

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      if (slug) {
        this.product = this.productService.getBySlug(slug);
        if (this.product) {
          this.selectedSize = this.product.sizes[0];
          this.relatedProducts = this.productService.getRelated(this.product);
          this.selectedImage = 0;
          this.quantity = 1;
        }
      }
    });
  }

  selectSize(size: ProductSize): void {
    this.selectedSize = size;
  }

  selectImage(index: number): void {
    this.selectedImage = index;
  }

  decreaseQty(): void {
    if (this.quantity > 1) this.quantity--;
  }

  increaseQty(): void {
    this.quantity++;
  }

  addToCart(): void {
    if (!this.product || this.product.soldOut || !this.selectedSize) return;
    this.cartService.addToCart(this.product, this.selectedSize, this.quantity);
  }

  buyNow(): void {
    if (!this.product || this.product.soldOut) return;
    this.addToCart();
  }

  formatPrice(price: number): string {
    return price.toLocaleString('en-IN');
  }

  get details(): ProductDetailSpec | null {
    return this.product ? resolveProductDetails(this.product) : null;
  }
}
