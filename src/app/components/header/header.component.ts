import { Component, HostListener, inject, signal, computed } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MenuStoreService } from '../../services/menu-store.service';
import { CartService } from '../../services/cart.service';
import { SiteContentStoreService } from '../../services/site-content-store.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  private menuStore = inject(MenuStoreService);
  private contentStore = inject(SiteContentStoreService);
  private router = inject(Router);
  navItems = computed(() => this.menuStore.getEnabled());
  menuOpen = signal(false);
  searchOpen = signal(false);
  searchQuery = '';
  cartService = inject(CartService);

  get brandName(): string {
    return this.contentStore.get().brandName || 'FRAMESTICK';
  }

  get logoUrl(): string {
    return this.contentStore.get().logoUrl || '/framestick-logo.png';
  }

  @HostListener('window:resize')
  onResize(): void {
    if (window.innerWidth >= 1024) {
      this.menuOpen.set(false);
    }
  }

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  toggleSearch(): void {
    this.searchOpen.update((v) => !v);
    if (!this.searchOpen()) {
      this.searchQuery = '';
    }
  }

  submitSearch(): void {
    const q = this.searchQuery.trim();
    if (!q) return;
    this.router.navigate(['/search'], { queryParams: { q } });
    this.searchOpen.set(false);
    this.searchQuery = '';
  }

  onSearchKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      event.preventDefault();
      this.submitSearch();
    }
  }

  openCart(): void {
    this.cartService.openCart();
  }
}
