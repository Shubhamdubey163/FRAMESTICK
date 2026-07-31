import { Injectable, inject, signal } from '@angular/core';
import { AnnouncementItem } from '../models/admin.model';
import { ANNOUNCEMENTS } from '../data/dummy-data';
import { StorageService } from './storage.service';

const OFFERS_KEY = 'poster_art_offers';

const DEFAULT_OFFERS: AnnouncementItem[] = ANNOUNCEMENTS.map((text, i) => ({
  id: `offer-${i}`,
  text,
  show: true,
  active: true,
  order: i,
}));

export interface OfferInput {
  text: string;
  show: boolean;
  active: boolean;
  couponCode?: string;
  discountPercent?: number;
}

@Injectable({ providedIn: 'root' })
export class OfferStoreService {
  private storage = inject(StorageService);
  private offers = signal<AnnouncementItem[]>(this.load());

  readonly allOffers = this.offers.asReadonly();

  private normalize(item: AnnouncementItem): AnnouncementItem {
    return {
      ...item,
      show: item.show ?? item.enabled ?? true,
      active: item.active ?? true,
      couponCode: item.couponCode?.trim() || undefined,
      discountPercent:
        item.discountPercent && item.discountPercent > 0
          ? Math.min(100, Math.round(item.discountPercent))
          : undefined,
    };
  }

  private load(): AnnouncementItem[] {
    const saved = this.storage.get<AnnouncementItem[]>(OFFERS_KEY);
    if (saved?.length) {
      return saved.map((o) => this.normalize(o)).sort((a, b) => a.order - b.order);
    }
    this.storage.set(OFFERS_KEY, DEFAULT_OFFERS);
    return [...DEFAULT_OFFERS];
  }

  private persist(): void {
    this.storage.set(OFFERS_KEY, this.offers());
  }

  getAll(): AnnouncementItem[] {
    return [...this.offers()].map((o) => this.normalize(o)).sort((a, b) => a.order - b.order);
  }

  /** Texts shown on public top marquee */
  getEnabledTexts(): string[] {
    return this.getAll()
      .filter((o) => o.show)
      .map((o) => o.text);
  }

  /** Offers visible on website (Show ON) */
  getVisibleOffers(): AnnouncementItem[] {
    return this.getAll().filter((o) => o.show);
  }

  /**
   * Find an applyable offer by coupon code.
   * Only Active offers work — Show can be off (private / next-purchase codes).
   */
  findActiveByCoupon(code: string): AnnouncementItem | undefined {
    const normalized = code.trim().toUpperCase();
    if (!normalized) return undefined;
    return this.getAll().find(
      (o) =>
        o.active &&
        !!o.couponCode &&
        o.couponCode.toUpperCase() === normalized &&
        (o.discountPercent ?? 0) > 0
    );
  }

  addOffer(input: OfferInput | string): void {
    const data: OfferInput =
      typeof input === 'string'
        ? { text: input, show: true, active: true }
        : input;

    const list = this.getAll();
    const item = this.normalize({
      id: `offer-${Date.now()}`,
      text: data.text.trim(),
      show: data.show,
      active: data.active,
      couponCode: data.couponCode,
      discountPercent: data.discountPercent,
      order: list.length,
    });
    this.offers.set([...list, item]);
    this.persist();
  }

  updateOffer(id: string, patch: Partial<OfferInput>): void {
    this.offers.update((list) =>
      list.map((o) => {
        if (o.id !== id) return o;
        return this.normalize({
          ...o,
          ...patch,
          text: patch.text !== undefined ? patch.text.trim() : o.text,
          couponCode: patch.couponCode !== undefined ? patch.couponCode : o.couponCode,
        });
      })
    );
    this.persist();
  }

  updateText(id: string, text: string): void {
    this.updateOffer(id, { text });
  }

  toggleShow(id: string): void {
    const offer = this.offers().find((o) => o.id === id);
    if (!offer) return;
    this.updateOffer(id, { show: !(offer.show ?? offer.enabled ?? true) });
  }

  toggleActive(id: string): void {
    const offer = this.offers().find((o) => o.id === id);
    if (!offer) return;
    this.updateOffer(id, { active: !(offer.active ?? true) });
  }

  /** @deprecated use toggleShow */
  toggleEnabled(id: string): void {
    this.toggleShow(id);
  }

  moveUp(id: string): void {
    const list = this.getAll();
    const idx = list.findIndex((o) => o.id === id);
    if (idx <= 0) return;
    [list[idx - 1], list[idx]] = [list[idx], list[idx - 1]];
    this.reorder(list);
  }

  moveDown(id: string): void {
    const list = this.getAll();
    const idx = list.findIndex((o) => o.id === id);
    if (idx < 0 || idx >= list.length - 1) return;
    [list[idx], list[idx + 1]] = [list[idx + 1], list[idx]];
    this.reorder(list);
  }

  deleteOffer(id: string): void {
    this.reorder(this.getAll().filter((o) => o.id !== id));
  }

  private reorder(list: AnnouncementItem[]): void {
    this.offers.set(list.map((o, i) => ({ ...o, order: i })));
    this.persist();
  }

  resetDefaults(): void {
    this.offers.set([...DEFAULT_OFFERS]);
    this.persist();
  }
}
