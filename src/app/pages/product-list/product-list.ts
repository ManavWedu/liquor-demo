import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CATEGORIES, Product } from '../../core/product';
import { ProductService } from '../../core/product.service';
import { LoadStatus } from '../../shared/load-status';
import { ProductCard } from '../../shared/product-card';

const SORTS: Record<string, (a: Product, b: Product) => number> = {
  name: (a, b) => a.name.localeCompare(b.name),
  'price-asc': (a, b) => a.priceCents - b.priceCents,
  'price-desc': (a, b) => b.priceCents - a.priceCents,
};

@Component({
  selector: 'app-product-list',
  imports: [LoadStatus, ProductCard, RouterLink],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList {
  private readonly router = inject(Router);
  protected readonly productService = inject(ProductService);

  // Bound from the query string, so a filtered view can be linked and survives a reload.
  readonly category = input<string>();
  readonly q = input<string>();
  readonly sort = input<string>();

  protected readonly categories = CATEGORIES;
  protected readonly sortKey = computed(() => {
    const sort = this.sort() ?? '';
    return Object.hasOwn(SORTS, sort) ? sort : 'name';
  });
  protected readonly visible = computed(() => {
    const category = this.category();
    const query = (this.q() ?? '').trim().toLowerCase();
    return this.productService
      .products()
      .filter((product) => !category || product.category === category)
      .filter((product) => `${product.name} ${product.summary}`.toLowerCase().includes(query))
      .sort(SORTS[this.sortKey()]);
  });

  protected update(queryParams: { q?: string | null; sort?: string }): void {
    void this.router.navigate(['/products'], {
      queryParams,
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }
}
