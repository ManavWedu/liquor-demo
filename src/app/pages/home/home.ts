import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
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
  protected readonly categories = CATEGORIES;
  protected readonly featured = computed(() =>
    this.productService.products().filter((product) => product.featured),
  );
}
