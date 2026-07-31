import { Injectable, inject, signal } from '@angular/core';
import {
  Order,
  DashboardStats,
  CategorySale,
  ProductSalesRank,
} from '../models/admin.model';
import { CartItem } from '../models/product.model';
import { COLLECTIONS } from '../data/dummy-data';
import { StorageService } from './storage.service';
import { ProductStoreService } from './product-store.service';

const PROFIT_MARGIN = 0.4;
const ORDERS_KEY = 'poster_art_orders';

export const ORDER_MESSAGES = {
  pending:
    'Your order has been received and is pending confirmation. You will be notified once it has been reviewed.',
  approved:
    'Your order has been confirmed! Estimated delivery within 6–7 business days. Thank you for shopping with Poster Art.',
  rejected:
    'We regret to inform you that your order could not be fulfilled as the item(s) are currently out of stock. Please try again later or contact our support team.',
  returned:
    'A return has been recorded for this order. Our team will process your refund within 5–7 business days.',
} as const;

@Injectable({ providedIn: 'root' })
export class OrderStoreService {
  private storage = inject(StorageService);
  private productStore = inject(ProductStoreService);
  private orders = signal<Order[]>(this.loadOrders());

  readonly allOrders = this.orders.asReadonly();

  private loadOrders(): Order[] {
    const saved = this.storage.get<Order[]>(ORDERS_KEY);
    if (saved?.length) {
      return saved.map((o) => ({
        ...o,
        status: o.status ?? 'approved',
        statusMessage: o.statusMessage ?? ORDER_MESSAGES.approved,
      }));
    }
    const seeded = this.seedSampleOrders();
    this.storage.set(ORDERS_KEY, seeded);
    return seeded;
  }

  private persist(): void {
    this.storage.set(ORDERS_KEY, this.orders());
  }

  getOrders(): Order[] {
    return this.orders();
  }

  getOrderById(id: string): Order | undefined {
    return this.orders().find((o) => o.id === id);
  }

