import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../app/app.routes';
import { AGE_KEY } from '../app/core/age.service';
import { Product } from '../app/core/product';

export function makeProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: 'test-gin',
    name: 'Test Gin',
    category: 'gin',
    priceCents: 4000,
    volumeMl: 700,
    abv: 40,
    stock: 5,
    featured: false,
    shape: 'tall',
    colour: '#2f8f83',
    summary: 'Juniper and lemon.',
    description: 'A gin for tests.',
    serve: 'With tonic.',
    ...overrides,
  };
}

export const TEST_PRODUCTS = [
  makeProduct({ featured: true }),
  makeProduct({ id: 'test-rum', name: 'Test Rum', category: 'rum', priceCents: 2550, stock: 2 }),
  makeProduct({ id: 'empty-ale', name: 'Empty Ale', category: 'beer', priceCents: 450, stock: 0 }),
];

export function setUpShop({ verified = true } = {}): void {
  localStorage.clear();
  sessionStorage.clear();
  if (verified) sessionStorage.setItem(AGE_KEY, 'true');
  TestBed.configureTestingModule({
    providers: [
      provideHttpClient(),
      provideHttpClientTesting(),
      provideRouter(routes, withComponentInputBinding()),
    ],
  });
}

/** Opens a real route, answers the catalogue request and returns the rendered page. */
export async function openPage(url: string, products: Product[] = TEST_PRODUCTS) {
  const harness = await RouterTestingHarness.create();
  await harness.navigateByUrl(url);
  await flushProducts(products);
  return { harness, page: harness.routeNativeElement as HTMLElement };
}

export async function flushProducts(products: Product[] = TEST_PRODUCTS): Promise<void> {
  TestBed.tick();
  TestBed.inject(HttpTestingController).expectOne('data/products.json').flush(products);
  await settle();
}

export async function settle(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve));
  TestBed.tick();
}

export function clickButton(page: HTMLElement, name: string): void {
  const button = [...page.querySelectorAll('button')].find(
    (item) => (item.getAttribute('aria-label') ?? item.textContent).trim() === name,
  );
  if (!button) throw new Error(`No button named "${name}"`);
  button.click();
}

export function productNames(page: HTMLElement): string[] {
  return [...page.querySelectorAll('app-product-card h3')].map((item) => item.textContent.trim());
}
