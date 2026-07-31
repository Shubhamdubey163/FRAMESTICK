import { Injectable, inject, signal } from '@angular/core';
import { HomeBanner } from '../models/admin.model';
import { StorageService } from './storage.service';

const BANNERS_KEY = 'poster_art_banners';

const DEFAULT_BANNERS: HomeBanner[] = [
  {
    id: 'banner-1',
    image: 'https://bharatvarsh.art/cdn/shop/files/n1.jpg?v=1765944134',
    title: 'Wall Posters Of Our Bloodline',
    link: '/collection/posters',
    enabled: true,
    order: 0,
  },
  {
    id: 'banner-2',
    image: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/12_poster_combo_b0e5564c-474e-42e0-88d5-1603e539b4e7.png?v=1765926783',
    title: 'Popular Combos',
    link: '/collection/combos',
    enabled: true,
    order: 1,
  },
  {
    id: 'banner-3',
    image: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/131_6_Split_Poster_Combo.jpg?v=1777715158',
    title: '3 Panel Split Posters',
    link: '/collection/split-posters',
    enabled: true,
    order: 2,
  },
  {
    id: 'banner-4',
    image: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/Krishna_Combo.png?v=1751501163',
    title: 'Bestsellers',
    link: '/collection/posters',
    enabled: true,
    order: 3,
  },
  {
    id: 'banner-5',
    image: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/Hanuman_Combo_9b8b98d8-8152-4df3-9cf1-133c7a3f6eee.png?v=1751499903',
    title: 'Wall Frames',
    link: '/collection/wall-frames',
    enabled: true,
    order: 4,
  },
  {
    id: 'banner-6',
    image: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_56adcab6-690c-4f0a-a452-fdab2565f570.jpg?v=1779024319',
    title: 'Laptop & Mobile Skins',
    link: '/collection/laptop-skins',
    enabled: true,
    order: 5,
  },
];

@Injectable({ providedIn: 'root' })
export class BannerStoreService {
  private storage = inject(StorageService);
  private banners = signal<HomeBanner[]>(this.loadBanners());

  readonly allBanners = this.banners.asReadonly();

  private loadBanners(): HomeBanner[] {
    const saved = this.storage.get<HomeBanner[]>(BANNERS_KEY);
    if (saved?.length) return saved.sort((a, b) => a.order - b.order);
    this.storage.set(BANNERS_KEY, DEFAULT_BANNERS);
    return [...DEFAULT_BANNERS];
  }

  private persist(): void {
    if (!this.storage.set(BANNERS_KEY, this.banners())) {
      throw new Error('Storage full — use image URL for banners');
    }
  }

  getAll(): HomeBanner[] {
    return [...this.banners()].sort((a, b) => a.order - b.order);
  }

  getEnabled(): HomeBanner[] {
    return this.getAll().filter((b) => b.enabled);
  }

  addBanner(data: Omit<HomeBanner, 'id' | 'order'>): HomeBanner {
    const list = this.getAll();
    const banner: HomeBanner = {
      ...data,
      id: `banner-${Date.now()}`,
      order: list.length,
    };
    this.banners.set([...list, banner]);
    this.persist();
    return banner;
  }

  updateBanner(id: string, patch: Partial<HomeBanner>): void {
    this.banners.update((list) => list.map((b) => (b.id === id ? { ...b, ...patch } : b)));
    this.persist();
  }

  deleteBanner(id: string): void {
    const list = this.getAll().filter((b) => b.id !== id);
    this.reorder(list);
  }

  toggleEnabled(id: string): void {
    const banner = this.banners().find((b) => b.id === id);
    if (banner) this.updateBanner(id, { enabled: !banner.enabled });
  }

  moveUp(id: string): void {
    const list = this.getAll();
    const idx = list.findIndex((b) => b.id === id);
    if (idx <= 0) return;
    [list[idx - 1], list[idx]] = [list[idx], list[idx - 1]];
    this.reorder(list);
  }

  moveDown(id: string): void {
    const list = this.getAll();
    const idx = list.findIndex((b) => b.id === id);
    if (idx < 0 || idx >= list.length - 1) return;
    [list[idx], list[idx + 1]] = [list[idx + 1], list[idx]];
    this.reorder(list);
  }

  private reorder(list: HomeBanner[]): void {
    const updated = list.map((b, i) => ({ ...b, order: i }));
    this.banners.set(updated);
    this.persist();
  }

  resetDefaults(): void {
    this.banners.set([...DEFAULT_BANNERS]);
    this.persist();
  }
}
