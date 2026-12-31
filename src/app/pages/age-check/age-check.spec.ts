import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { clickButton, settle, setUpShop } from '../../../testing/shop-harness';
import { AGE_KEY } from '../../core/age.service';
import { routes } from '../../app.routes';

describe('Age check', () => {
  beforeEach(() => setUpShop({ verified: false }));

  async function open(url: string): Promise<HTMLElement> {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(url);
    return harness.fixture.nativeElement as HTMLElement;
  }

  async function submit(page: HTMLElement, birthDate: string): Promise<void> {
    page.querySelector('input')!.value = birthDate;
    clickButton(page, 'Enter the shop');
    await settle();
  }

  function birthDateForAge(age: number): string {
    return `${new Date().getFullYear() - age}-01-01`;
  }

  it.each(['/', '/products', '/products/test-gin', '/cart'])('guards %s', async (url) => {
    await open(url);
    const current = TestBed.inject(Router).parseUrl(TestBed.inject(Router).url);
    expect(current.root.children['primary'].segments[0].path).toBe('age-check');
    expect(current.queryParams['returnUrl']).toBe(url);
  });

  it('guards every page route except the age check', () => {
    const open = routes.filter((route) => route.loadComponent && !route.canActivate);
    expect(open.map((route) => route.path)).toEqual(['age-check']);
  });

  it('lets an adult in and returns them to the page they asked for', async () => {
    const page = await open('/products?category=gin');
    await submit(page, birthDateForAge(30));
    await vi.waitFor(() => expect(TestBed.inject(Router).url).toBe('/products?category=gin'));
    expect(sessionStorage.getItem(AGE_KEY)).toBe('true');
  });

  it('ignores a return URL that points outside the shop', async () => {
    const page = await open('/age-check?returnUrl=%2F%2Fexample.com');
    await submit(page, birthDateForAge(30));
    await vi.waitFor(() => expect(TestBed.inject(Router).url).toBe('/'));
  });

  it('turns away someone under age and allows a corrected date', async () => {
    const page = await open('/cart');
    await submit(page, birthDateForAge(10));
    expect(page.querySelector('[role=alert]')?.textContent).toContain("can't come in yet");
    expect(sessionStorage.getItem(AGE_KEY)).toBeNull();

    clickButton(page, 'I entered the wrong date');
    await settle();
    expect(page.querySelector('input')).not.toBeNull();
  });

  it('asks for a valid date when the field is empty', async () => {
    const page = await open('/age-check');
    await submit(page, '');
    expect(page.querySelector('[role=alert]')?.textContent).toContain('valid date of birth');
    expect(page.querySelector('input')?.getAttribute('aria-invalid')).toBe('true');
  });
});
