import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AdminAuthService } from '../../../services/admin-auth.service';
import { SiteContentStoreService } from '../../../services/site-content-store.service';

@Component({
  selector: 'app-admin-forgot-password',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './admin-forgot-password.component.html',
  styleUrl: './admin-forgot-password.component.scss',
})
export class AdminForgotPasswordComponent {
  private auth = inject(AdminAuthService);
  private router = inject(Router);
  private contentStore = inject(SiteContentStoreService);

  username = '';
  recoveryKey = '';
  newPassword = '';
  confirmPassword = '';
  error = '';
  success = '';

  showRecovery = false;
  showNew = false;
  showConfirm = false;

  get brandName(): string {
    return this.contentStore.get().brandName || 'FRAMESTICK';
  }

  get logoUrl(): string {
    return this.contentStore.get().logoUrl || '/framestick-logo.png';
  }

  onSubmit(): void {
    this.error = '';
    this.success = '';

    if (!this.username.trim() || !this.recoveryKey || !this.newPassword || !this.confirmPassword) {
      this.error = 'All fields are required';
      return;
    }
    if (this.newPassword !== this.confirmPassword) {
      this.error = 'New password and confirm password do not match';
      return;
    }

    const err = this.auth.resetForgottenPassword(
      this.username,
      this.recoveryKey,
      this.newPassword
    );
    if (err) {
      this.error = err;
      return;
    }

    this.success = 'Password reset successfully. You can login now.';
    this.recoveryKey = '';
    this.newPassword = '';
    this.confirmPassword = '';
    setTimeout(() => this.router.navigate(['/admin/login']), 1500);
  }
}
