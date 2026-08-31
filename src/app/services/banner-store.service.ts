import { Injectable, inject, signal } from '@angular/core';
import { BannerSliderSettings, HomeBanner } from '../models/admin.model';
import { StorageService } from './storage.service';

const BANNERS_KEY = 'poster_art_banners';
const BANNERS_VERSION_KEY = 'poster_art_banners_version';
const SETTINGS_KEY = 'poster_art_banner_settings';
/** Bump when default banner list should refresh on localStorage. */
const BANNERS_VERSION = 4;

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
    image:
      'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/12_poster_combo_b0e5564c-474e-42e0-88d5-1603e539b4e7.png?v=1765926783',
    title: 'Popular Combos',
    link: '/collection/combos',
    enabled: true,
    order: 1,
  },
  {
    id: 'banner-3',
    image:
      'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/131_6_Split_Poster_Combo.jpg?v=1777715158',
    title: '3 Panel Split Posters',
    link: '/collection/split-posters',
    enabled: true,
    order: 2,
  },
];

const DEFAULT_SETTINGS: BannerSliderSettings = {
  intervalSeconds: 5,
  direction: 'left',
  width: 1974,
  height: 941,
};

@Injectable({ providedIn: 'root' })
export class BannerStoreService {
  private storage = inject(StorageService);
  private banners = signal<HomeBanner[]>(this.loadBanners());
  private settings = signal<BannerSliderSettings>(this.loadSettings());

  readonly allBanners = this.banners.asReadonly();
  readonly sliderSettings = this.settings.asReadonly();

  private loadBanners(): HomeBanner[] {
    const version = this.storage.get<number>(BANNERS_VERSION_KEY);
    if (version !== BANNERS_VERSION) {
      this.storage.set(BANNERS_KEY, DEFAULT_BANNERS);
      this.storage.set(BANNERS_VERSION_KEY, BANNERS_VERSION);
      return [...DEFAULT_BANNERS];
    }

    const saved = this.storage.get<HomeBanner[]>(BANNERS_KEY);
    if (saved?.length) return saved.sort((a, b) => a.order - b.order);
    this.storage.set(BANNERS_KEY, DEFAULT_BANNERS);
    return [...DEFAULT_BANNERS];
  }

  private loadSettings(): BannerSliderSettings {
    const saved = this.storage.get<Partial<BannerSliderSettings>>(SETTINGS_KEY);
    const normalized = this.normalizeSettings(saved ?? DEFAULT_SETTINGS);
    this.storage.set(SETTINGS_KEY, normalized);
    return normalized;
  }

  private normalizeSettings(raw: Partial<BannerSliderSettings>): BannerSliderSettings {
    const interval = Number(raw.intervalSeconds);
    const direction = raw.direction;
    const width = Number(raw.width);
    const height = Number(raw.height);
    return {
      intervalSeconds:
        Number.isFinite(interval) && interval >= 1
          ? Math.min(60, Math.round(interval))
          : DEFAULT_SETTINGS.intervalSeconds,
      direction:
        direction === 'left' || direction === 'right' || direction === 'up' || direction === 'down'
          ? direction
          : DEFAULT_SETTINGS.direction,
      width:
        Number.isFinite(width) && width >= 320
          ? Math.min(4000, Math.round(width))
          : DEFAULT_SETTINGS.width,
      height:
        Number.isFinite(height) && height >= 120
          ? Math.min(2000, Math.round(height))
          : DEFAULT_SETTINGS.height,
    };
  }

  private persist(): void {
    if (!this.storage.set(BANNERS_KEY, this.banners())) {
      throw new Error('Storage full — use image URL for banners');
    }
  }

  private persistSettings(): void {
    this.storage.set(SETTINGS_KEY, this.settings());
  }

  getSettings(): BannerSliderSettings {
    return { ...this.settings() };
  }

  updateSettings(patch: Partial<BannerSliderSettings>): void {
    const next = this.normalizeSettings({ ...this.settings(), ...patch });
    this.settings.set(next);
    this.persistSettings();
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
    this.settings.set({ ...DEFAULT_SETTINGS });
    this.storage.set(BANNERS_VERSION_KEY, BANNERS_VERSION);
    this.persist();
    this.persistSettings();
  }
}
