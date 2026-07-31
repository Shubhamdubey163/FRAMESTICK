import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/product.model';
import { ProductCardComponent } from '../product-card/product-card.component';

@Component({
  selector: 'app-product-section',
  standalone: true,
  imports: [CommonModule, RouterLink, ProductCardComponent],
  templateUrl: './product-section.component.html',
  styleUrl: './product-section.component.scss',
})
export class ProductSectionComponent {
  @Input({ required: true }) sectionId!: string;
  @Input({ required: true }) title!: string;
  @Input() subtitle = '';
  @Input({ required: true }) products!: Product[];
  @Input() showRating = false;
  @Input() showViewAll = true;
  @Input() collectionSlug = '';
  /** Full path e.g. /collection/stickers or /page/bottles */
  @Input() viewAllLink = '';

  currentPage = 0;
  itemsPerPage = 4;

  get totalPages(): number {
    return Math.ceil(this.products.length / this.getItemsPerPage());
  }

  get visibleProducts(): Product[] {
    const perPage = this.getItemsPerPage();
    const start = this.currentPage * perPage;
    return this.products.slice(start, start + perPage);
  }

  getItemsPerPage(): number {
    if (typeof window !== 'undefined') {
      if (window.innerWidth < 640) return 2;
      if (window.innerWidth < 1024) return 3;
    }
    return this.itemsPerPage;
  }

  next(): void {
    if (this.currentPage < this.totalPages - 1) {
      this.currentPage++;
    }
  }

  prev(): void {
    if (this.currentPage > 0) {
      this.currentPage--;
    }
  }
}
