/**
 * ──────────────────────────────────────────────
 *  SITE CONFIG — edit brand-level copy here.
 * ──────────────────────────────────────────────
 */
export const SITE = {
  brand: 'ULCISCOR',
  // Shown in the hero and collection headers
  collection: 'Collection 01',
  collectionName: 'Vestiges',
  season: 'AW26',
  tagline: 'Garments made slowly, for a long life.',

  // Commerce
  currency: 'USD',
  locale: 'en-US',
  shippingOptions: [
    { id: 'standard', label: 'Standard', detail: '4–6 business days', price: 0 },
    { id: 'express', label: 'Express', detail: '1–2 business days', price: 30 },
  ],

  // Contact & social
  email: 'studio@ulciscor.com',
  instagram: 'https://www.instagram.com/',
  city: 'Los Angeles',

  // Placeholder photography is colour stock; this renders it monochrome
  // so the site stays cohesive. Set to false once you use your own images.
  monochromeImages: true,
}
