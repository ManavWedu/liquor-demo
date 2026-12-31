import products from '../../../public/data/products.json';
import { CATEGORIES } from './product';

describe('products.json', () => {
  it('has unique ids', () => {
    expect(new Set(products.map((product) => product.id)).size).toBe(products.length);
  });

  it('uses known categories and whole-cent prices', () => {
    const categories: string[] = CATEGORIES.map((category) => category.id);
    for (const product of products) {
      expect(categories).toContain(product.category);
      expect(Number.isInteger(product.priceCents) && product.priceCents > 0).toBe(true);
    }
  });

  it('has something in every category', () => {
    const used = new Set(products.map((product) => product.category));
    expect(used.size).toBe(CATEGORIES.length);
  });
});
