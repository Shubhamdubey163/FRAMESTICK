import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { AdminAuthService } from '../../../services/admin-auth.service';
import { SiteContentStoreService } from '../../../services/site-content-store.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.scss',
})
export class AdminLayoutComponent {
  auth = inject(AdminAuthService);
  private contentStore = inject(SiteContentStoreService);
  sidebarOpen = true;

  get brandName(): string {
    return this.contentStore.get().brandName || 'FRAMESTICK';
  }

  get logoUrl(): string {
    return this.contentStore.get().logoUrl || '/framestick-logo.png';
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  openWebsite(): void {
    window.open(`${window.location.origin}/`, '_blank', 'noopener,noreferrer');
  }

  logout(): void {
    this.auth.logout();
  }
}
