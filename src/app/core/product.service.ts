import { httpResource } from '@angular/common/http';
import { Injectable, computed } from '@angular/core';
import { Product } from './product';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly resource = httpResource<Product[]>(() => 'data/products.json');

  // value() throws while a resource is in its error state, so read it only when present.
  readonly products = computed(() => (this.resource.hasValue() ? this.resource.value() : []));
  readonly loading = this.resource.isLoading;
  readonly failed = computed(() => this.resource.error() !== undefined);

  reload(): void {
    this.resource.reload();
  }
}
