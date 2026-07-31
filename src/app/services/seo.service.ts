import { Injectable, inject, effect } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { SiteContentStoreService } from './site-content-store.service';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private title = inject(Title);
  private meta = inject(Meta);
  private contentStore = inject(SiteContentStoreService);

  constructor() {
    effect(() => {
      const c = this.contentStore.siteContent();
      this.apply(c.seoTitle, c.seoDescription, c.seoKeywords, c.brandName, c.logoUrl);
    });
  }

  apply(
    seoTitle: string,
    seoDescription: string,
    seoKeywords: string,
    brandName: string,
    logoUrl: string
  ): void {
    const title = seoTitle.trim() || brandName || 'Poster Art';
    const description =
      seoDescription.trim() ||
      'Premium spiritual, mythology & warrior wall posters.';
    const keywords = seoKeywords.trim();

    this.title.setTitle(title);

    this.updateTag('name', 'description', description);
    if (keywords) {
      this.updateTag('name', 'keywords', keywords);
    }

    this.updateTag('property', 'og:title', title);
    this.updateTag('property', 'og:description', description);
    this.updateTag('property', 'og:type', 'website');
    if (logoUrl) {
      this.updateTag('property', 'og:image', logoUrl);
    }

    this.updateTag('name', 'twitter:card', 'summary');
    this.updateTag('name', 'twitter:title', title);
    this.updateTag('name', 'twitter:description', description);
  }

  private updateTag(attr: 'name' | 'property', key: string, content: string): void {
    const selector = `${attr}="${key}"`;
    if (this.meta.getTag(selector)) {
      this.meta.updateTag({ [attr]: key, content });
    } else {
      this.meta.addTag({ [attr]: key, content });
    }
  }
}
