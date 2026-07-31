import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SubMenuStoreService } from '../../../services/submenu-store.service';
import { ConfirmDialogService } from '../../../services/confirm-dialog.service';
import { SubMenuItem } from '../../../models/admin.model';
import { CustomPageStoreService } from '../../../services/custom-page-store.service';

@Component({
  selector: 'app-admin-submenus',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './admin-submenus.component.html',
  styleUrl: './admin-submenus.component.scss',
})
export class AdminSubmenusComponent {
  private store = inject(SubMenuStoreService);
  private pageStore = inject(CustomPageStoreService);
  private confirm = inject(ConfirmDialogService);
  items: SubMenuItem[] = this.store.getAll();
  newLabel = '';
  success = '';

  editingId: string | null = null;
  editLabel = '';

  refresh(): void {
    this.items = this.store.getAll();
  }

  add(): void {
    if (!this.newLabel.trim()) return;
    this.store.addItem(this.newLabel);
    this.newLabel = '';
    this.success = 'Subcategory added!';
    this.refresh();
    setTimeout(() => (this.success = ''), 2000);
  }

  updateLabel(id: string, label: string): void {
    this.store.updateLabel(id, label);
    this.refresh();
  }

  startEdit(item: SubMenuItem): void {
    this.editingId = item.id;
    this.editLabel = item.label;
  }

  cancelEdit(): void {
    this.editingId = null;
    this.editLabel = '';
  }

  saveEdit(item: SubMenuItem): void {
    const label = this.editLabel.trim();
    if (!label) return;
    this.store.updateLabel(item.id, label);
    const page = this.pageStore.getBySlug(item.slug);
    if (page) this.pageStore.updatePage(page.id, { title: label });
    this.success = `"${label}" updated!`;
    this.cancelEdit();
    this.refresh();
    setTimeout(() => (this.success = ''), 2000);
  }

  isEditing(id: string): boolean {
    return this.editingId === id;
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

  async delete(id: string): Promise<void> {
    const ok = await this.confirm.open('Are you sure you want to delete this category?', 'Confirm Delete');
    if (ok) {
      this.store.deleteItem(id);
      this.refresh();
    }
  }

  async reset(): Promise<void> {
    const ok = await this.confirm.open('Are you sure you want to reset categories to default?', 'Confirm Reset');
    if (ok) {
      this.store.resetDefaults();
      this.refresh();
    }
  }
}