  getPendingOrders(): Order[] {
    return this.orders()
      .filter((o) => o.status === 'pending')
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  placePendingOrder(items: CartItem[], total: number): Order {
    const order: Order = {
      id: `ORD-${Date.now()}`,
      date: new Date().toISOString(),
      total,
      status: 'pending',
      statusMessage: ORDER_MESSAGES.pending,
      items: items.map((item) => ({
        productId: item.productId,
        title: item.title,
        category: item.category,
        price: item.price,
        quantity: item.quantity,
      })),
    };
    this.orders.update((list) => [order, ...list]);
    this.persist();
    return order;
  }

  /** @deprecated Use placePendingOrder for customer checkout */
  recordOrder(items: CartItem[], total: number): void {
    this.placePendingOrder(items, total);
  }

  approveOrder(id: string): void {
    this.updateOrder(id, {
      status: 'approved',
      statusMessage: ORDER_MESSAGES.approved,
      updatedAt: new Date().toISOString(),
    });
  }

  rejectOrder(id: string): void {
    this.updateOrder(id, {
      status: 'rejected',
      statusMessage: ORDER_MESSAGES.rejected,
      updatedAt: new Date().toISOString(),
    });
  }

  markReturned(id: string): void {
    this.updateOrder(id, {
      status: 'returned',
      statusMessage: ORDER_MESSAGES.returned,
      updatedAt: new Date().toISOString(),
    });
  }

  private updateOrder(id: string, patch: Partial<Order>): void {
    this.orders.update((list) =>
      list.map((o) => (o.id === id ? { ...o, ...patch } : o))
    );
    this.persist();
  }

  getStats(from: Date, to: Date): DashboardStats {
    const fromTime = new Date(from.getFullYear(), from.getMonth(), from.getDate()).getTime();
    const toTime = new Date(to.getFullYear(), to.getMonth(), to.getDate(), 23, 59, 59, 999).getTime();

    const inRange = this.orders().filter((o) => {
      const t = new Date(o.date).getTime();
      return t >= fromTime && t <= toTime;
    });

    const approved = inRange.filter((o) => o.status === 'approved');
    const categoryMap = new Map<string, { count: number; revenue: number }>();

    for (const order of approved) {
      for (const item of order.items) {
        const existing = categoryMap.get(item.category) ?? { count: 0, revenue: 0 };
        existing.count += item.quantity;
        existing.revenue += item.price * item.quantity;
        categoryMap.set(item.category, existing);
      }
    }

    const categorySales: CategorySale[] = COLLECTIONS.map((c) => {
      const data = categoryMap.get(c.category) ?? { count: 0, revenue: 0 };
      return {
        category: c.category,
        label: c.title,
        count: data.count,
        revenue: data.revenue,
      };
    });

    const totalEarnings = approved.reduce((s, o) => s + o.total, 0);
    const totalOrders = approved.length;
    const totalItemsSold = approved.reduce(
      (s, o) => s + o.items.reduce((is, i) => is + i.quantity, 0),
      0
    );

    const rankings = this.getProductRankings(from, to);

    return {
      totalEarnings,
      totalOrders,
      totalItemsSold,
      totalProfit: Math.round(totalEarnings * PROFIT_MARGIN),
      averageOrderValue: totalOrders ? Math.round(totalEarnings / totalOrders) : 0,
      totalProducts: this.productStore.getAll().length,
      categorySales,
      totalReturns: this.orders().filter((o) => o.status === 'returned').length,
      pendingOrders: this.orders().filter((o) => o.status === 'pending').length,
      mostSelling: rankings.most,
      leastSelling: rankings.least,
    };
  }

  getProductRankings(
    from: Date,
    to: Date
  ): { most: ProductSalesRank | null; least: ProductSalesRank[] } {
    const fromTime = new Date(from.getFullYear(), from.getMonth(), from.getDate()).getTime();
    const toTime = new Date(to.getFullYear(), to.getMonth(), to.getDate(), 23, 59, 59, 999).getTime();

    const salesMap = new Map<number, ProductSalesRank>();

    for (const order of this.orders()) {
      if (order.status !== 'approved') continue;
      const t = new Date(order.date).getTime();
      if (t < fromTime || t > toTime) continue;

      for (const item of order.items) {
        const existing = salesMap.get(item.productId) ?? {
          productId: item.productId,
          title: item.title,
          quantity: 0,
          revenue: 0,
        };
        existing.quantity += item.quantity;
        existing.revenue += item.price * item.quantity;
        salesMap.set(item.productId, existing);
      }
    }

    for (const product of this.productStore.getAll()) {
      if (!salesMap.has(product.id)) {
        salesMap.set(product.id, {
          productId: product.id,
          title: product.title,
          quantity: 0,
          revenue: 0,
        });
      }
    }

    const ranked = Array.from(salesMap.values()).sort((a, b) => {
      if (b.quantity !== a.quantity) return b.quantity - a.quantity;
      return a.title.localeCompare(b.title);
    });

    return {
      most: ranked[0] ?? null,
      least: ranked.slice(-5).reverse(),
    };
  }

  private seedSampleOrders(): Order[] {
    const categories = ['combos', 'posters', 'split-posters', 'wall-frames', 'laptop-skins', 'mobile-skins'];
    const titles: Record<string, string[]> = {
      combos: ['BLOODLINE Combo', 'YODHA Combo', 'JYOTIRLINGAS Combo'],
      posters: ['Karna Poster', 'Akhand Bharat Poster', 'Shiva Poster'],
      'split-posters': ['Shivaji Split Poster', 'Hanuman Split Poster'],
      'wall-frames': ['Krishna Wall Frame', 'Shivaji Wall Frame'],
      'laptop-skins': ['Krishna Laptop Skin'],
      'mobile-skins': ['Shiva Mobile Skin'],
    };
    const prices: Record<string, number> = {
      combos: 999,
      posters: 199,
      'split-posters': 499,
      'wall-frames': 799,
      'laptop-skins': 899,
      'mobile-skins': 699,
    };

    const orders: Order[] = [];
    const now = new Date();

    for (let d = 0; d < 90; d++) {
      const dayOrders = Math.floor(Math.random() * 4) + 1;
      for (let i = 0; i < dayOrders; i++) {
        const cat = categories[Math.floor(Math.random() * categories.length)];
        const qty = Math.floor(Math.random() * 3) + 1;
        const price = prices[cat];
        const date = new Date(now);
        date.setDate(date.getDate() - d);
        date.setHours(Math.floor(Math.random() * 12) + 9, Math.floor(Math.random() * 60));

        const isReturn = d < 5 && i === 0 && Math.random() > 0.7;

        orders.push({
          id: `ORD-SEED-${d}-${i}`,
          date: date.toISOString(),
          total: price * qty,
          status: isReturn ? 'returned' : 'approved',
          statusMessage: isReturn ? ORDER_MESSAGES.returned : ORDER_MESSAGES.approved,
          items: [
            {
              productId: d * 10 + i,
              title: titles[cat][Math.floor(Math.random() * titles[cat].length)],
              category: cat,
              price,
              quantity: qty,
            },
          ],
        });
      }
    }

    return orders.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }
}
