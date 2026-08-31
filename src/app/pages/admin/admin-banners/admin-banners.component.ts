import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BannerStoreService } from '../../../services/banner-store.service';
import { ConfirmDialogService } from '../../../services/confirm-dialog.service';
import { BannerSlideDirection, BannerSliderSettings, HomeBanner } from '../../../models/admin.model';
import { COLLECTIONS } from '../../../data/dummy-data';

@Component({
  selector: 'app-admin-banners',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './admin-banners.component.html',
  styleUrl: './admin-banners.component.scss',
})
export class AdminBannersComponent {
  private store = inject(BannerStoreService);
  private confirm = inject(ConfirmDialogService);
  banners: HomeBanner[] = this.store.getAll();
  collections = COLLECTIONS;
  error = '';
  success = '';
  imagePreview = '';
  previewBanner: HomeBanner | null = null;

  sliderForm: BannerSliderSettings = this.store.getSettings();

  directions: { value: BannerSlideDirection; label: string }[] = [
    { value: 'left', label: 'Left se (←)' },
    { value: 'right', label: 'Right se (→)' },
    { value: 'up', label: 'Bottom se up (↑)' },
    { value: 'down', label: 'Top se down (↓)' },
  ];

  form = {
    title: '',
    image: '',
    link: '/collection/posters',
  };

  refresh(): void {
    this.banners = this.store.getAll();
    this.sliderForm = this.store.getSettings();
  }

  saveSliderSettings(): void {
    this.error = '';
    this.success = '';
    const secs = Number(this.sliderForm.intervalSeconds);
    const width = Number(this.sliderForm.width);
    const height = Number(this.sliderForm.height);
    if (!Number.isFinite(secs) || secs < 1 || secs > 60) {
      this.error = 'Interval must be between 1 and 60 seconds';
      return;
    }
    if (!Number.isFinite(width) || width < 320 || width > 4000) {
      this.error = 'Width must be between 320 and 4000 px';
      return;
    }
    if (!Number.isFinite(height) || height < 120 || height > 2000) {
      this.error = 'Height must be between 120 and 2000 px';
      return;
    }
    this.store.updateSettings({
      intervalSeconds: secs,
      direction: this.sliderForm.direction,
      width: Math.round(width),
      height: Math.round(height),
    });
    this.success = 'Slider settings saved — homepage updates instantly.';
    this.refresh();
    setTimeout(() => (this.success = ''), 2500);
  }

  onImageSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      this.error = 'Please select an image file';
      return;
    }
    if (file.size > 500 * 1024) {
      this.error = 'Image must be under 500KB — use URL tab';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      this.form.image = reader.result as string;
      this.imagePreview = this.form.image;
    };
    reader.readAsDataURL(file);
  }

  onUrlChange(): void {
    this.imagePreview = this.form.image;
  }

  openPreview(banner: HomeBanner): void {
    this.previewBanner = banner;
  }

  openFormPreview(): void {
    if (!this.form.image) return;
    this.previewBanner = {
      id: 'preview',
      image: this.imagePreview || this.form.image,
      title: this.form.title,
      link: this.form.link,
      enabled: true,
      order: 0,
    };
  }

  closePreview(): void {
    this.previewBanner = null;
  }

  addBanner(): void {
    this.error = '';
    this.success = '';
    if (!this.form.image.trim()) {
      this.error = 'Banner image is required';
      return;
    }
    try {
      this.store.addBanner({
        title: this.form.title.trim() || undefined,
        image: this.form.image.trim(),
        link: this.form.link,
        enabled: true,
      });
      this.success = 'Banner added! Visible on homepage.';
      this.form = { title: '', image: '', link: '/collection/posters' };
      this.imagePreview = '';
      this.refresh();
    } catch (e) {
      this.error = e instanceof Error ? e.message : 'Failed to save banner';
    }
  }

  toggle(id: string): void {
    this.store.toggleEnabled(id);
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

  async deleteBanner(id: string): Promise<void> {
    const ok = await this.confirm.open('Are you sure you want to delete this banner?', 'Confirm Delete');
    if (ok) {
      this.store.deleteBanner(id);
      this.refresh();
    }
  }

  async reset(): Promise<void> {
    const ok = await this.confirm.open('Are you sure you want to reset banners to default?', 'Confirm Reset');
    if (ok) {
      this.store.resetDefaults();
      this.refresh();
    }
  }
}
