import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { AdminUser } from '../models/admin.model';

interface AdminAccount {
  username: string;
  password: string;
  role: AdminUser['role'];
}

const DEFAULT_USERS: AdminAccount[] = [
  { username: 'admin', password: 'Poster@0', role: 'admin' },
  { username: 'superadmin20', password: 'supperadmin@020', role: 'superadmin' },
];

const SESSION_KEY = 'poster_art_admin_session';
const PASSWORDS_KEY = 'poster_art_admin_passwords';
/** Used on Forgot Password page when current password is unknown */
const RECOVERY_KEY = 'FRAMESTICK@RESET';

@Injectable({ providedIn: 'root' })
export class AdminAuthService {
  private user = signal<AdminUser | null>(this.loadSession());

  readonly currentUser = this.user.asReadonly();
  readonly isLoggedIn = computed(() => this.user() !== null);

  constructor(private router: Router) {}

  private loadSession(): AdminUser | null {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  private loadPasswordOverrides(): Record<string, string> {
    try {
      const raw = localStorage.getItem(PASSWORDS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  private getAccounts(): AdminAccount[] {
    const overrides = this.loadPasswordOverrides();
    return DEFAULT_USERS.map((u) => ({
      ...u,
      password: overrides[u.username] ?? u.password,
    }));
  }

  login(username: string, password: string): boolean {
    const found = this.getAccounts().find(
      (u) => u.username === username.trim() && u.password === password
    );
    if (!found) return false;

    const user: AdminUser = { username: found.username, role: found.role };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
    this.user.set(user);
    return true;
  }

  /**
   * Change password for the currently logged-in admin.
   * Returns an error message, or null on success.
   */
  changePassword(currentPassword: string, newPassword: string): string | null {
    const current = this.user();
    if (!current) return 'Please login again';

    if (!newPassword || newPassword.length < 6) {
      return 'New password must be at least 6 characters';
    }

    const account = this.getAccounts().find((u) => u.username === current.username);
    if (!account || account.password !== currentPassword) {
      return 'Current password is incorrect';
    }

    const overrides = this.loadPasswordOverrides();
    overrides[current.username] = newPassword;
    localStorage.setItem(PASSWORDS_KEY, JSON.stringify(overrides));
    return null;
  }

  /**
   * Reset password when current password is forgotten.
   * Requires a valid username + recovery key.
   */
  resetForgottenPassword(
    username: string,
    recoveryKey: string,
    newPassword: string
  ): string | null {
    const user = username.trim();
    const account = this.getAccounts().find((u) => u.username === user);
    if (!account) return 'Username not found';

    if (recoveryKey.trim() !== RECOVERY_KEY) {
      return 'Invalid recovery key';
    }

    if (!newPassword || newPassword.length < 6) {
      return 'New password must be at least 6 characters';
    }

    const overrides = this.loadPasswordOverrides();
    overrides[user] = newPassword;
    localStorage.setItem(PASSWORDS_KEY, JSON.stringify(overrides));
    return null;
  }

  logout(): void {
    sessionStorage.removeItem(SESSION_KEY);
    this.user.set(null);
    this.router.navigate(['/admin/login']);
  }
}
