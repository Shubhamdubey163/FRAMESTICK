import { Component, DestroyRef, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BannerStoreService } from '../../services/banner-store.service';
import { BannerSlideDirection } from '../../models/admin.model';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  private bannerStore = inject(BannerStoreService);
  private destroyRef = inject(DestroyRef);

  banners = computed(() => this.bannerStore.getEnabled());
  settings = computed(() => this.bannerStore.getSettings());

  /** CSS vars for admin-controlled frame size */
  frameWidth = computed(() => Math.max(320, this.settings().width || 1974));
  frameHeight = computed(() => Math.max(120, this.settings().height || 941));

  currentIndex = signal(0);
  activeDirection = signal<BannerSlideDirection>('left');
  animating = signal(false);

  private timerSub: Subscription | null = null;

  constructor() {
    this.destroyRef.onDestroy(() => this.timerSub?.unsubscribe());

    effect(() => {
      const list = this.banners();
      const { intervalSeconds, direction } = this.settings();
      this.activeDirection.set(direction);
      if (list.length === 0) {
        this.currentIndex.set(0);
      } else if (this.currentIndex() >= list.length) {
        this.currentIndex.set(0);
      }
      this.restartTimer(list.length, intervalSeconds);
    });
  }

  private restartTimer(count: number, seconds: number): void {
    this.timerSub?.unsubscribe();
    this.timerSub = null;
    if (count <= 1) return;

    this.timerSub = interval(Math.max(1, seconds) * 1000).subscribe(() => this.goNext());
  }

  goNext(): void {
    const count = this.banners().length;
    if (count <= 1) return;
    this.animating.set(true);
    this.currentIndex.update((i) => (i + 1) % count);
    setTimeout(() => this.animating.set(false), 550);
    this.restartTimer(count, this.settings().intervalSeconds);
  }

  goPrev(): void {
    const count = this.banners().length;
    if (count <= 1) return;
    this.animating.set(true);
    this.currentIndex.update((i) => (i - 1 + count) % count);
    setTimeout(() => this.animating.set(false), 550);
    this.restartTimer(count, this.settings().intervalSeconds);
  }

  goTo(index: number): void {
    if (index === this.currentIndex()) return;
    this.animating.set(true);
    this.currentIndex.set(index);
    setTimeout(() => this.animating.set(false), 550);
    const { intervalSeconds } = this.settings();
    this.restartTimer(this.banners().length, intervalSeconds);
  }
}
