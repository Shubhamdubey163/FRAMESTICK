import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AdminAuthService } from '../../../services/admin-auth.service';
import { SiteContentStoreService } from '../../../services/site-content-store.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './admin-login.component.html',
  styleUrl: './admin-login.component.scss',
})
export class AdminLoginComponent {
  private auth = inject(AdminAuthService);
  private router = inject(Router);
  private contentStore = inject(SiteContentStoreService);

  get brandName(): string {
    return this.contentStore.get().brandName || 'FRAMESTICK';
  }

  get logoUrl(): string {
    return this.contentStore.get().logoUrl || '/framestick-logo.png';
  }

  username = '';
  password = '';
  error = '';
  loading = false;
  showPassword = false;

  openWebsite(): void {
    window.open(`${window.location.origin}/`, '_blank', 'noopener,noreferrer');
  }

  onSubmit(): void {
    this.error = '';
    this.loading = true;

    const ok = this.auth.login(this.username, this.password);
    if (ok) {
      this.router.navigate(['/admin/dashboard']);
    } else {
      this.error = 'Invalid username or password';
    }
    this.loading = false;
  }
}
