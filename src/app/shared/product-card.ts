import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../core/product';
import { Bottle } from './bottle';

@Component({
  selector: 'app-product-card',
  imports: [Bottle, CurrencyPipe, RouterLink],
  template: `
    @let item = product();
    <a [routerLink]="['/products', item.id]">
      <div class="stage"><app-bottle [shape]="item.shape" [colour]="item.colour" /></div>
      <div class="heading">
        <h3>{{ item.name }}</h3>
        <span class="price">{{ item.priceCents / 100 | currency: 'USD' }}</span>
      </div>
      <p>{{ item.summary }}</p>
      @if (item.stock === 0) {
        <p class="sold-out">Sold out</p>
      }
    </a>
  `,
  styles: `
    a {
      display: block;
      text-decoration: none;
    }
    .stage {
      display: grid;
      place-items: end center;
      height: 17rem;
      padding-top: 1.5rem;
      border-bottom: 6px solid var(--ink);
      border-radius: 6px 6px 0 0;
      background: var(--glass);
      transition: background 150ms;
    }
    a:hover .stage {
      background: #c3dad3;
    }
    a:hover h3 {
      text-decoration: underline;
      text-underline-offset: 3px;
    }
    app-bottle {
      height: 14.8rem;
    }
    .heading {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 1rem;
      margin-top: 0.85rem;
    }
    h3 {
      font-size: 1.1rem;
    }
    .price {
      font-weight: 650;
      font-variant-numeric: tabular-nums;
    }
    p {
      margin: 0.3rem 0 0;
      color: var(--muted);
      font-size: 0.975rem;
    }
    .sold-out {
      color: var(--danger);
      font-weight: 650;
    }
  `,
})
export class ProductCard {
  readonly product = input.required<Product>();
}
