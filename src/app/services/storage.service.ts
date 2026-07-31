import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class StorageService {
  get<T>(key: string): T | null {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      localStorage.removeItem(key);
      return null;
    }
  }

  set<T>(key: string, value: T): boolean {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      console.warn(`Storage full or blocked for key: ${key}`);
      return false;
    }
  }

  remove(key: string): void {
    localStorage.removeItem(key);
  }

  clearAppData(): void {
    ['poster_art_products', 'poster_art_orders', 'poster_art_home_sections'].forEach((k) =>
      localStorage.removeItem(k)
    );
  }
}
