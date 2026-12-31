import { Component, inject } from '@angular/core';
import { ProductService } from '../core/product.service';

@Component({
  selector: 'app-load-status',
  template: `
    @if (products.loading()) {
      <p role="status">Loading the shelves…</p>
    } @else if (products.failed()) {
      <div class="notice" role="alert">
        <h2>The product list didn't load</h2>
        <p>Check your connection, then try again.</p>
        <button class="button" type="button" (click)="products.reload()">Try again</button>
      </div>
    }
  `,
})
export class LoadStatus {
  protected readonly products = inject(ProductService);
}
