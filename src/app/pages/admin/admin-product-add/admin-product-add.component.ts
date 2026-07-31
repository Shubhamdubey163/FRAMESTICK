import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductStoreService } from '../../../services/product-store.service';
import { COLLECTIONS } from '../../../data/dummy-data';
import { ProductFormData } from '../../../models/admin.model';
import { MenuStoreService } from '../../../services/menu-store.service';
import { SubMenuStoreService } from '../../../services/submenu-store.service';
import {
  accessoriesToText,
  getDefaultProductDetails,
  textToAccessories,
} from '../../../utils/product-details-defaults';
import {
  compressImageFile,
  PRODUCT_COMPRESS_OPTIONS,
  PRODUCT_IMAGE_MAX_BYTES,
} from '../../../utils/image-compress';

@Component({
  selector: 'app-admin-product-add',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './admin-product-add.component.html',
  styleUrl: './admin-product-add.component.scss',
})
export class AdminProductAddComponent implements OnInit {
  private store = inject(ProductStoreService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private menuStore = inject(MenuStoreService);
  private submenuStore = inject(SubMenuStoreService);

  /**
   * Category = header menus (+ collections).
   * Existing collection/category keys stay as categories too.
   */
  get categories(): { value: string; label: string }[] {
    const merged = new Map<string, string>();

    for (const c of COLLECTIONS) {
      merged.set(c.category, c.title);
    }

    for (const menu of this.menuStore.getEnabled()) {
      if (menu.route.startsWith('/collection/')) {
        const slug = menu.route.replace('/collection/', '');
        const col = COLLECTIONS.find((c) => c.slug === slug);
        merged.set(col?.category ?? slug, menu.label);
      } else if (menu.route.startsWith('/page/')) {
        const slug = menu.route.replace('/page/', '');
        merged.set(slug, menu.label);
      }
    }

    return Array.from(merged.entries())
      .map(([value, label]) => ({ value, label }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }

  /** Subcategory = admin Subcategory panel (Religious, Gym…) */
  get subcategories(): { value: string; label: string }[] {
    const cat = this.form.category;
    const children = this.submenuStore.getChildrenOf(cat);
    const list = children.length ? children : this.submenuStore.getTopLevel();
    return list.map((s) => ({ value: s.slug, label: s.label }));
  }

  get canUpload(): boolean {
    return !!this.form.category?.trim() && !!this.form.subcategory?.trim();
  }

  success = '';
  error = '';
  addMode: 'single' | 'bulk' = 'single';
  imageMode: 'upload' | 'url' = 'upload';
  imagePreview = '';
  bulkFiles: { name: string; dataUrl: string }[] = [];
  bulkUploading = false;
  accessoriesText = '';

  form: ProductFormData = {
    title: '',
    description: '',
    price: 0,
    originalPrice: undefined,
    category: 'posters',
    subcategory: '',
    image: '',
    onSale: true,
    soldOut: false,
    detailSpec: getDefaultProductDetails('posters', 'Posters'),
  };

  ngOnInit(): void {
    const defaultCategory = this.categories[0]?.value ?? 'posters';
    const preset = this.route.snapshot.queryParamMap.get('category')?.trim() ?? '';
    const hasPreset = preset && this.categories.some((c) => c.value === preset);
    this.form.category = hasPreset ? preset : defaultCategory;
    this.applyCategoryDefaults();
  }

  getCategoryLabel(value: string): string {
    return this.categories.find((c) => c.value === value)?.label ?? value;
  }

  getSubcategoryLabel(value: string): string {
    return this.subcategories.find((c) => c.value === value)?.label ?? value;
  }

  applyCategoryDefaults(): void {
    const label = this.getCategoryLabel(this.form.category);
    this.form.detailSpec = getDefaultProductDetails(this.form.category, label);
    this.accessoriesText = accessoriesToText(this.form.detailSpec.freeAccessories);
  }

  onCategoryChange(): void {
    const stillValid = this.subcategories.some((s) => s.value === this.form.subcategory);
    if (!stillValid) this.form.subcategory = '';
    this.applyCategoryDefaults();
  }

  syncAccessories(): void {
    this.form.detailSpec.freeAccessories = textToAccessories(this.accessoriesText);
  }

  private ensureCategoryPicked(): boolean {
    if (!this.form.category?.trim()) {
      this.error = 'Pehle Category choose karo, phir image upload karo';
      return false;
    }
    if (!this.form.subcategory?.trim()) {
      this.error = 'Pehle Subcategory choose karo (jaise Religious), phir image upload karo';
      return false;
    }
    return true;
  }

  async onImageSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    if (!this.ensureCategoryPicked()) {
      input.value = '';
      return;
    }

    if (!file.type.startsWith('image/')) {
      this.error = 'Please select an image file';
      return;
    }

    if (file.size > PRODUCT_IMAGE_MAX_BYTES) {
      this.error = 'Image must be under 3MB — use Image URL tab for larger files';
      return;
    }

    try {
      const { dataUrl } = await compressImageFile(file, PRODUCT_COMPRESS_OPTIONS);
      this.form.image = dataUrl;
      this.imagePreview = dataUrl;
      this.error = '';
    } catch {
      this.error = 'Failed to compress image — try another file or use Image URL';
    }
  }

  onUrlChange(): void {
    this.imagePreview = this.form.image;
  }

  async onBulkSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const files = input.files;
    if (!files?.length) return;
    if (!this.ensureCategoryPicked()) {
      input.value = '';
      return;
    }

    this.bulkFiles = [];
    this.error = '';
    const skipped: string[] = [];

    for (const file of Array.from(files)) {
      if (!file.type.startsWith('image/')) {
        skipped.push(file.name);
        continue;
      }
      if (file.size > PRODUCT_IMAGE_MAX_BYTES) {
        skipped.push(`${file.name} (over 3MB)`);
        continue;
      }
      try {
        const { dataUrl } = await compressImageFile(file, PRODUCT_COMPRESS_OPTIONS);
        const title = file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ');
        this.bulkFiles.push({ name: title, dataUrl });
      } catch {
        skipped.push(file.name);
      }
    }

    if (skipped.length) {
      this.error = `Skipped ${skipped.length} file(s): ${skipped.slice(0, 3).join(', ')}${skipped.length > 3 ? '…' : ''}`;
    }
    if (!this.bulkFiles.length) {
      this.error = this.error || 'No valid images selected (max 3MB each)';
    }
  }

  async onBulkSubmit(): Promise<void> {
    this.success = '';
    this.error = '';

    if (!this.form.category?.trim()) {
      this.error = 'Category is required';
      return;
    }
    if (!this.form.subcategory?.trim()) {
      this.error = 'Subcategory is required (e.g. Religious)';
      return;
    }
    if (!this.bulkFiles.length) {
      this.error = 'Please select one or more images';
      return;
    }
    if (!this.form.price || this.form.price <= 0) {
      this.error = 'Valid price is required for all products';
      return;
    }

    this.bulkUploading = true;
    let added = 0;
    this.syncAccessories();
    const detailSpec = this.form.detailSpec;
    try {
      for (const file of this.bulkFiles) {
        await this.store.addProductAsync({
          title: file.name,
          description: this.form.description.trim() || 'Premium quality poster.',
          price: this.form.price,
          originalPrice: this.form.originalPrice || undefined,
          category: this.form.category,
          subcategory: this.form.subcategory || undefined,
          image: file.dataUrl,
          onSale: this.form.onSale,
          soldOut: this.form.soldOut,
          detailSpec,
        });
        added++;
      }
      this.success = `${added} products added successfully!`;
      this.bulkFiles = [];
      setTimeout(() => this.router.navigate(['/admin/products']), 1500);
    } catch (e) {
      this.error = e instanceof Error ? e.message : 'Failed to save products';
    } finally {
      this.bulkUploading = false;
    }
  }

  async onSubmit(): Promise<void> {
    this.success = '';
    this.error = '';

    if (!this.form.category?.trim()) {
      this.error = 'Category is required';
      return;
    }
    if (!this.form.subcategory?.trim()) {
      this.error = 'Subcategory is required (e.g. Religious)';
      return;
    }
    if (!this.form.title.trim()) {
      this.error = 'Title is required';
      return;
    }
    if (!this.form.price || this.form.price <= 0) {
      this.error = 'Valid price is required';
      return;
    }
    if (!this.form.image.trim()) {
      this.error = 'Please upload an image or enter image URL';
      return;
    }

    try {
      this.syncAccessories();
      const product = await this.store.addProductAsync({
        ...this.form,
        title: this.form.title.trim(),
        description: this.form.description.trim() || 'Premium quality poster.',
        image: this.form.image.trim(),
        subcategory: this.form.subcategory || undefined,
        originalPrice: this.form.originalPrice || undefined,
      });

      this.success = `"${product.title}" added (ID: ${product.id})!`;
      this.resetForm();

      setTimeout(() => this.router.navigate(['/admin/products']), 1500);
    } catch (e) {
      this.error = e instanceof Error ? e.message : 'Failed to save product';
    }
  }

  resetForm(): void {
    const defaultCategory = this.categories[0]?.value ?? 'posters';
    this.form = {
      title: '',
      description: '',
      price: 0,
      originalPrice: undefined,
      category: defaultCategory,
      subcategory: '',
      image: '',
      onSale: true,
      soldOut: false,
      detailSpec: getDefaultProductDetails(defaultCategory),
    };
    this.applyCategoryDefaults();
    this.imagePreview = '';
    this.imageMode = 'upload';
    this.bulkFiles = [];
  }
}
