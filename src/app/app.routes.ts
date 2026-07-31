import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ContactComponent } from './pages/contact/contact.component';
import { FaqComponent } from './pages/faq/faq.component';
import { ProductDetailComponent } from './pages/product-detail/product-detail.component';
import { CollectionComponent } from './pages/collection/collection.component';
import { ReviewsPageComponent } from './pages/reviews-page/reviews-page.component';
import { OffersPageComponent } from './pages/offers-page/offers-page.component';
import { AdminLoginComponent } from './pages/admin/admin-login/admin-login.component';
import { AdminLayoutComponent } from './pages/admin/admin-layout/admin-layout.component';
import { AdminDashboardComponent } from './pages/admin/admin-dashboard/admin-dashboard.component';
import { AdminProductsComponent } from './pages/admin/admin-products/admin-products.component';
import { AdminProductAddComponent } from './pages/admin/admin-product-add/admin-product-add.component';
import { AdminProductEditComponent } from './pages/admin/admin-product-edit/admin-product-edit.component';
import { AdminSectionsComponent } from './pages/admin/admin-sections/admin-sections.component';
import { AdminMenusComponent } from './pages/admin/admin-menus/admin-menus.component';
import { AdminBannersComponent } from './pages/admin/admin-banners/admin-banners.component';
import { CategoryPageComponent } from './pages/category-page/category-page.component';
import { SearchComponent } from './pages/search/search.component';
import { OrderStatusComponent } from './pages/order-status/order-status.component';
import { AdminOffersComponent } from './pages/admin/admin-offers/admin-offers.component';
import { AdminSubmenusComponent } from './pages/admin/admin-submenus/admin-submenus.component';
import { AdminSiteContentComponent } from './pages/admin/admin-site-content/admin-site-content.component';
import { AdminFaqComponent } from './pages/admin/admin-faq/admin-faq.component';
import { AdminChangePasswordComponent } from './pages/admin/admin-change-password/admin-change-password.component';
import { AdminForgotPasswordComponent } from './pages/admin/admin-forgot-password/admin-forgot-password.component';
import { PolicyPageComponent } from './pages/policy-page/policy-page.component';
import { adminGuard, adminLoginGuard } from './guards/admin.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'product/:slug', component: ProductDetailComponent },
  { path: 'collection/:slug', component: CollectionComponent },
  { path: 'page/:slug', component: CategoryPageComponent },
  { path: 'search', component: SearchComponent },
  { path: 'order-status/:id', component: OrderStatusComponent },
  { path: 'reviews', component: ReviewsPageComponent },
  { path: 'offers', component: OffersPageComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'faq', component: FaqComponent },
  { path: 'refund-policy', component: PolicyPageComponent, data: { policyType: 'refund' } },
  { path: 'privacy-policy', component: PolicyPageComponent, data: { policyType: 'privacy' } },
  { path: 'terms-and-conditions', component: PolicyPageComponent, data: { policyType: 'terms' } },
  { path: 'shipping-policy', component: PolicyPageComponent, data: { policyType: 'shipping' } },
  {
    path: 'admin/login',
    component: AdminLoginComponent,
    canActivate: [adminLoginGuard],
  },
  {
    path: 'admin/forgot-password',
    component: AdminForgotPasswordComponent,
    canActivate: [adminLoginGuard],
  },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [adminGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'products', component: AdminProductsComponent },
      { path: 'products/add', component: AdminProductAddComponent },
      { path: 'products/edit/:id', component: AdminProductEditComponent },
      { path: 'sections', component: AdminSectionsComponent },
      { path: 'menus', component: AdminMenusComponent },
      { path: 'faq', component: AdminFaqComponent },
      { path: 'banners', component: AdminBannersComponent },
      { path: 'offers', component: AdminOffersComponent },
      { path: 'submenus', component: AdminSubmenusComponent },
      { path: 'content', component: AdminSiteContentComponent },
      { path: 'change-password', component: AdminChangePasswordComponent },
    ],
  },
  { path: '**', redirectTo: '' },
];
