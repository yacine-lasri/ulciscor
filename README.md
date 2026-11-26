# Ulciscor — Collection 01

An editorial e-commerce storefront. React 19 + Vite + Tailwind CSS v4, client-side routing, bag stored in `localStorage`.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
```

## Make it yours

| What | Where |
| --- | --- |
| Brand name, collection title, season, contact, shipping options | `src/config/site.js` |
| Products: title, price, category, sizes, sold-out sizes, copy, images | `src/data/products.js` |
| Hero, editorial and lookbook imagery + product tags | `src/data/lookbook.js` |
| Colours, fonts, easing (design tokens) | `@theme` block in `src/index.css` |
| Fonts (Google Fonts link) | `index.html` |

**Images:** drop your photos into `public/images/` and reference them as `'/images/your-file.jpg'`.
The first image in a product's `images` array is the primary shot, the second is the hover angle, and every image is
shown in the PDP gallery. The placeholder stock is forced to monochrome by `monochromeImages: true` in `site.js`; set it to
`false` once you use your own photography.

**Sold-out sizes:** list them in `soldOut`. If every size is listed, the product shows *Sold out* everywhere.

## Structure

```
src/
  config/site.js          brand-level settings
  data/products.js        catalogue + size guides
  data/lookbook.js        hero / editorial / lookbook
  context/BagContext.jsx  bag state + localStorage persistence
  hooks/                  animated <dialog>, document title
  components/             Header, MobileMenu, BagDrawer, Footer, ProductCard, SizeSelector, Accordion, Img, Reveal
  pages/                  Home, Shop, Product, Lookbook, Info, Checkout, OrderConfirmed, NotFound
```

## Notes

- Checkout is a **mock**: no payment is taken. Swap the `setTimeout` in `pages/Checkout.jsx` for Stripe / Shopify Storefront etc.
- Footer newsletter is also a mock: wire `onSubmit` in `components/Footer.jsx` to your email provider.
- When deploying as a static SPA, configure a fallback to `index.html` (e.g. Netlify `_redirects`: `/* /index.html 200`).
