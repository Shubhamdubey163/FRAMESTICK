import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrderStoreService } from '../../../services/order-store.service';
import { ConfirmDialogService } from '../../../services/confirm-dialog.service';
import { DashboardStats, Order } from '../../../models/admin.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.scss',
})
export class AdminDashboardComponent implements OnInit {
  private orderStore = inject(OrderStoreService);
  private confirm = inject(ConfirmDialogService);

  startDate = '';
  endDate = '';
  pendingOrders: Order[] = [];
  actionMessage = '';

  stats: DashboardStats = {
    totalEarnings: 0,
    totalOrders: 0,
    totalItemsSold: 0,
    totalProfit: 0,
    averageOrderValue: 0,
    totalProducts: 0,
    categorySales: [],
    totalReturns: 0,
    pendingOrders: 0,
    mostSelling: null,
    leastSelling: [],
  };

  ngOnInit(): void {
    this.setThisMonth();
    this.loadStats();
  }

  loadStats(): void {
    const from = new Date(this.startDate);
    const to = new Date(this.endDate);
    this.stats = this.orderStore.getStats(from, to);
    this.pendingOrders = this.orderStore.getPendingOrders();
  }

  async approveOrder(order: Order): Promise<void> {
    const ok = await this.confirm.open(
      `Approve order ${order.id}? Customer will receive delivery confirmation (6–7 business days).`,
      'Approve Order'
    );
    if (!ok) return;
    this.orderStore.approveOrder(order.id);
    this.actionMessage = `Order ${order.id} approved. Customer notified of delivery timeline.`;
    this.loadStats();
    setTimeout(() => (this.actionMessage = ''), 3000);
  }

  async rejectOrder(order: Order): Promise<void> {
    const ok = await this.confirm.open(
      `Reject order ${order.id}? Customer will be notified that items are out of stock.`,
      'Reject Order'
    );
    if (!ok) return;
    this.orderStore.rejectOrder(order.id);
    this.actionMessage = `Order ${order.id} rejected. Customer notified.`;
    this.loadStats();
    setTimeout(() => (this.actionMessage = ''), 3000);
  }

  setThisMonth(): void {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1);
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    this.startDate = this.formatDate(start);
    this.endDate = this.formatDate(end);
  }

  setLastMonth(): void {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const end = new Date(now.getFullYear(), now.getMonth(), 0);
    this.startDate = this.formatDate(start);
    this.endDate = this.formatDate(end);
    this.loadStats();
  }

  setAllTime(): void {
    this.startDate = '2024-01-01';
    this.endDate = this.formatDate(new Date());
    this.loadStats();
  }

  private formatDate(d: Date): string {
    return d.toISOString().split('T')[0];
  }

  formatPrice(n: number): string {
    return n.toLocaleString('en-IN');
  }

  formatDateTime(iso: string): string {
    return new Date(iso).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  get maxCategoryRevenue(): number {
    return Math.max(...this.stats.categorySales.map((c) => c.revenue), 1);
  }
}
