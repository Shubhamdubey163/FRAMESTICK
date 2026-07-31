import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { REVIEWS, TOTAL_REVIEW_COUNT } from '../../data/dummy-data';

@Component({
  selector: 'app-reviews-section',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './reviews-section.component.html',
  styleUrl: './reviews-section.component.scss',
})
export class ReviewsSectionComponent {
  reviews = REVIEWS.slice(0, 9);
  totalReviews = TOTAL_REVIEW_COUNT;
  currentIndex = 0;
  readonly visibleCount = 3;

  get visibleReviews() {
    const list = this.reviews;
    if (list.length <= this.visibleCount) return list;
    const out = [];
    for (let i = 0; i < this.visibleCount; i++) {
      out.push(list[(this.currentIndex + i) % list.length]);
    }
    return out;
  }

  get pageCount(): number {
    return Math.max(1, this.reviews.length - this.visibleCount + 1);
  }

  next(): void {
    if (this.reviews.length <= this.visibleCount) return;
    this.currentIndex = (this.currentIndex + 1) % this.reviews.length;
  }

  prev(): void {
    if (this.reviews.length <= this.visibleCount) return;
    this.currentIndex =
      (this.currentIndex - 1 + this.reviews.length) % this.reviews.length;
  }

  goTo(i: number): void {
    this.currentIndex = i % this.reviews.length;
  }
}
