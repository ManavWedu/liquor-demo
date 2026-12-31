import { openPage, productNames, setUpShop } from '../../../testing/shop-harness';

describe('Home', () => {
  beforeEach(() => setUpShop());

  it('shows only featured products', async () => {
    const { page } = await openPage('/');
    expect(productNames(page)).toEqual(['Test Gin']);
  });

  it('links to each category', async () => {
    const { page } = await openPage('/');
    const links = [...page.querySelectorAll('.categories a')].map((a) => a.getAttribute('href'));
    expect(links).toHaveLength(6);
    expect(links).toContain('/products?category=gin');
  });
});
