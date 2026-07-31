import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaqStoreService } from '../../services/faq-store.service';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.scss',
})
export class FaqComponent {
  private faqStore = inject(FaqStoreService);

  get faqs() {
    return this.faqStore.getAll();
  }

  openIndex: number | null = 0;

  toggle(index: number): void {
    this.openIndex = this.openIndex === index ? null : index;
  }
}
