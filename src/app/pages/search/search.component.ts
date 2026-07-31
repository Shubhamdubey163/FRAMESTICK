import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductStoreService } from '../../services/product-store.service';
import { Product } from '../../models/product.model';
import { ProductCardComponent } from '../../components/product-card/product-card.component';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [RouterLink, ProductCardComponent],
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss',
})
export class SearchComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private productStore = inject(ProductStoreService);

  query = '';
  results: Product[] = [];

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      this.query = params.get('q')?.trim() ?? '';
      this.results = this.query ? this.productStore.search(this.query) : [];
    });
  }
}
