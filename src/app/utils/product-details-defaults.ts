import { Product, ProductDetailSpec } from '../models/product.model';
import { COLLECTIONS } from '../data/dummy-data';

export function formatCategoryLabel(slug: string): string {
  const col = COLLECTIONS.find((c) => c.category === slug || c.slug === slug);
  if (col) return col.title;
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function getDefaultProductDetails(categorySlug: string, categoryLabel?: string): ProductDetailSpec {
  const label = categoryLabel?.trim() || formatCategoryLabel(categorySlug);
  return {
    categoryLabel: label,
    size: 'Multiple Size Options',
    finish: '37 Macron High Gloss',
    material: `${label} — Kodak Art Paper or Canvas`,
    quality: 'Waterproof, Dustproof, Fadeproof',
    packaging: 'Safe Tube or Box Packaging',
    freeAccessories: [
      'Free Glue Drop Tape for wall friendly sticking and removal',
      'Two Surprise Stickers',
    ],
    deliveryPrepaid: '4 - 6 Days',
    deliveryCod: '5-7 Business Days',
  };
}

export function resolveProductDetails(product: Product): ProductDetailSpec {
  if (product.detailSpec) {
    return product.detailSpec;
  }
  return getDefaultProductDetails(product.category);
}

export function accessoriesToText(items: string[]): string {
  return items.join('\n');
}

export function textToAccessories(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}
