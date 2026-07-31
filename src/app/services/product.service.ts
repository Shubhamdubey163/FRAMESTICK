import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductStoreService } from './product-store.service';

@Injectable({ providedIn: 'root' })
export class ProductService {
  constructor(private store: ProductStoreService) {}

  getAll(): Product[] {
    return this.store.getAll();
  }

  getBySlug(slug: string): Product | undefined {
    return this.store.getBySlug(slug);
  }

  getById(id: number): Product | undefined {
    return this.store.getById(id);
  }

  getRelated(product: Product, limit = 4): Product[] {
    return this.store
      .getAll()
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, limit);
  }

  getCombos() { return this.store.getByCategory('combos'); }
  getSplitPosters() { return this.store.getByCategory('split-posters'); }
  getBestsellers() { return this.store.getByCategory('posters'); }
  getWallFrames() { return this.store.getByCategory('wall-frames'); }
  getLaptopSkins() { return this.store.getByCategory('laptop-skins'); }
  getMobileSkins() { return this.store.getByCategory('mobile-skins'); }
}
