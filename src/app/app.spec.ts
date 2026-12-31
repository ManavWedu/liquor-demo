import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { clickButton, flushProducts, settle, setUpShop } from '../testing/shop-harness';
import { App } from './app';
import { CART_KEY } from './core/cart.service';

describe('App', () => {
  it('hides the shop navigation until the age check passes', async () => {
    setUpShop({ verified: false });
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('nav')).toBeNull();
  });

  it('navigates to the product list when the header search is submitted', async () => {
    setUpShop();
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    (root.querySelector('header input[type=search]') as HTMLInputElement).value = 'Gin';
    clickButton(root, 'Search');
    await vi.waitFor(() => expect(TestBed.inject(Router).url).toBe('/products?q=Gin'));
  });

  it('shows the number of items in the cart', async () => {
    setUpShop();
    localStorage.setItem(CART_KEY, '{"test-gin":3}');
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await flushProducts();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.count').textContent).toBe('3');
  });
});
