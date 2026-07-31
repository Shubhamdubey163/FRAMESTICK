import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OfferStoreService } from '../../../services/offer-store.service';
import { ConfirmDialogService } from '../../../services/confirm-dialog.service';
import { AnnouncementItem } from '../../../models/admin.model';

@Component({
  selector: 'app-admin-offers',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './admin-offers.component.html',
  styleUrl: './admin-offers.component.scss',
})
export class AdminOffersComponent {
  private store = inject(OfferStoreService);
  private confirm = inject(ConfirmDialogService);
  offers: AnnouncementItem[] = this.store.getAll();
  success = '';

  newText = '';
  newShow = true;
  newActive = true;
  newCouponCode = '';
  newDiscountPercent: number | null = null;

  editingId: string | null = null;
  editText = '';
  editShow = true;
  editActive = true;
  editCouponCode = '';
  editDiscountPercent: number | null = null;

  get hasVisibleOffers(): boolean {
    return this.offers.some((o) => o.show);
  }

  refresh(): void {
    this.offers = this.store.getAll();
  }

  add(): void {
    if (!this.newText.trim()) return;

    const coupon = this.newCouponCode.trim().toUpperCase();
    if (this.newActive && coupon && (!this.newDiscountPercent || this.newDiscountPercent <= 0)) {
      alert('Active coupon ke liye discount % bhi dalo (e.g. 50)');
      return;
    }

    const show = this.newShow;
    const active = this.newActive;

    this.store.addOffer({
      text: this.newText.trim(),
      show,
      active,
      couponCode: coupon || undefined,
      discountPercent: this.newDiscountPercent && this.newDiscountPercent > 0
        ? this.newDiscountPercent
        : undefined,
    });

    this.newText = '';
    this.newShow = true;
    this.newActive = true;
    this.newCouponCode = '';
    this.newDiscountPercent = null;

    const flags = [
      show ? 'Show ON' : 'Show OFF',
      active ? 'Active ON' : 'Active OFF',
    ].join(', ');
    this.success = `Offer added (${flags})`;
    this.refresh();
    setTimeout(() => (this.success = ''), 2500);
  }

  startEdit(offer: AnnouncementItem): void {
    this.editingId = offer.id;
    this.editText = offer.text;
    this.editShow = offer.show;
    this.editActive = offer.active;
    this.editCouponCode = offer.couponCode ?? '';
    this.editDiscountPercent = offer.discountPercent ?? null;
  }

  cancelEdit(): void {
    this.editingId = null;
    this.editText = '';
    this.editCouponCode = '';
    this.editDiscountPercent = null;
  }

  saveEdit(id: string): void {
    const text = this.editText.trim();
    if (!text) return;

    const coupon = this.editCouponCode.trim().toUpperCase();
    if (this.editActive && coupon && (!this.editDiscountPercent || this.editDiscountPercent <= 0)) {
      alert('Active coupon ke liye discount % bhi dalo (e.g. 50)');
      return;
    }

    this.store.updateOffer(id, {
      text,
      show: this.editShow,
      active: this.editActive,
      couponCode: coupon || undefined,
      discountPercent:
        this.editDiscountPercent && this.editDiscountPercent > 0
          ? this.editDiscountPercent
          : undefined,
    });

    this.success = 'Offer updated!';
    this.cancelEdit();
    this.refresh();
    setTimeout(() => (this.success = ''), 2000);
  }

  isEditing(id: string): boolean {
    return this.editingId === id;
  }

  toggleShow(id: string): void {
    this.store.toggleShow(id);
    this.refresh();
  }

  toggleActive(id: string): void {
    this.store.toggleActive(id);
    this.refresh();
  }

  moveUp(id: string): void {
    this.store.moveUp(id);
    this.refresh();
  }

  moveDown(id: string): void {
    this.store.moveDown(id);
    this.refresh();
  }

  async delete(id: string): Promise<void> {
    const ok = await this.confirm.open('Are you sure you want to delete this offer?', 'Confirm Delete');
    if (ok) {
      this.store.deleteOffer(id);
      this.refresh();
    }
  }

  async reset(): Promise<void> {
    const ok = await this.confirm.open('Are you sure you want to reset to default offers?', 'Confirm Reset');
    if (ok) {
      this.store.resetDefaults();
      this.refresh();
    }
  }
}
