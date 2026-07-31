import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteContentStoreService } from '../../services/site-content-store.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  private contentStore = inject(SiteContentStoreService);

  get content() {
    return this.contentStore.get();
  }
}
