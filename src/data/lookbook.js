/**
 * ──────────────────────────────────────────────
 *  LOOKBOOK & EDITORIAL IMAGERY
 * ──────────────────────────────────────────────
 *  layout controls the asymmetric placement on the lookbook page:
 *    'full'  – edge-to-edge
 *    'left'  – large, offset left
 *    'right' – large, offset right
 *    'pair'  – half width (consecutive pairs sit side by side)
 *  products: slugs from data/products.js that are tagged on the image.
 */
const u = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80`

export const HERO = {
  left: u('1506794778202-cad84cf45f1d'),
  right: u('1550246140-5119ae4790b8'),
  alt: 'Campaign — Collection 01',
}

export const EDITORIAL = {
  // Full-bleed break on the home page
  feature: u('1445205170230-053b83016050'),
  featureAlt: 'The atelier rail, Collection 01',
  // Image paired with the brand statement
  statement: u('1488161628813-04466f872be2'),
  statementAlt: 'Figure in a circular window',
  // About page
  about: u('1558769132-cb1aea458c5e'),
  aboutAlt: 'Undyed garments hanging in the studio',
}

export const looks = [
  { id: 1, image: u('1520975954732-35dd22299614'), layout: 'left', caption: 'Brick, early morning.', products: ['relic-leather-jacket', 'washed-denim-02'] },
  { id: 2, image: u('1488161628813-04466f872be2'), layout: 'right', caption: 'The round window.', products: ['long-wool-trench', 'pleated-trouser'] },
  { id: 3, image: u('1445205170230-053b83016050'), layout: 'full', caption: 'Rail study, studio.', products: [] },
  { id: 4, image: u('1622519407650-3df9883f76a5'), layout: 'pair', caption: 'Obsidian.', products: ['heavyweight-tee-obsidian', 'raw-denim-01'] },
  { id: 5, image: u('1564557287817-3785e38ec1f5'), layout: 'pair', caption: 'Ash fleece, late.', products: ['fleece-hood'] },
  { id: 6, image: u('1552374196-1ab2a1c593e8'), layout: 'left', caption: 'Seated.', products: ['oxford-shirt', 'pleated-trouser'] },
  { id: 7, image: u('1536766820879-059fec98ec0a'), layout: 'right', caption: 'After dark.', products: ['signet-ring', 'chain-pendant'] },
  { id: 8, image: u('1617114919297-3c8ddb01f599'), layout: 'pair', caption: 'Smoke.', products: ['shearling-flight-jacket'] },
  { id: 9, image: u('1550246140-5119ae4790b8'), layout: 'pair', caption: 'Rest.', products: ['heavyweight-tee-obsidian', 'washed-cap'] },
]
