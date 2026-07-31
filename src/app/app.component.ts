import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators';
import { TopMarqueeComponent } from './components/top-marquee/top-marquee.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { CartDrawerComponent } from './components/cart-drawer/cart-drawer.component';
import { ConfirmDialogComponent } from './components/confirm-dialog/confirm-dialog.component';
import { SeoService } from './services/seo.service';

function isAdminPath(url: string): boolean {
  return url.startsWith('/admin');
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TopMarqueeComponent, HeaderComponent, FooterComponent, CartDrawerComponent, ConfirmDialogComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  private router = inject(Router);
  /** Keep SEO service alive so meta tags stay in sync with admin content */
  private seo = inject(SeoService);
  isAdminRoute = signal(isAdminPath(window.location.pathname));

  constructor() {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => this.isAdminRoute.set(isAdminPath(e.urlAfterRedirects)));
  }
}
