import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Product } from '../../../models/product.model';
import { ProductStoreService } from '../../../services/product-store.service';
import { ConfirmDialogService } from '../../../services/confirm-dialog.service';
import { COLLECTIONS } from '../../../data/dummy-data';
import { MenuStoreService } from '../../../services/menu-store.service';
import { SubMenuStoreService } from '../../../services/submenu-store.service';

@Component({
  selector: 'app-admin-products',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './admin-products.component.html',
  styleUrl: './admin-products.component.scss',
})
export class AdminProductsComponent {
  private store = inject(ProductStoreService);
  private confirm = inject(ConfirmDialogService);
  private menuStore = inject(MenuStoreService);
  private submenuStore = inject(SubMenuStoreService);

  searchQuery = '';
  private allProducts = this.store.getAll();

  get products(): Product[] {
    return this.filteredProducts();
  }

  get totalCount(): number {
    return this.allProducts.length;
  }

  private filteredProducts(): Product[] {
    const q = this.searchQuery.trim().toLowerCase();
    if (!q) return this.allProducts;

    return this.allProducts.filter((p) => {
      const catLabel = this.getCategoryLabel(p.category).toLowerCase();
      const subLabel = this.getSubcategoryLabel(p.subcategory).toLowerCase();
      return (
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        catLabel.includes(q) ||
        (p.subcategory?.toLowerCase().includes(q) ?? false) ||
        subLabel.includes(q) ||
        String(p.id).includes(q)
      );
    });
  }

  getCategoryLabel(cat: string): string {
    const fromCollection = COLLECTIONS.find((c) => c.category === cat)?.title;
    if (fromCollection) return fromCollection;

    for (const menu of this.menuStore.getEnabled()) {
      if (menu.route.startsWith('/collection/')) {
        const slug = menu.route.replace('/collection/', '');
        const col = COLLECTIONS.find((c) => c.slug === slug);
        if ((col?.category ?? slug) === cat) return menu.label;
      } else if (menu.route.startsWith('/page/')) {
        if (menu.route.replace('/page/', '') === cat) return menu.label;
      }
    }
    return cat;
  }

  getSubcategoryLabel(slug?: string): string {
    if (!slug) return '—';
    return this.submenuStore.getEnabled().find((s) => s.slug === slug)?.label ?? slug;
  }

  refresh(): void {
    this.allProducts = this.store.getAll();
  }

  async deleteProduct(id: number): Promise<void> {
    const ok = await this.confirm.open('Are you sure you want to delete this product?', 'Confirm Delete');
    if (ok) {
      this.store.deleteProduct(id);
      this.refresh();
    }
  }

  toggleSoldOut(id: number): void {
    this.store.toggleSoldOut(id);
    this.refresh();
  }

  formatPrice(n: number): string {
    return n.toLocaleString('en-IN');
  }
}
