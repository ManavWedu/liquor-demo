import { CurrencyPipe } from '@angular/common';
import { Component, ElementRef, inject, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/cart.service';
import { Product } from '../../core/product';
import { ProductService } from '../../core/product.service';
import { Bottle } from '../../shared/bottle';
import { LoadStatus } from '../../shared/load-status';
import { QuantityStepper } from '../../shared/quantity-stepper';

@Component({
  selector: 'app-cart',
  imports: [Bottle, CurrencyPipe, LoadStatus, QuantityStepper, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class Cart {
  protected readonly cart = inject(CartService);
  protected readonly productService = inject(ProductService);
  private readonly heading = viewChild.required<ElementRef<HTMLElement>>('heading');

  protected remove(product: Product): void {
    this.cart.remove(product);
    // The clicked button is about to disappear, which would drop keyboard focus.
    this.heading().nativeElement.focus();
  }
}
