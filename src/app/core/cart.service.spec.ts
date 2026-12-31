import { TestBed } from '@angular/core/testing';
import { TEST_PRODUCTS, flushProducts, setUpShop } from '../../testing/shop-harness';
import { CART_KEY, CartService } from './cart.service';

describe('CartService', () => {
  const [gin, rum, soldOut] = TEST_PRODUCTS;

  async function createCart(saved?: string): Promise<CartService> {
    if (saved !== undefined) localStorage.setItem(CART_KEY, saved);
    const cart = TestBed.inject(CartService);
    await flushProducts();
    return cart;
  }

  beforeEach(() => setUpShop());

  it('adds up quantities and the subtotal', async () => {
    const cart = await createCart();
    cart.add(gin, 1);
    cart.add(gin, 2);
    cart.add(rum, 1);
    expect(cart.count()).toBe(4);
    expect(cart.subtotalCents()).toBe(3 * 4000 + 2550);
  });

  it('never holds more than the stock', async () => {
    const cart = await createCart();
    cart.add(rum, 10);
    cart.add(soldOut, 1);
    expect(cart.quantityOf(rum.id)).toBe(2);
    expect(cart.quantityOf(soldOut.id)).toBe(0);
  });

  it('removes a product', async () => {
    const cart = await createCart();
    cart.add(gin, 2);
    cart.remove(gin);
    expect(cart.lines()).toEqual([]);
    expect(localStorage.getItem(CART_KEY)).toBe('{}');
  });

  it('saves changes', async () => {
    const cart = await createCart();
    cart.add(gin, 2);
    expect(JSON.parse(localStorage.getItem(CART_KEY)!)).toEqual({ 'test-gin': 2 });
  });

  it('restores a saved cart, dropping unknown products and bad quantities', async () => {
    const cart = await createCart('{"test-gin":2,"gone":1,"test-rum":-4,"empty-ale":"x"}');
    expect(cart.lines().map((line) => [line.product.id, line.quantity])).toEqual([['test-gin', 2]]);
  });

  it.each(['not json', 'null', '7'])('starts empty when the saved cart is %s', async (saved) => {
    expect((await createCart(saved)).count()).toBe(0);
  });
});
