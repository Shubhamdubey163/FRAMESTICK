import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteContentStoreService } from '../../services/site-content-store.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  private contentStore = inject(SiteContentStoreService);
  currentYear = new Date().getFullYear();

  get content() {
    return this.contentStore.get();
  }
}
