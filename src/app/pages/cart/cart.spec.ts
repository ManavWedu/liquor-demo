import { clickButton, openPage, settle, setUpShop } from '../../../testing/shop-harness';
import { CART_KEY } from '../../core/cart.service';

describe('Cart', () => {
  beforeEach(() => setUpShop());

  it('shows an empty cart', async () => {
    const { page } = await openPage('/cart');
    expect(page.textContent).toContain('Your cart is empty.');
  });

  it('shows line totals and the subtotal, and updates them', async () => {
    localStorage.setItem(CART_KEY, '{"test-gin":2,"test-rum":2}');
    const { page } = await openPage('/cart');
    expect([...page.querySelectorAll('.total')].map((item) => item.textContent)).toEqual([
      '$80.00',
      '$51.00',
    ]);
    expect(page.querySelector('.subtotal')?.textContent).toContain('$131.00');

    clickButton(page, 'Decrease quantity');
    await settle();
    expect(page.querySelector('.subtotal')?.textContent).toContain('$91.00');
  });

  it('removes a line and moves focus to the heading', async () => {
    localStorage.setItem(CART_KEY, '{"test-gin":1}');
    const { page } = await openPage('/cart');
    clickButton(page, 'Remove Test Gin');
    await settle();
    expect(page.textContent).toContain('Your cart is empty.');
    expect(document.activeElement).toBe(page.querySelector('h1'));
  });
});
