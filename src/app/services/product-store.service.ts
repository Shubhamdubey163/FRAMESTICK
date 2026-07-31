import { Injectable, inject, signal } from '@angular/core';
import { Product, ProductSize } from '../models/product.model';
import { ProductFormData } from '../models/admin.model';
import { getDefaultProductDetails } from '../utils/product-details-defaults';
import { INITIAL_PRODUCTS } from '../data/dummy-data';
import { StorageService } from './storage.service';
import { idbGet, idbSet } from '../utils/idb-storage';

const PRODUCTS_KEY = 'poster_art_products';

const DEFAULT_SIZES: Record<string, ProductSize[]> = {
  combos: [
    { id: 'a4', label: '(A4) 9 x 12 Inch', dimensions: '0.9 x 1 ft', price: 999, originalPrice: 2499 },
    { id: 'a3', label: '(A3) 12 × 18 Inch', dimensions: '1 × 1.5 ft', price: 1299, originalPrice: 2999 },
  ],
  'split-posters': [
    { id: 'a3', label: '(A3) 12 × 18 Inch', dimensions: '1 × 1.5 ft', price: 499, originalPrice: 999 },
  ],
  posters: [
    { id: 'a4', label: '(A4) 9 x 12 Inch', dimensions: '0.9 x 1 ft', price: 199, originalPrice: 399 },
    { id: 'a3', label: '(A3) 12 × 18 Inch', dimensions: '1 × 1.5 ft', price: 299, originalPrice: 499 },
  ],
  kids: [
    { id: 'a4', label: '(A4) 9 x 12 Inch', dimensions: '0.9 x 1 ft', price: 199, originalPrice: 399 },
    { id: 'a3', label: '(A3) 12 × 18 Inch', dimensions: '1 × 1.5 ft', price: 299, originalPrice: 499 },
  ],
  stickers: [
    { id: 'standard', label: 'Standard Sticker Pack', dimensions: 'Assorted sizes', price: 149, originalPrice: 299 },
  ],
  'wall-frames': [
    { id: 'medium', label: '12 x 16 Inch', dimensions: '1 x 1.3 ft', price: 799, originalPrice: 1299 },
  ],
  'laptop-skins': [
    { id: 'standard', label: 'Standard Size', dimensions: 'Universal fit', price: 899, originalPrice: 1299 },
  ],
  'mobile-skins': [
    { id: 'standard', label: 'Universal Mobile', dimensions: 'All models', price: 699, originalPrice: 999 },
  ],
};

type StoredProduct = Omit<Product, 'images'> & { images?: string[] };

@Injectable({ providedIn: 'root' })
export class ProductStoreService {
  private storage = inject(StorageService);
  private products = signal<Product[]>(this.loadFromLocalStorageFallback());
  private persistChain: Promise<void> = Promise.resolve();
  private readyResolve!: () => void;
  readonly ready: Promise<void> = new Promise((resolve) => {
    this.readyResolve = resolve;
  });

  readonly allProducts = this.products.asReadonly();

  constructor() {
    void this.hydrate();
  }

  /** Prefer IndexedDB; migrate old localStorage products once. */
  private async hydrate(): Promise<void> {
    try {
      const fromIdb = await idbGet<StoredProduct[]>(PRODUCTS_KEY);
      if (fromIdb?.length) {
        this.products.set(this.normalizeList(fromIdb));
        this.storage.remove(PRODUCTS_KEY);
        this.readyResolve();
        return;
      }

      const fromLs = this.storage.get<StoredProduct[]>(PRODUCTS_KEY);
      if (fromLs?.length) {
        const list = this.normalizeList(fromLs);
        this.products.set(list);
        await this.writeIdb(list);
        this.storage.remove(PRODUCTS_KEY);
        this.readyResolve();
        return;
      }

      const seed = this.normalizeList(INITIAL_PRODUCTS);
      this.products.set(seed);
      await this.writeIdb(seed);
      this.readyResolve();
    } catch (e) {
      console.warn('Product hydrate failed', e);
      this.readyResolve();
    }
  }

  private loadFromLocalStorageFallback(): Product[] {
    const saved = this.storage.get<StoredProduct[]>(PRODUCTS_KEY);
    if (saved?.length) {
      const valid = this.normalizeList(saved);
      if (valid.length) return valid;
    }
    return this.normalizeList(INITIAL_PRODUCTS);
  }

  private normalizeList(list: StoredProduct[]): Product[] {
    return list
      .filter((p) => p?.id && p?.title && p?.slug && p?.category)
      .map((p) => ({
        ...p,
        image: p.image,
        images: p.images?.length ? p.images : p.image ? [p.image] : [],
      }));
  }

  /** Persist without duplicating image bytes in `images` array. */
  private toStored(list: Product[]): StoredProduct[] {
    return list.map(({ images: _images, ...rest }) => rest);
  }

  private async writeIdb(list: Product[]): Promise<void> {
    await idbSet(PRODUCTS_KEY, this.toStored(list));
    this.storage.remove(PRODUCTS_KEY);
  }

  private persist(): void {
    const snapshot = this.products();
    this.persistChain = this.persistChain
      .catch(() => undefined)
      .then(() => this.writeIdb(snapshot));
  }

  /** Await after add/update so UI can show storage errors. */
  async persistNow(): Promise<void> {
    const snapshot = this.products();
    try {
      await this.writeIdb(snapshot);
    } catch {
      throw new Error('Could not save products — try a smaller image or use Image URL');
    }
  }

  getAll(): Product[] {
    return this.products();
  }

