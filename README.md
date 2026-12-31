# liquor-demo

Grok Automated Project

An Angular storefront for Lanternfish Bottle Shop, a made-up liquor shop. All products are dummy data, and there is no backend, checkout or API key.

## Commands

```bash
npm ci
npm start        # http://localhost:4200
npm test         # unit tests (watches in an interactive terminal)
npm run build    # output in dist/
```

## How it works

- `public/data/products.json` holds the catalogue. Prices are in cents.
- Every page except `/age-check` is behind `ageGuard`. The minimum age is `LEGAL_AGE` in `src/app/core/age.ts`. A pass is remembered in this browser until storage is cleared, and the birth date is not saved.
- The cart is saved in `localStorage` and never holds more than the stock of a product.

The age check runs only in the browser. It is a demo, not a compliant age verification system.
