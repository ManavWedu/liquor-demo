import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { clickButton, openPage, settle, setUpShop } from '../../../testing/shop-harness';
import { CartService } from '../../core/cart.service';

describe('ProductDetail', () => {
  beforeEach(() => setUpShop());

  it('shows the product and sets the page title', async () => {
    const { page } = await openPage('/products/test-gin');
    expect(page.querySelector('h1')?.textContent).toBe('Test Gin');
    expect(page.textContent).toContain('$40.00');
    expect(page.textContent).toContain('700 ml');
    expect(TestBed.inject(Title).getTitle()).toContain('Test Gin');
  });

  it('adds the chosen quantity to the cart', async () => {
    const { page } = await openPage('/products/test-gin');
    clickButton(page, 'Increase quantity');
    await settle();
    clickButton(page, 'Add to cart');
    await settle();
    expect(TestBed.inject(CartService).quantityOf('test-gin')).toBe(2);
    expect(page.querySelector('.added')?.textContent).toContain('Added 2 to your cart.');
  });

  it('stops selling once all the stock is in the cart', async () => {
    const { page } = await openPage('/products/test-rum');
    clickButton(page, 'Increase quantity');
    await settle();
    clickButton(page, 'Add to cart');
    await settle();
    expect(page.textContent).toContain('All 2 in stock are in your cart.');
    expect(page.querySelector('app-quantity-stepper')).toBeNull();
  });

  it('does not sell a sold-out product', async () => {
    const { page } = await openPage('/products/empty-ale');
    expect(page.textContent).toContain('Sold out');
    expect(page.querySelector('button')).toBeNull();
  });

  it('explains when the product does not exist', async () => {
    const { page } = await openPage('/products/nope');
    expect(page.querySelector('h1')?.textContent).toContain("don't stock that bottle");
  });
});
