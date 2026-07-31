import { Injectable, inject, signal } from '@angular/core';
import { MenuItem } from '../models/admin.model';
import { NAV_ITEMS } from '../data/dummy-data';
import { StorageService } from './storage.service';

const MENU_KEY = 'poster_art_menu';

const DEFAULT_MENU: MenuItem[] = NAV_ITEMS.map((item, i) => ({
  id: `menu-${i}`,
  label: item.label,
  route: item.route,
  fragment: item.fragment,
  enabled: true,
  order: i,
}));

@Injectable({ providedIn: 'root' })
export class MenuStoreService {
  private storage = inject(StorageService);
  private items = signal<MenuItem[]>(this.loadMenu());

  readonly allItems = this.items.asReadonly();

  private loadMenu(): MenuItem[] {
    const saved = this.storage.get<MenuItem[]>(MENU_KEY);
    if (saved?.length) {
      const normalized = this.normalizeRoutes(saved).sort((a, b) => a.order - b.order);
      this.storage.set(MENU_KEY, normalized);
      return normalized;
    }
    this.storage.set(MENU_KEY, DEFAULT_MENU);
    return [...DEFAULT_MENU];
  }

  /** Migrate old /page/kids|/page/stickers links to collection URLs */
  private normalizeRoutes(items: MenuItem[]): MenuItem[] {
    const map: Record<string, string> = {
      '/page/kids': '/collection/kids',
      '/page/stickers': '/collection/stickers',
      '/page/sticker': '/collection/stickers',
    };
    return items.map((m) => {
      const route = map[m.route] ?? m.route;
      return route === m.route ? m : { ...m, route };
    });
  }

  private persist(): void {
    this.storage.set(MENU_KEY, this.items());
  }

  getAll(): MenuItem[] {
    return [...this.items()].sort((a, b) => a.order - b.order);
  }

  getEnabled(): MenuItem[] {
    return this.getAll().filter((m) => m.enabled);
  }

  addItem(data: Omit<MenuItem, 'id' | 'order'>): MenuItem {
    const list = this.getAll();
    const item: MenuItem = {
      ...data,
      id: `menu-${Date.now()}`,
      order: list.length,
    };
    this.items.set([...list, item]);
    this.persist();
    return item;
  }

  updateItem(id: string, patch: Partial<MenuItem>): void {
    this.items.update((list) => list.map((m) => (m.id === id ? { ...m, ...patch } : m)));
    this.persist();
  }

  deleteItem(id: string): void {
    const list = this.getAll().filter((m) => m.id !== id);
    this.reorder(list);
  }

  toggleEnabled(id: string): void {
    const item = this.items().find((m) => m.id === id);
    if (item) this.updateItem(id, { enabled: !item.enabled });
  }

  moveUp(id: string): void {
    const list = this.getAll();
    const idx = list.findIndex((m) => m.id === id);
    if (idx <= 0) return;
    [list[idx - 1], list[idx]] = [list[idx], list[idx - 1]];
    this.reorder(list);
  }

  moveDown(id: string): void {
    const list = this.getAll();
    const idx = list.findIndex((m) => m.id === id);
    if (idx < 0 || idx >= list.length - 1) return;
    [list[idx], list[idx + 1]] = [list[idx + 1], list[idx]];
    this.reorder(list);
  }

  private reorder(list: MenuItem[]): void {
    const updated = list.map((m, i) => ({ ...m, order: i }));
    this.items.set(updated);
    this.persist();
  }

  resetDefaults(): void {
    this.items.set([...DEFAULT_MENU]);
    this.persist();
  }
}
