import { Injectable, inject, signal } from '@angular/core';
import { SiteContent } from '../models/admin.model';
import { StorageService } from './storage.service';

const CONTENT_KEY = 'poster_art_site_content';

const DEFAULT_CONTENT: SiteContent = {
  brandName: 'FRAMESTICK',
  logoUrl: '/framestick-logo.png',
  seoTitle: 'FRAMESTICK | Print It. Stick It. Love It.',
  seoDescription:
    'Premium posters, stickers, frames & skins. Print it. Stick it. Love it. — Shop FRAMESTICK.',
  seoKeywords:
    'FRAMESTICK, wall posters, stickers, frames, laptop skins, mobile skins, print stickers',
  footerTagline: 'PRINT IT. STICK IT. LOVE IT.',
  newsletterTitle: 'Stay Updated',
  newsletterText: 'Get notified about new arrivals & offers',
  contactEmail: 'support@bharatvarsh.art',
  contactPhone: '+91 98765 43210',
  contactInstagram: '@bharatvarsh.arts',
  contactShippingNote: 'Pan India delivery in 3-7 business days',
  refundPolicy: `Refund Policy

We want you to love your Poster Art purchase. If you are not satisfied, you may request a refund within 7 days of delivery.

Eligible for refund:
• Damaged or defective products
• Wrong item received
• Print quality issues

To request a refund, contact us at support@bharatvarsh.art with your order number and photos of the issue. Approved refunds are processed within 5-7 business days to your original payment method.`,
  privacyPolicy: `Privacy Policy

Poster Art respects your privacy. This policy explains how we collect and use your information.

Information we collect:
• Name, email, phone, and shipping address when you place an order
• Payment details processed securely through our payment partners
• Website usage data to improve your experience

We do not sell your personal information to third parties. We use your data only to process orders, provide support, and send updates you opt into.

For questions about your data, contact support@bharatvarsh.art`,
  termsAndConditions: `Terms and Conditions

By using the Poster Art website, you agree to these terms.

Orders:
• All prices are in INR and include applicable taxes unless stated otherwise
• We reserve the right to cancel orders in case of pricing errors or stock issues

Products:
• Images are for representation; slight colour variation may occur due to screen settings
• Custom or personalised items may not be eligible for return

Intellectual property:
• All designs, logos, and content on this site belong to Poster Art and may not be copied without permission.

Contact us for any questions regarding these terms.`,
  shippingPolicy: `Shipping Policy

We ship across India.

Delivery timeline:
• Metro cities: 3-5 business days
• Other locations: 5-7 business days
• Remote areas may take up to 10 business days

Shipping charges:
• Free shipping on orders above ₹999
• Standard shipping fee applies on smaller orders

You will receive a tracking link once your order is dispatched. For delivery issues, contact support@bharatvarsh.art`,
};

@Injectable({ providedIn: 'root' })
export class SiteContentStoreService {
  private storage = inject(StorageService);
  private content = signal<SiteContent>(this.load());

  readonly siteContent = this.content.asReadonly();

  private load(): SiteContent {
    const saved = this.storage.get<SiteContent>(CONTENT_KEY);
    if (saved) {
      const merged = { ...DEFAULT_CONTENT, ...saved };
      let changed = false;
      // Prefer new default logo when none uploaded yet
      if (!merged.logoUrl?.trim()) {
        merged.logoUrl = DEFAULT_CONTENT.logoUrl;
        changed = true;
      }
      if (!merged.brandName?.trim() || merged.brandName === 'Poster Art') {
        merged.brandName = DEFAULT_CONTENT.brandName;
        changed = true;
      }
      if (changed) {
        this.storage.set(CONTENT_KEY, merged);
      }
      return merged;
    }
    this.storage.set(CONTENT_KEY, DEFAULT_CONTENT);
    return { ...DEFAULT_CONTENT };
  }

  get(): SiteContent {
    return this.content();
  }

  update(patch: Partial<SiteContent>): void {
    this.content.update((c) => ({ ...c, ...patch }));
    this.storage.set(CONTENT_KEY, this.content());
  }

  saveAll(data: SiteContent): void {
    this.content.set({ ...data });
    this.storage.set(CONTENT_KEY, this.content());
  }

  resetDefaults(): void {
    this.content.set({ ...DEFAULT_CONTENT });
    this.storage.set(CONTENT_KEY, DEFAULT_CONTENT);
  }
}
