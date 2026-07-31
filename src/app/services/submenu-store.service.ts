import { Injectable, inject, signal } from '@angular/core';
import { SubMenuItem } from '../models/admin.model';
import { StorageService } from './storage.service';
import { CustomPageStoreService } from './custom-page-store.service';

const SUBMENU_KEY = 'poster_art_submenus';

const DEFAULT_SUBMENUS: SubMenuItem[] = [
  { id: 'sub-1', label: 'Religious', slug: 'religious', enabled: true, order: 0 },
  { id: 'sub-2', label: 'Motivational', slug: 'motivational', enabled: true, order: 1 },
  { id: 'sub-3', label: 'Manifestation', slug: 'manifestation', enabled: true, order: 2 },
  { id: 'sub-4', label: 'Gym', slug: 'gym', enabled: true, order: 3 },
  { id: 'sub-5', label: 'Cars', slug: 'cars', enabled: true, order: 4 },
  { id: 'sub-6', label: 'Bike', slug: 'bike', enabled: true, order: 5 },
  { id: 'sub-7', label: 'Bollywood', slug: 'bollywood', enabled: true, order: 6 },
  { id: 'sub-8', label: 'Hollywood', slug: 'hollywood', enabled: true, order: 7 },
  { id: 'sub-9', label: 'POP', slug: 'pop', enabled: true, order: 8 },
  { id: 'sub-10', label: 'Art', slug: 'art', enabled: true, order: 9 },
  { id: 'sub-11', label: 'History Heroes', slug: 'history-heroes', enabled: true, order: 10 },
];

const KIDS_SUBCATEGORIES: SubMenuItem[] = [
  { id: 'sub-kids-edu', label: 'Educational', slug: 'educational', parentSlug: 'kids', enabled: true, order: 100 },
  { id: 'sub-kids-cartoon', label: 'Cartoons', slug: 'cartoons', parentSlug: 'kids', enabled: true, order: 101 },
];

@Injectable({ providedIn: 'root' })
export class SubMenuStoreService {
  private storage = inject(StorageService);
  private customPages = inject(CustomPageStoreService);
  private items = signal<SubMenuItem[]>(this.load());

  readonly allItems = this.items.asReadonly();

  private load(): SubMenuItem[] {
    const saved = this.storage.get<SubMenuItem[]>(SUBMENU_KEY);
    let list = saved?.length ? saved.sort((a, b) => a.order - b.order) : null;
    if (!list) {
      this.seedDefaultPages();
      list = [...DEFAULT_SUBMENUS];
      this.storage.set(SUBMENU_KEY, list);
    }
    return this.ensureKidsSubcategories(list);
  }

  private ensureKidsSubcategories(list: SubMenuItem[]): SubMenuItem[] {
    const updated = [...list];
    this.customPages.getOrCreate('Kids');
    for (const child of KIDS_SUBCATEGORIES) {
      if (!updated.some((s) => s.slug === child.slug)) {
        this.customPages.getOrCreate(child.label);
        updated.push({ ...child, order: updated.length });
      }
    }
    if (updated.length !== list.length) {
      this.storage.set(SUBMENU_KEY, updated);
    }
    return updated.sort((a, b) => a.order - b.order);
  }

  private seedDefaultPages(): void {
    for (const item of DEFAULT_SUBMENUS) {
      this.customPages.getOrCreate(item.label);
    }
  }

  private persist(): void {
    this.storage.set(SUBMENU_KEY, this.items());
  }

  getAll(): SubMenuItem[] {
    return [...this.items()].sort((a, b) => a.order - b.order);
  }

  getEnabled(): SubMenuItem[] {
    return this.getAll().filter((s) => s.enabled);
  }

  getTopLevel(): SubMenuItem[] {
    return this.getEnabled().filter((s) => !s.parentSlug);
  }

  getChildrenOf(parentSlug: string): SubMenuItem[] {
    return this.getEnabled().filter((s) => s.parentSlug === parentSlug);
  }

  addItem(label: string): SubMenuItem {
    const slug = label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    this.customPages.getOrCreate(label);
    const list = this.getAll();
    const item: SubMenuItem = {
      id: `sub-${Date.now()}`,
      label: label.trim(),
      slug,
      enabled: true,
      order: list.length,
    };
    this.items.set([...list, item]);
    this.persist();
    return item;
  }

  updateLabel(id: string, label: string): void {
    this.items.update((list) => list.map((s) => (s.id === id ? { ...s, label: label.trim() } : s)));
    this.persist();
  }

  toggleEnabled(id: string): void {
    const item = this.items().find((s) => s.id === id);
    if (item) {
      this.items.update((list) => list.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s)));
      this.persist();
    }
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

  deleteItem(id: string): void {
    this.reorder(this.getAll().filter((s) => s.id !== id));
  }

  private reorder(list: SubMenuItem[]): void {
    this.items.set(list.map((s, i) => ({ ...s, order: i })));
    this.persist();
  }

  resetDefaults(): void {
    this.seedDefaultPages();
    const list = this.ensureKidsSubcategories([...DEFAULT_SUBMENUS]);
    this.items.set(list);
    this.persist();
  }
}
