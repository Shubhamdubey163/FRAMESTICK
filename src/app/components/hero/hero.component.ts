import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BannerStoreService } from '../../services/banner-store.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  private bannerStore = inject(BannerStoreService);

  banners = computed(() => this.bannerStore.getEnabled());

  animationDuration = computed(() => {
    const count = this.banners().length;
    return Math.max(count * 10, 30);
  });
}
