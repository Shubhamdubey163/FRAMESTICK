import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Collection, Product, SortOption } from '../../models/product.model';
import { CollectionService, CollectionFilters } from '../../services/collection.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { PageSubmenuComponent } from '../../components/page-submenu/page-submenu.component';

@Component({
  selector: 'app-collection',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, ProductCardComponent, PageSubmenuComponent],
  templateUrl: './collection.component.html',
  styleUrl: './collection.component.scss',
})
export class CollectionComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private collectionService = inject(CollectionService);

  collection: Collection | undefined;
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
      if (slug) {
        this.collection = this.collectionService.getCollection(slug);
        this.allProducts = this.collectionService.getProductsByCollection(slug);
        this.sort = 'featured';
        this.applySort();
      }
    });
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
