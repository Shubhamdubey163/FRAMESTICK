import { Injectable } from '@angular/core';
import { Product, Collection, SortOption } from '../models/product.model';
import { COLLECTIONS } from '../data/dummy-data';
import { ProductStoreService } from './product-store.service';

export interface CollectionFilters {
  inStock: boolean;
  outOfStock: boolean;
  priceMin: number | null;
  priceMax: number | null;
  sort: SortOption;
}

@Injectable({ providedIn: 'root' })
export class CollectionService {
  constructor(private productStore: ProductStoreService) {}

  getAllCollections(): Collection[] {
    return COLLECTIONS;
  }

  getCollection(slug: string): Collection | undefined {
    return COLLECTIONS.find((c) => c.slug === slug);
  }

  getProductsByCollection(slug: string): Product[] {
    const collection = this.getCollection(slug);
    if (!collection) return [];
    return this.productStore.getByCategory(collection.category);
  }

  getPriceRange(products: Product[]): { min: number; max: number } {
    if (!products.length) return { min: 0, max: 0 };
    const prices = products.map((p) => p.price);
    return { min: Math.min(...prices), max: Math.max(...prices) };
  }

  filterAndSort(products: Product[], filters: CollectionFilters): Product[] {
    let result = [...products];

    if (filters.inStock && !filters.outOfStock) {
      result = result.filter((p) => !p.soldOut);
    } else if (filters.outOfStock && !filters.inStock) {
      result = result.filter((p) => p.soldOut);
    }

    if (filters.priceMin !== null) {
      result = result.filter((p) => p.price >= filters.priceMin!);
    }
    if (filters.priceMax !== null) {
      result = result.filter((p) => p.price <= filters.priceMax!);
    }

    switch (filters.sort) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'name-desc':
        result.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case 'newest':
        result.sort((a, b) => b.id - a.id);
        break;
      default:
        break;
    }

    return result;
  }
}
