import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminAuthService } from '../../../services/admin-auth.service';

@Component({
  selector: 'app-admin-change-password',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './admin-change-password.component.html',
  styleUrl: './admin-change-password.component.scss',
})
export class AdminChangePasswordComponent {
  private auth = inject(AdminAuthService);

  currentPassword = '';
  newPassword = '';
  confirmPassword = '';
  error = '';
  success = '';

  showCurrent = false;
  showNew = false;
  showConfirm = false;

  get username(): string {
    return this.auth.currentUser()?.username ?? '';
  }

  onSubmit(): void {
    this.error = '';
    this.success = '';

    if (!this.currentPassword || !this.newPassword || !this.confirmPassword) {
      this.error = 'All fields are required';
      return;
    }
    if (this.newPassword !== this.confirmPassword) {
      this.error = 'New password and confirm password do not match';
      return;
    }

    const err = this.auth.changePassword(this.currentPassword, this.newPassword);
    if (err) {
      this.error = err;
      return;
    }

    this.success = 'Password changed successfully. Use the new password next login.';
    this.currentPassword = '';
    this.newPassword = '';
    this.confirmPassword = '';
    this.showCurrent = false;
    this.showNew = false;
    this.showConfirm = false;
  }
}
