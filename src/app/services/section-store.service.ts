import { Injectable, inject, signal } from '@angular/core';
import { HomeSectionConfig } from '../models/admin.model';
import { StorageService } from './storage.service';

const SECTIONS_KEY = 'poster_art_home_sections';

const DEFAULT_SECTIONS: HomeSectionConfig[] = [
  { id: 'combos', title: 'Popular Combos', collectionSlug: 'combos', category: 'combos', showRating: true, enabled: true, order: 0 },
  { id: 'split-posters', title: '3 Panel Split Posters', collectionSlug: 'split-posters', category: 'split-posters', showRating: false, enabled: true, order: 1 },
  { id: 'posters', title: 'Bestsellers', collectionSlug: 'posters', category: 'posters', showRating: true, enabled: true, order: 2 },
  { id: 'wall-frames', title: 'Wall Frames', subtitle: 'Glass Finish | Durable | 6 Sizes', collectionSlug: 'wall-frames', category: 'wall-frames', showRating: false, enabled: true, order: 3 },
  { id: 'laptop-skins', title: 'Laptop Skins', subtitle: 'Premium UV Print | Rich Colors | Easystick', collectionSlug: 'laptop-skins', category: 'laptop-skins', showRating: false, enabled: true, order: 4 },
  { id: 'mobile-skins', title: 'Mobile Skins', subtitle: 'Premium UV Print | Rich Colors | Easystick', collectionSlug: 'mobile-skins', category: 'mobile-skins', showRating: false, enabled: true, order: 5 },
];

@Injectable({ providedIn: 'root' })
export class SectionStoreService {
  private storage = inject(StorageService);
  private sections = signal<HomeSectionConfig[]>(this.loadSections());

  readonly allSections = this.sections.asReadonly();

  private loadSections(): HomeSectionConfig[] {
    const saved = this.storage.get<HomeSectionConfig[]>(SECTIONS_KEY);
    if (saved?.length) return saved.sort((a, b) => a.order - b.order);
    this.storage.set(SECTIONS_KEY, DEFAULT_SECTIONS);
    return [...DEFAULT_SECTIONS];
  }

  private persist(): void {
    this.storage.set(SECTIONS_KEY, this.sections());
  }

  getAll(): HomeSectionConfig[] {
    return [...this.sections()].sort((a, b) => a.order - b.order);
  }

  getEnabled(): HomeSectionConfig[] {
    return this.getAll().filter((s) => s.enabled);
  }

  updateSection(id: string, patch: Partial<HomeSectionConfig>): void {
    this.sections.update((list) =>
      list.map((s) => (s.id === id ? { ...s, ...patch } : s))
    );
    this.persist();
  }

  toggleEnabled(id: string): void {
    const section = this.sections().find((s) => s.id === id);
    if (section) this.updateSection(id, { enabled: !section.enabled });
  }

  moveUp(id: string): void {
    const list = this.getAll();
    const idx = list.findIndex((s) => s.id === id);
    if (idx <= 0) return;
    [list[idx - 1], list[idx]] = [list[idx], list[idx - 1]];
    this.reorder(list);
  }

  moveDown(id: string): void {
    const list = this.getAll();
    const idx = list.findIndex((s) => s.id === id);
    if (idx < 0 || idx >= list.length - 1) return;
    [list[idx], list[idx + 1]] = [list[idx + 1], list[idx]];
    this.reorder(list);
  }

  private reorder(list: HomeSectionConfig[]): void {
    const updated = list.map((s, i) => ({ ...s, order: i }));
    this.sections.set(updated);
    this.persist();
  }

  deleteSection(id: string): void {
    this.reorder(this.getAll().filter((s) => s.id !== id));
  }

  addSection(data: {
    title: string;
    subtitle?: string;
    category: string;
    collectionSlug: string;
    showRating?: boolean;
  }): HomeSectionConfig {
    const list = this.getAll();
    const section: HomeSectionConfig = {
      id: `section-${Date.now()}`,
      title: data.title.trim(),
      subtitle: data.subtitle?.trim() || undefined,
      category: data.category,
      collectionSlug: data.collectionSlug,
      showRating: data.showRating ?? false,
      enabled: true,
      order: list.length,
    };
    this.sections.set([...list, section]);
    this.persist();
    return section;
  }

  resetDefaults(): void {
    this.sections.set([...DEFAULT_SECTIONS]);
    this.persist();
  }
}
