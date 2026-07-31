import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SiteContentStoreService } from '../../services/site-content-store.service';

type PolicyType = 'refund' | 'privacy' | 'terms' | 'shipping';

const POLICY_META: Record<PolicyType, { title: string; field: keyof import('../../models/admin.model').SiteContent }> = {
  refund: { title: 'Refund Policy', field: 'refundPolicy' },
  privacy: { title: 'Privacy Policy', field: 'privacyPolicy' },
  terms: { title: 'Terms and Conditions', field: 'termsAndConditions' },
  shipping: { title: 'Shipping Policy', field: 'shippingPolicy' },
};

@Component({
  selector: 'app-policy-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './policy-page.component.html',
  styleUrl: './policy-page.component.scss',
})
export class PolicyPageComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private contentStore = inject(SiteContentStoreService);

  title = '';
  body = '';

  ngOnInit(): void {
    this.route.data.subscribe((data) => {
      const type = data['policyType'] as PolicyType;
      const meta = POLICY_META[type];
      if (!meta) return;
      this.title = meta.title;
      this.body = this.contentStore.get()[meta.field];
    });
  }
}
