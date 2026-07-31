import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SectionStoreService } from '../../../services/section-store.service';
import { ConfirmDialogService } from '../../../services/confirm-dialog.service';
import { MenuStoreService } from '../../../services/menu-store.service';
import { SubMenuStoreService } from '../../../services/submenu-store.service';
import { HomeSectionConfig } from '../../../models/admin.model';
import { COLLECTIONS } from '../../../data/dummy-data';

@Component({
  selector: 'app-admin-sections',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-sections.component.html',
  styleUrl: './admin-sections.component.scss',
})
export class AdminSectionsComponent {
  private store = inject(SectionStoreService);
  private confirm = inject(ConfirmDialogService);
  private menuStore = inject(MenuStoreService);
  private submenuStore = inject(SubMenuStoreService);

  sections: HomeSectionConfig[] = this.store.getAll();
  editingId: string | null = null;
  editForm = { title: '', subtitle: '', category: '', showRating: false };
  showAddForm = false;
  addForm = { title: '', subtitle: '', category: '', showRating: false };
  success = '';

  get categoryOptions(): { value: string; label: string; collectionSlug: string }[] {
    const merged = new Map<string, { label: string; collectionSlug: string }>();

    for (const c of COLLECTIONS) {
      merged.set(c.category, { label: c.title, collectionSlug: c.slug });
    }

    for (const menu of this.menuStore.getEnabled()) {
      if (menu.route.startsWith('/collection/')) {
        const slug = menu.route.replace('/collection/', '');
        const col = COLLECTIONS.find((c) => c.slug === slug);
        if (col) merged.set(col.category, { label: menu.label, collectionSlug: col.slug });
      } else if (menu.route.startsWith('/page/')) {
        const slug = menu.route.replace('/page/', '');
        merged.set(slug, { label: menu.label, collectionSlug: slug });
      }
    }

    for (const sub of this.submenuStore.getEnabled()) {
      if (!sub.parentSlug) {
        merged.set(sub.slug, { label: sub.label, collectionSlug: sub.slug });
      }
    }

    return Array.from(merged.entries())
      .map(([value, { label, collectionSlug }]) => ({ value, label, collectionSlug }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }

  refresh(): void {
    this.sections = this.store.getAll();
  }

  openAddForm(): void {
    this.showAddForm = true;
    this.cancelEdit();
    this.addForm = {
      title: '',
      subtitle: '',
      category: this.categoryOptions[0]?.value ?? '',
      showRating: false,
    };
  }

  cancelAdd(): void {
    this.showAddForm = false;
  }

  saveAdd(): void {
    const title = this.addForm.title.trim();
    if (!title) return;
    if (!this.addForm.category) return;

    const option = this.categoryOptions.find((c) => c.value === this.addForm.category);
    const section = this.store.addSection({
      title,
      subtitle: this.addForm.subtitle.trim() || undefined,
      category: this.addForm.category,
      collectionSlug: option?.collectionSlug ?? this.addForm.category,
      showRating: this.addForm.showRating,
    });

    this.success = `"${section.title}" section added!`;
    this.cancelAdd();
    this.refresh();
    setTimeout(() => (this.success = ''), 2500);
  }

  startEdit(section: HomeSectionConfig): void {
    this.showAddForm = false;
    this.editingId = section.id;
    this.editForm = {
      title: section.title,
      subtitle: section.subtitle ?? '',
      category: section.category,
      showRating: section.showRating,
    };
  }

  cancelEdit(): void {
    this.editingId = null;
  }

  saveEdit(section: HomeSectionConfig): void {
    const title = this.editForm.title.trim();
    if (!title) return;

    const option = this.categoryOptions.find((c) => c.value === this.editForm.category);
    this.store.updateSection(section.id, {
      title,
      subtitle: this.editForm.subtitle.trim() || undefined,
      category: this.editForm.category,
      collectionSlug: option?.collectionSlug ?? this.editForm.category,
      showRating: this.editForm.showRating,
    });

    this.success = `"${title}" section updated!`;
    this.cancelEdit();
    this.refresh();
    setTimeout(() => (this.success = ''), 2000);
  }

  isEditing(id: string): boolean {
    return this.editingId === id;
  }

  getCategoryLabel(category: string): string {
    return this.categoryOptions.find((c) => c.value === category)?.label ?? category;
  }

  moveUp(id: string): void {
    this.store.moveUp(id);
    this.refresh();
  }

  moveDown(id: string): void {
    this.store.moveDown(id);
    this.refresh();
  }

  toggle(id: string): void {
    this.store.toggleEnabled(id);
    this.refresh();
  }

  async deleteSection(section: HomeSectionConfig): Promise<void> {
    const ok = await this.confirm.open(
      `Are you sure you want to delete "${section.title}" section?`,
      'Confirm Delete'
    );
    if (!ok) return;

    if (this.editingId === section.id) this.cancelEdit();
    this.store.deleteSection(section.id);
    this.refresh();
    this.success = `"${section.title}" section deleted.`;
    setTimeout(() => (this.success = ''), 2000);
  }

  async reset(): Promise<void> {
    const ok = await this.confirm.open(
      'Are you sure you want to reset all sections to default order?',
      'Confirm Reset'
    );
    if (ok) {
      this.store.resetDefaults();
      this.refresh();
      this.success = 'Sections reset to default.';
      setTimeout(() => (this.success = ''), 2000);
    }
  }
}