  getByCategory(category: string): Product[] {
    return this.products().filter((p) => p.category === category);
  }

  /** Theme pages: match subcategory, or legacy products that used theme as category */
  getBySubcategory(slug: string): Product[] {
    return this.products().filter(
      (p) => p.subcategory === slug || (!p.subcategory && p.category === slug)
    );
  }

  getBySlug(slug: string): Product | undefined {
    return this.products().find((p) => p.slug === slug);
  }

  getById(id: number): Product | undefined {
    return this.products().find((p) => p.id === id);
  }

  private nextUniqueId(): number {
    const ids = this.products().map((p) => p.id);
    const max = ids.length ? Math.max(...ids) : 0;
    return Math.max(max + 1, Date.now());
  }

  addProduct(data: ProductFormData): Product {
    let id = this.nextUniqueId();
    while (this.products().some((p) => p.id === id)) {
      id += 1;
    }
    const slug = this.slugify(data.title);
    const sizes = this.buildSizes(data.category, data.price, data.originalPrice);

    const product: Product = {
      id,
      slug,
      title: data.title,
      image: data.image,
      images: [data.image],
      price: data.price,
      originalPrice: data.originalPrice,
      sizes,
      category: data.category,
      subcategory: data.subcategory?.trim() || undefined,
      description: data.description,
      onSale: data.onSale,
      soldOut: data.soldOut,
      detailSpec: data.detailSpec ?? getDefaultProductDetails(data.category),
    };

    this.products.update((list) => [...list, product]);
    this.persist();
    return product;
  }

  async addProductAsync(data: ProductFormData): Promise<Product> {
    let id = this.nextUniqueId();
    while (this.products().some((p) => p.id === id)) {
      id += 1;
    }
    const slug = this.slugify(data.title);
    const sizes = this.buildSizes(data.category, data.price, data.originalPrice);

    const product: Product = {
      id,
      slug,
      title: data.title,
      image: data.image,
      images: [data.image],
      price: data.price,
      originalPrice: data.originalPrice,
      sizes,
      category: data.category,
      subcategory: data.subcategory?.trim() || undefined,
      description: data.description,
      onSale: data.onSale,
      soldOut: data.soldOut,
      detailSpec: data.detailSpec ?? getDefaultProductDetails(data.category),
    };

    this.products.update((list) => [...list, product]);
    await this.persistNow();
    return product;
  }

  deleteProduct(id: number): void {
    this.products.update((list) => list.filter((p) => p.id !== id));
    this.persist();
  }

  toggleSoldOut(id: number): void {
    this.products.update((list) =>
      list.map((p) => (p.id === id ? { ...p, soldOut: !p.soldOut } : p))
    );
    this.persist();
  }

  updateProduct(id: number, data: ProductFormData): void {
    this.products.update((list) =>
      list.map((p) => {
        if (p.id !== id) return p;
        return {
          ...p,
          title: data.title.trim(),
          description: data.description.trim() || p.description,
          price: data.price,
          originalPrice: data.originalPrice,
          category: data.category,
          subcategory: data.subcategory?.trim() || undefined,
          image: data.image.trim(),
          images: [data.image.trim()],
          onSale: data.onSale,
          soldOut: data.soldOut,
          sizes: this.buildSizes(data.category, data.price, data.originalPrice),
          detailSpec: data.detailSpec ?? getDefaultProductDetails(data.category),
        };
      })
    );
    this.persist();
  }

  async updateProductAsync(id: number, data: ProductFormData): Promise<void> {
    this.products.update((list) =>
      list.map((p) => {
        if (p.id !== id) return p;
        return {
          ...p,
          title: data.title.trim(),
          description: data.description.trim() || p.description,
          price: data.price,
          originalPrice: data.originalPrice,
          category: data.category,
          subcategory: data.subcategory?.trim() || undefined,
          image: data.image.trim(),
          images: [data.image.trim()],
          onSale: data.onSale,
          soldOut: data.soldOut,
          sizes: this.buildSizes(data.category, data.price, data.originalPrice),
          detailSpec: data.detailSpec ?? getDefaultProductDetails(data.category),
        };
      })
    );
    await this.persistNow();
  }

  search(query: string): Product[] {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return this.products().filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        (p.description?.toLowerCase().includes(q) ?? false) ||
        p.category.toLowerCase().includes(q) ||
        (p.subcategory?.toLowerCase().includes(q) ?? false) ||
        String(p.id).includes(q)
    );
  }

  /** Admin panel search: name, category, subcategory, id */
  adminSearch(query: string): Product[] {
    const q = query.trim().toLowerCase();
    const all = this.getAll();
    if (!q) return all;
    return all.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.subcategory?.toLowerCase().includes(q) ?? false) ||
        String(p.id).includes(q)
    );
  }

  private slugify(title: string): string {
    const base = title
      .toLowerCase()
      .replace(/[^a-z0-9\u0900-\u097F]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .slice(0, 60);
    return `${base || 'product'}-${Date.now()}`;
  }

  private buildSizes(
    category: string,
    price: number,
    originalPrice?: number
  ): ProductSize[] {
    const template = DEFAULT_SIZES[category] ?? DEFAULT_SIZES['posters'];
    return template.map((s, i) => ({
      ...s,
      price: i === 0 ? price : Math.round(price * (s.price / template[0].price)),
      originalPrice: originalPrice
        ? i === 0
          ? originalPrice
          : Math.round(originalPrice * ((s.originalPrice ?? s.price) / template[0].price))
        : s.originalPrice,
    }));
  }
}
