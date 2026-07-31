import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SiteContentStoreService } from '../../../services/site-content-store.service';
import { ConfirmDialogService } from '../../../services/confirm-dialog.service';
import { SiteContent } from '../../../models/admin.model';
import { compressImageFile } from '../../../utils/image-compress';

@Component({
  selector: 'app-admin-site-content',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './admin-site-content.component.html',
  styleUrl: './admin-site-content.component.scss',
})
export class AdminSiteContentComponent {
  private store = inject(SiteContentStoreService);
  private confirm = inject(ConfirmDialogService);

  form: SiteContent = { ...this.store.get() };
  success = '';
  error = '';
  logoInfo = '';
  logoUploading = false;
  activeTab: 'brand' | 'seo' | 'footer' | 'contact' | 'refund' | 'privacy' | 'terms' | 'shipping' =
    'brand';

  async onLogoSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    this.error = '';
    this.logoInfo = '';
    this.logoUploading = true;

    try {
      const result = await compressImageFile(file, {
        maxWidth: 400,
        maxHeight: 400,
        quality: 0.75,
      });
      this.form.logoUrl = result.dataUrl;
      this.logoInfo = `Compressed: ${result.originalKB}KB → ${result.compressedKB}KB`;
    } catch (e) {
      this.error = e instanceof Error ? e.message : 'Failed to compress logo';
    } finally {
      this.logoUploading = false;
      input.value = '';
    }
  }

  removeLogo(): void {
    this.form.logoUrl = '';
    this.logoInfo = '';
  }

  save(): void {
    this.error = '';
    this.store.saveAll({
      ...this.form,
      brandName: this.form.brandName.trim() || 'Poster Art',
      logoUrl: this.form.logoUrl.trim(),
      seoTitle: this.form.seoTitle.trim(),
      seoDescription: this.form.seoDescription.trim(),
      seoKeywords: this.form.seoKeywords.trim(),
      footerTagline: this.form.footerTagline.trim(),
      newsletterTitle: this.form.newsletterTitle.trim(),
      newsletterText: this.form.newsletterText.trim(),
      contactEmail: this.form.contactEmail.trim(),
      contactPhone: this.form.contactPhone.trim(),
      contactInstagram: this.form.contactInstagram.trim(),
      contactShippingNote: this.form.contactShippingNote.trim(),
      refundPolicy: this.form.refundPolicy.trim(),
      privacyPolicy: this.form.privacyPolicy.trim(),
      termsAndConditions: this.form.termsAndConditions.trim(),
      shippingPolicy: this.form.shippingPolicy.trim(),
    });
    this.success = 'Saved! Logo & SEO are live on the website.';
    setTimeout(() => (this.success = ''), 3000);
  }

  async reset(): Promise<void> {
    const ok = await this.confirm.open(
      'Are you sure you want to reset logo, SEO, footer, contact, and policy content to default?',
      'Confirm Reset'
    );
    if (ok) {
      this.store.resetDefaults();
      this.form = { ...this.store.get() };
      this.logoInfo = '';
      this.success = 'Reset to default content.';
      setTimeout(() => (this.success = ''), 3000);
    }
  }
}
