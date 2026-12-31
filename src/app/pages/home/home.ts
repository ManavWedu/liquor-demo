import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CATEGORIES } from '../../core/product';
import { ProductService } from '../../core/product.service';
import { Bottle } from '../../shared/bottle';
import { LoadStatus } from '../../shared/load-status';
import { ProductCard } from '../../shared/product-card';

@Component({
  selector: 'app-home',
  imports: [Bottle, LoadStatus, ProductCard, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly productService = inject(ProductService);
  private readonly router = inject(Router);
  protected readonly categories = CATEGORIES;
  protected readonly featured = computed(() =>
    this.productService.products().filter((product) => product.featured),
  );

  protected submitSearch(event: Event, input: HTMLInputElement): void {
    event.preventDefault();
    const q = input.value.trim();
    void this.router.navigate(['/products'], { queryParams: q ? { q } : {} });
  }
}
