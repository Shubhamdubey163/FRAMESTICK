import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OFFERS_LIST } from '../../data/offers-data';
import { TOTAL_REVIEW_COUNT } from '../../data/dummy-data';

@Component({
  selector: 'app-offers-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './offers-page.component.html',
  styleUrl: './offers-page.component.scss',
})
export class OffersPageComponent {
  offers = OFFERS_LIST;
  totalReviews = TOTAL_REVIEW_COUNT;
}
