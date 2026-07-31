import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { REVIEWS, TOTAL_REVIEW_COUNT } from '../../data/dummy-data';

@Component({
  selector: 'app-reviews-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reviews-page.component.html',
  styleUrl: './reviews-page.component.scss',
})
export class ReviewsPageComponent {
  allReviews = REVIEWS;
  totalReviews = TOTAL_REVIEW_COUNT;
  visibleCount = 15;

  get visibleReviews() {
    return this.allReviews.slice(0, this.visibleCount);
  }

  get hasMore(): boolean {
    return this.visibleCount < this.allReviews.length;
  }

  loadMore(): void {
    this.visibleCount = Math.min(this.visibleCount + 15, this.allReviews.length);
  }
}
