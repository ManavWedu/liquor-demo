import { Injectable, computed, inject, signal } from '@angular/core';
import { Product } from './product';
import { ProductService } from './product.service';
import { readStorage, writeStorage } from './storage';

export const CART_KEY = 'lanternfish.cart';

export interface CartLine {
  product: Product;
  quantity: number;
  totalCents: number;
}

type Quantities = Readonly<Record<string, number>>;

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly productService = inject(ProductService);
  private readonly quantities = signal<Quantities>(loadQuantities());

  /** Saved items that left the catalogue are dropped, and quantities never exceed stock. */
  readonly lines = computed<CartLine[]>(() => {
    const quantities = this.quantities();
    return this.productService.products().flatMap((product) => {
      const quantity = Math.min(quantities[product.id] ?? 0, product.stock);
      return quantity > 0 ? [{ product, quantity, totalCents: quantity * product.priceCents }] : [];
    });
  });
  readonly count = computed(() => this.lines().reduce((sum, line) => sum + line.quantity, 0));
  readonly subtotalCents = computed(() =>
    this.lines().reduce((sum, line) => sum + line.totalCents, 0),
  );

  quantityOf(productId: string): number {
    return this.lines().find((line) => line.product.id === productId)?.quantity ?? 0;
  }

  add(product: Product, quantity: number): void {
    this.setQuantity(product, this.quantityOf(product.id) + quantity);
  }

  setQuantity(product: Product, quantity: number): void {
    const next = { ...this.quantities() };
    const clamped = Math.min(Math.max(0, Math.trunc(quantity)), product.stock);
    if (clamped > 0) {
      next[product.id] = clamped;
    } else {
      delete next[product.id];
    }
    this.quantities.set(next);
    writeStorage(() => localStorage, CART_KEY, JSON.stringify(next));
  }

  remove(product: Product): void {
    this.setQuantity(product, 0);
  }
}

function loadQuantities(): Quantities {
  try {
    const saved: unknown = JSON.parse(readStorage(() => localStorage, CART_KEY) ?? '{}');
    if (typeof saved !== 'object' || saved === null) return {};
    return Object.fromEntries(
      Object.entries(saved).filter(([, quantity]) => Number.isInteger(quantity) && quantity > 0),
    );
  } catch {
    return {};
  }
}
