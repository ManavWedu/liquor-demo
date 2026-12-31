import { HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import {
  clickButton,
  flushProducts,
  openPage,
  productNames,
  settle,
  setUpShop,
} from '../../../testing/shop-harness';

describe('ProductList', () => {
  beforeEach(() => setUpShop());

  it.each([
    ['/products', ['Empty Ale', 'Test Gin', 'Test Rum']],
    ['/products?category=rum', ['Test Rum']],
    ['/products?q=%20GIN', ['Test Gin']],
    ['/products?sort=price-asc', ['Empty Ale', 'Test Rum', 'Test Gin']],
    ['/products?sort=price-desc', ['Test Gin', 'Test Rum', 'Empty Ale']],
    ['/products?sort=toString', ['Empty Ale', 'Test Gin', 'Test Rum']],
  ])('lists the right products for %s', async (url, names) => {
    const { page } = await openPage(url);
    expect(productNames(page)).toEqual(names);
  });

  it('puts the search in the URL and keeps the category', async () => {
    const { page } = await openPage('/products?category=gin');
    const search = page.querySelector<HTMLInputElement>('input[type=search]')!;
    search.value = 'nothing';
    search.dispatchEvent(new Event('input'));
    await settle();
    expect(TestBed.inject(Router).url).toBe('/products?category=gin&q=nothing');
    expect(page.textContent).toContain('Nothing matches those filters.');
  });

  it('marks sold-out products', async () => {
    const { page } = await openPage('/products?category=beer');
    expect(page.querySelector('app-product-card')?.textContent).toContain('Sold out');
  });

  it('offers a retry when the products fail to load', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/products');
    TestBed.tick();
    TestBed.inject(HttpTestingController)
      .expectOne('data/products.json')
      .flush('', { status: 500, statusText: 'Server Error' });
    await settle();
    const page = harness.routeNativeElement as HTMLElement;
    expect(page.querySelector('[role=alert]')?.textContent).toContain("didn't load");

    clickButton(page, 'Try again');
    await flushProducts();
    expect(productNames(page)).toHaveLength(3);
  });
});
