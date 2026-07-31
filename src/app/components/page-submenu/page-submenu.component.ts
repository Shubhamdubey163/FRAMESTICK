import { Component, Input, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SubMenuStoreService } from '../../services/submenu-store.service';
import { SubMenuItem } from '../../models/admin.model';
import { COLLECTIONS } from '../../data/dummy-data';

@Component({
  selector: 'app-page-submenu',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './page-submenu.component.html',
  styleUrl: './page-submenu.component.scss',
})
export class PageSubmenuComponent {
  private submenuStore = inject(SubMenuStoreService);
  @Input() activeSlug = '';

  get topLevelItems(): SubMenuItem[] {
    return this.submenuStore.getTopLevel();
  }

  get nestedParent(): { slug: string; label: string } | null {
    const active = this.submenuStore.getEnabled().find((s) => s.slug === this.activeSlug);
    const parentSlug = active?.parentSlug ?? (this.activeSlug === 'kids' ? 'kids' : null);
    if (!parentSlug) return null;
    const col = COLLECTIONS.find((c) => c.slug === parentSlug);
    return { slug: parentSlug, label: col?.title ?? 'Kids' };
  }

  get nestedChildren(): SubMenuItem[] {
    const parent = this.nestedParent;
    if (!parent) return [];
    return this.submenuStore.getChildrenOf(parent.slug);
  }

  get showNested(): boolean {
    return !!this.nestedParent && this.nestedChildren.length > 0;
  }

  /** Prefer /collection/:slug when it exists in COLLECTIONS */
  linkFor(slug: string): string[] {
    const isCollection = COLLECTIONS.some((c) => c.slug === slug || c.category === slug);
    return isCollection ? ['/collection', slug] : ['/page', slug];
  }
}
