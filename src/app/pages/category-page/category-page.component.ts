import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Product, SortOption } from '../../models/product.model';
import { ProductStoreService } from '../../services/product-store.service';
import { CustomPageStoreService } from '../../services/custom-page-store.service';
import { CollectionService, CollectionFilters } from '../../services/collection.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { PageSubmenuComponent } from '../../components/page-submenu/page-submenu.component';

@Component({
  selector: 'app-category-page',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, ProductCardComponent, PageSubmenuComponent],
  templateUrl: './category-page.component.html',
  styleUrl: './category-page.component.scss',
})
export class CategoryPageComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private productStore = inject(ProductStoreService);
  private pageStore = inject(CustomPageStoreService);
  private collectionService = inject(CollectionService);

  pageTitle = '';
  pageDescription = '';
  pageSlug = '';
  allProducts: Product[] = [];
  sortedProducts: Product[] = [];
  sort: SortOption = 'featured';

  sortOptions = [
    { value: 'featured', label: 'Best Sales' },
    { value: 'price-desc', label: 'Price, high to low' },
    { value: 'price-asc', label: 'Price, low to high' },
    { value: 'newest', label: 'Newest Products' },
  ];

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      if (!slug) return;
      this.pageSlug = slug;
      const page = this.pageStore.getBySlug(slug);
      this.pageTitle = page?.title ?? this.formatSlug(slug);
      this.pageDescription = page?.description ?? '';
      this.allProducts = this.productStore.getBySubcategory(slug);
      this.sort = 'featured';
      this.applySort();
    });
  }

  private formatSlug(slug: string): string {
    return slug.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  }

  applySort(): void {
    const filters: CollectionFilters = {
      inStock: true,
      outOfStock: true,
      priceMin: null,
      priceMax: null,
      sort: this.sort,
    };
    this.sortedProducts = this.collectionService.filterAndSort(this.allProducts, filters);
  }
}
