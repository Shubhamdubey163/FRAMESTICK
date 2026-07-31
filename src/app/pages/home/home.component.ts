import { Component, inject, computed } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero.component';
import { ProductSectionComponent } from '../../components/product-section/product-section.component';
import { ReviewsSectionComponent } from '../../components/reviews-section/reviews-section.component';
import { ProductStoreService } from '../../services/product-store.service';
import { SectionStoreService } from '../../services/section-store.service';
import { Product } from '../../models/product.model';
import { COLLECTIONS } from '../../data/dummy-data';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeroComponent, ProductSectionComponent, ReviewsSectionComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private productStore = inject(ProductStoreService);
  private sectionStore = inject(SectionStoreService);

  private productsByCategory = computed(() => {
    const map = new Map<string, Product[]>();
    for (const product of this.productStore.allProducts()) {
      const list = map.get(product.category) ?? [];
      list.push(product);
      map.set(product.category, list);
    }
    return map;
  });

  sectionViews = computed(() => {
    const byCategory = this.productsByCategory();
    const collectionSlugs = new Set(COLLECTIONS.map((c) => c.slug));

    return this.sectionStore
      .allSections()
      .filter((s) => s.enabled)
      .sort((a, b) => a.order - b.order)
      .map((section) => {
        const products = byCategory.get(section.category) ?? [];
        const slug = section.collectionSlug;
        const viewAllLink = collectionSlugs.has(slug)
          ? `/collection/${slug}`
          : `/page/${slug}`;

        return { section, products, viewAllLink };
      });
  });
}
