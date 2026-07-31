import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MenuStoreService } from '../../../services/menu-store.service';
import { CustomPageStoreService } from '../../../services/custom-page-store.service';
import { ConfirmDialogService } from '../../../services/confirm-dialog.service';
import { MenuItem } from '../../../models/admin.model';
import { COLLECTIONS } from '../../../data/dummy-data';

const PAGE_OPTIONS = [
  { label: 'Home', route: '/' },
  { label: 'Offers', route: '/offers' },
  { label: 'Reviews', route: '/reviews' },
  { label: 'Contact', route: '/contact' },
  { label: 'FAQ', route: '/faq' },
];

@Component({
  selector: 'app-admin-menus',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-menus.component.html',
  styleUrl: './admin-menus.component.scss',
})
export class AdminMenusComponent {
  private store = inject(MenuStoreService);
  private pageStore = inject(CustomPageStoreService);
  private confirm = inject(ConfirmDialogService);
  menus: MenuItem[] = this.store.getAll();
  customPages = this.pageStore.getAll();
  collections = COLLECTIONS;
  pageOptions = PAGE_OPTIONS;

  linkMode: 'existing' | 'custom' = 'custom';
  newMenu = { label: '', route: '/collection/posters', fragment: '' };
  error = '';
  success = '';

  editingId: string | null = null;
  editLabel = '';
  editRoute = '';

  refresh(): void {
    this.menus = this.store.getAll();
    this.customPages = this.pageStore.getAll();
  }

  getPreviewSlug(): string {
    return this.newMenu.label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'name';
  }

  addMenu(): void {
    this.error = '';
    this.success = '';
    const label = this.newMenu.label.trim();
    if (!label) {
      this.error = 'Menu name is required';
      return;
    }

    let route = this.newMenu.route;
    if (this.linkMode === 'custom') {
      const page = this.pageStore.getOrCreate(label);
      route = `/page/${page.slug}`;
    }

    this.store.addItem({
      label,
      route,
      fragment: this.newMenu.fragment.trim() || undefined,
      enabled: true,
    });
    this.success = `"${label}" menu added! Page: ${route}`;
    this.newMenu = { label: '', route: '/collection/posters', fragment: '' };
    this.refresh();
  }

  updateLabel(id: string, label: string): void {
    if (!label.trim()) return;
    this.store.updateItem(id, { label: label.trim() });
    this.refresh();
  }

  startEdit(menu: MenuItem): void {
    this.editingId = menu.id;
    this.editLabel = menu.label;
    this.editRoute = menu.route;
  }

  cancelEdit(): void {
    this.editingId = null;
    this.editLabel = '';
    this.editRoute = '';
  }

  saveEdit(menu: MenuItem): void {
    const label = this.editLabel.trim();
    if (!label) {
      this.error = 'Menu name cannot be empty';
      return;
    }
    this.error = '';
    this.store.updateItem(menu.id, { label, route: this.editRoute });
    if (this.editRoute.startsWith('/page/')) {
      const slug = this.editRoute.replace('/page/', '');
      const page = this.pageStore.getBySlug(slug);
      if (page) this.pageStore.updatePage(page.id, { title: label });
    }
    this.success = `"${label}" updated successfully`;
    this.cancelEdit();
    this.refresh();
    setTimeout(() => (this.success = ''), 2000);
  }

  isEditing(id: string): boolean {
    return this.editingId === id;
  }

  updateRoute(id: string, route: string): void {
    this.store.updateItem(id, { route });
    this.refresh();
  }

  isCustomRoute(route: string): boolean {
    return route.startsWith('/page/');
  }

  getRouteLabel(route: string): string {
    if (route.startsWith('/page/')) {
      const slug = route.replace('/page/', '');
      const page = this.pageStore.getAll().find((p) => p.slug === slug);
      return page ? `Custom: ${page.title}` : `Custom: /page/${slug}`;
    }
    return route;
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

  async deleteMenu(id: string): Promise<void> {
    const ok = await this.confirm.open('Are you sure you want to delete this menu item?', 'Confirm Delete');
    if (ok) {
      this.store.deleteItem(id);
      this.refresh();
    }
  }

  async reset(): Promise<void> {
    const ok = await this.confirm.open('Are you sure you want to reset menu to default?', 'Confirm Reset');
    if (ok) {
      this.store.resetDefaults();
      this.refresh();
    }
  }
}
