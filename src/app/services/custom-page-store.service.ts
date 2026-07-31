import { Injectable, inject, signal } from '@angular/core';
import { CustomPage } from '../models/admin.model';
import { StorageService } from './storage.service';

const PAGES_KEY = 'poster_art_custom_pages';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 50) || 'page';
}

@Injectable({ providedIn: 'root' })
export class CustomPageStoreService {
  private storage = inject(StorageService);
  private pages = signal<CustomPage[]>(this.load());

  readonly allPages = this.pages.asReadonly();

  private load(): CustomPage[] {
    return this.storage.get<CustomPage[]>(PAGES_KEY) ?? [];
  }

  private persist(): void {
    this.storage.set(PAGES_KEY, this.pages());
  }

  getAll(): CustomPage[] {
    return this.pages();
  }

  getBySlug(slug: string): CustomPage | undefined {
    return this.pages().find((p) => p.slug === slug);
  }

  getOrCreate(title: string): CustomPage {
    const slug = slugify(title);
    const existing = this.pages().find((p) => p.slug === slug);
    if (existing) return existing;

    const page: CustomPage = {
      id: `page-${Date.now()}`,
      slug,
      title: title.trim(),
      description: `Explore our ${title.trim()} collection.`,
      enabled: true,
    };
    this.pages.update((list) => [...list, page]);
    this.persist();
    return page;
  }

  updatePage(id: string, patch: Partial<CustomPage>): void {
    this.pages.update((list) => list.map((p) => (p.id === id ? { ...p, ...patch } : p)));
    this.persist();
  }

  deletePage(id: string): void {
    this.pages.update((list) => list.filter((p) => p.id !== id));
    this.persist();
  }

  getCategoryOptions(): { value: string; label: string }[] {
    return this.pages().filter((p) => p.enabled).map((p) => ({ value: p.slug, label: p.title }));
  }
}
