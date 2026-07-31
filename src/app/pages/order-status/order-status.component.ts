import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { OrderStoreService } from '../../services/order-store.service';
import { Order, OrderStatus } from '../../models/admin.model';

@Component({
  selector: 'app-order-status',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './order-status.component.html',
  styleUrl: './order-status.component.scss',
})
export class OrderStatusComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private orderStore = inject(OrderStoreService);

  order: Order | undefined;

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) this.order = this.orderStore.getOrderById(id);
    });
  }

  get statusLabel(): string {
    const labels: Record<OrderStatus, string> = {
      pending: 'Pending Confirmation',
      approved: 'Confirmed',
      rejected: 'Unable to Fulfill',
      returned: 'Return Processed',
    };
    return this.order ? labels[this.order.status] : '';
  }

  get statusClass(): string {
    return this.order?.status ?? 'pending';
  }

  formatPrice(n: number): string {
    return n.toLocaleString('en-IN');
  }

  formatDate(iso: string): string {
    return new Date(iso).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
}
