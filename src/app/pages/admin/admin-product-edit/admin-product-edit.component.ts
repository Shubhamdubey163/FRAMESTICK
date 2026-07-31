import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductStoreService } from '../../../services/product-store.service';
import { COLLECTIONS } from '../../../data/dummy-data';
import { ProductFormData } from '../../../models/admin.model';
import { MenuStoreService } from '../../../services/menu-store.service';
import { SubMenuStoreService } from '../../../services/submenu-store.service';
import {
  accessoriesToText,
  getDefaultProductDetails,
  resolveProductDetails,
  textToAccessories,
} from '../../../utils/product-details-defaults';
import {
  compressImageFile,
  PRODUCT_COMPRESS_OPTIONS,
  PRODUCT_IMAGE_MAX_BYTES,
} from '../../../utils/image-compress';

@Component({
  selector: 'app-admin-product-edit',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './admin-product-edit.component.html',
  styleUrl: '../admin-product-add/admin-product-add.component.scss',
})
export class AdminProductEditComponent implements OnInit {
  private store = inject(ProductStoreService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private menuStore = inject(MenuStoreService);
  private submenuStore = inject(SubMenuStoreService);

  productId = 0;
  success = '';
  error = '';
  imageMode: 'upload' | 'url' = 'url';
  imagePreview = '';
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

  /** Category = header menus (+ collections) */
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

  getCategoryLabel(value: string): string {
    return this.categories.find((c) => c.value === value)?.label ?? value;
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

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));
      const product = this.store.getById(id);
      if (!product) {
        this.router.navigate(['/admin/products']);
        return;
      }
      this.productId = id;
      const details = resolveProductDetails(product);
      this.form = {
        title: product.title,
        description: product.description ?? '',
        price: product.price,
        originalPrice: product.originalPrice,
        category: product.category,
        subcategory: product.subcategory ?? '',
        image: product.image,
        onSale: product.onSale ?? true,
        soldOut: product.soldOut ?? false,
        detailSpec: { ...details },
      };
      this.accessoriesText = accessoriesToText(this.form.detailSpec.freeAccessories);
      this.imagePreview = product.image;
    });
  }

  async onImageSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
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

  async onSubmit(): Promise<void> {
    this.success = '';
    this.error = '';
    if (!this.form.category?.trim()) {
      this.error = 'Category is required';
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
      await this.store.updateProductAsync(this.productId, {
        ...this.form,
        title: this.form.title.trim(),
        description: this.form.description.trim() || 'Premium quality poster.',
        image: this.form.image.trim(),
        subcategory: this.form.subcategory || undefined,
        originalPrice: this.form.originalPrice || undefined,
      });
      this.success = `"${this.form.title}" updated successfully!`;
      setTimeout(() => this.router.navigate(['/admin/products']), 1500);
    } catch (e) {
      this.error = e instanceof Error ? e.message : 'Failed to update product';
    }
  }
}
