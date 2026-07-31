import { Component, inject, computed } from '@angular/core';
import { OfferStoreService } from '../../services/offer-store.service';

@Component({
  selector: 'app-top-marquee',
  standalone: true,
  templateUrl: './top-marquee.component.html',
  styleUrl: './top-marquee.component.scss',
})
export class TopMarqueeComponent {
  private offerStore = inject(OfferStoreService);
  announcements = computed(() => this.offerStore.getEnabledTexts());
}
