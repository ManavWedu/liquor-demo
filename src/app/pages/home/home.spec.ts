import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { clickButton, openPage, productNames, setUpShop } from '../../../testing/shop-harness';

describe('Home', () => {
  beforeEach(() => setUpShop());

  it('shows only featured products', async () => {
    const { page } = await openPage('/');
    expect(productNames(page)).toEqual(['Test Gin']);
  });

  it('navigates to the product list when find-by-name search is submitted', async () => {
    const { page } = await openPage('/');
    (page.querySelector('#home-name-search') as HTMLInputElement).value = 'Rum';
    clickButton(page, 'Search');
    await vi.waitFor(() => expect(TestBed.inject(Router).url).toBe('/products?q=Rum'));
  });

  it('links to each category', async () => {
    const { page } = await openPage('/');
    const links = [...page.querySelectorAll('.categories a')].map((a) => a.getAttribute('href'));
    expect(links).toHaveLength(6);
    expect(links).toContain('/products?category=gin');
  });
});
