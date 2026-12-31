import { CurrencyPipe } from '@angular/common';
import { Component, computed, effect, inject, input, linkedSignal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/cart.service';
import { CATEGORIES } from '../../core/product';
import { ProductService } from '../../core/product.service';
import { Bottle } from '../../shared/bottle';
import { LoadStatus } from '../../shared/load-status';
import { QuantityStepper } from '../../shared/quantity-stepper';

@Component({
  selector: 'app-product-detail',
  imports: [Bottle, CurrencyPipe, LoadStatus, QuantityStepper, RouterLink],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss',
})
export class ProductDetail {
  private readonly title = inject(Title);
  private readonly cart = inject(CartService);
  protected readonly productService = inject(ProductService);

  readonly id = input.required<string>();

  protected readonly product = computed(() =>
    this.productService.products().find((product) => product.id === this.id()),
  );
  protected readonly categoryLabel = computed(
    () => CATEGORIES.find((category) => category.id === this.product()?.category)?.label,
  );
  protected readonly inCart = computed(() => this.cart.quantityOf(this.id()));
  protected readonly available = computed(() => (this.product()?.stock ?? 0) - this.inCart());
  protected readonly quantity = linkedSignal({ source: this.id, computation: () => 1 });
  protected readonly added = linkedSignal({ source: this.id, computation: () => 0 });

  constructor() {
    effect(() => {
      const product = this.product();
      if (product) this.title.setTitle(`${product.name} | Lanternfish Bottle Shop`);
    });
  }

  protected addToCart(): void {
    const product = this.product();
    if (!product) return;
    this.cart.add(product, this.quantity());
    this.added.set(this.quantity());
    this.quantity.set(1);
  }
}
