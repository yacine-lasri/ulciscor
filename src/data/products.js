/**
 * ──────────────────────────────────────────────
 *  PRODUCT CATALOGUE
 * ──────────────────────────────────────────────
 *  Swap in your own inventory here. Each product:
 *
 *  slug        unique, URL-safe id   → /product/:slug
 *  title       garment name
 *  price       number (in SITE.currency)
 *  category    one of CATEGORIES ids below
 *  sizes       array of size labels, e.g. ['S','M','L','XL'] or ['OS']
 *  soldOut     sizes currently unavailable (subset of sizes)
 *  colour      short colour name
 *  description short poetic / technical copy
 *  details     bullet list for "Details & Fabric"
 *  images      array of image URLs — first = primary, second = hover.
 *              Can be remote URLs or local files placed in /public
 *              (e.g. '/images/relic-jacket-1.jpg').
 *  featured    true = shown in the home page edit
 */

// Helper for the placeholder photography (Unsplash). Remove when using your own.
const u = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80`

export const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'outerwear', label: 'Outerwear' },
  { id: 'tops', label: 'Tops' },
  { id: 'bottoms', label: 'Bottoms' },
  { id: 'accessories', label: 'Accessories' },
]

export const products = [
  // ── OUTERWEAR ─────────────────────────────
  {
    slug: 'relic-leather-jacket',
    title: 'Relic Leather Jacket',
    price: 1450,
    category: 'outerwear',
    sizes: ['S', 'M', 'L', 'XL'],
    soldOut: ['S'],
    colour: 'Black',
    description:
      'Vegetable-tanned lambskin, cut close and left to soften with wear. Asymmetric zip, hand-burnished edges. A jacket meant to record the years.',
    details: [
      '1.1mm vegetable-tanned lambskin',
      'Cupro lining',
      'Antiqued sterling zip pulls',
      'Made in Italy',
    ],
    images: [u('1551028719-00167b16eac5'), u('1520975954732-35dd22299614'), u('1617114919297-3c8ddb01f599')],
    featured: true,
  },
  {
    slug: 'shearling-flight-jacket',
    title: 'Shearling Flight Jacket',
    price: 2200,
    category: 'outerwear',
    sizes: ['S', 'M', 'L', 'XL'],
    soldOut: [],
    colour: 'Smoke',
    description:
      'Double-faced Spanish merino shearling with a waxed outer. Oversized collar, dropped shoulder. Built against wind and time.',
    details: ['Double-faced merino shearling', 'Waxed nappa outer', 'Two-way brass zip', 'Made in Spain'],
    images: [u('1559551409-dadc959f76b8'), u('1617114919297-3c8ddb01f599')],
    featured: true,
  },
  {
    slug: 'long-wool-trench',
    title: 'Long Wool Trench',
    price: 1180,
    category: 'outerwear',
    sizes: ['S', 'M', 'L', 'XL'],
    soldOut: ['XL'],
    colour: 'Stone',
    description:
      'A long, unstructured trench in brushed wool gabardine. Falls below the knee; belts loosely or not at all.',
    details: ['100% wool gabardine, 420 gsm', 'Horn buttons', 'Raw-cut storm flap', 'Made in Portugal'],
    images: [u('1539533018447-63fcce2678e3'), u('1505022610485-0249ba5b3675')],
    featured: true,
  },
  {
    slug: 'selvedge-work-jacket',
    title: 'Selvedge Work Jacket',
    price: 640,
    category: 'outerwear',
    sizes: ['S', 'M', 'L', 'XL'],
    soldOut: [],
    colour: 'Indigo Black',
    description:
      'Fourteen-ounce Japanese selvedge, rope-dyed and left raw. Corduroy collar, four patch pockets. Fades only to you.',
    details: ['14oz Japanese selvedge denim', 'Corduroy collar', 'Cast iron shank buttons', 'Made in Japan'],
    images: [u('1611312449408-fcece27cdbb7'), u('1544022613-e87ca75a784a')],
  },

  // ── TOPS ──────────────────────────────────
  {
    slug: 'heavyweight-tee-obsidian',
    title: 'Heavyweight Tee — Obsidian',
    price: 140,
    category: 'tops',
    sizes: ['S', 'M', 'L', 'XL'],
    soldOut: ['M'],
    colour: 'Obsidian',
    description:
      'Dense loopwheel jersey, knitted slowly on vintage machines. Boxed shoulder, short sleeve. The base layer of everything.',
    details: ['100% organic cotton, 300 gsm', 'Loopwheel knit, no side seams', 'Garment dyed', 'Made in Japan'],
    images: [u('1583743814966-8936f5b7be1a'), u('1622519407650-3df9883f76a5')],
    featured: true,
  },
  {
    slug: 'heavyweight-tee-bone',
    title: 'Heavyweight Tee — Bone',
    price: 140,
    category: 'tops',
    sizes: ['S', 'M', 'L', 'XL'],
    soldOut: [],
    colour: 'Bone',
    description:
      'The same loopwheel tee, undyed. Raw ecru that ages gently towards cream.',
    details: ['100% organic cotton, 300 gsm', 'Loopwheel knit, no side seams', 'Undyed', 'Made in Japan'],
    images: [u('1521572163474-6864f9cf17ab'), u('1586790170083-2f9ceadc732d')],
  },
  {
    slug: 'fleece-hood',
    title: 'Fleece Hood',
    price: 380,
    category: 'tops',
    sizes: ['S', 'M', 'L', 'XL'],
    soldOut: [],
    colour: 'Ash',
    description:
      'Brushed-back French terry with a deep double-layer hood. Washed twice for a softened, lived-in hand.',
    details: ['100% cotton fleece, 520 gsm', 'Double-layer hood', 'Flatlock seams', 'Made in Canada'],
    images: [u('1564557287817-3785e38ec1f5'), u('1556821840-3a63f95609a7')],
    featured: true,
  },
  {
    slug: 'crewneck-sweat',
    title: 'Crewneck Sweat',
    price: 290,
    category: 'tops',
    sizes: ['S', 'M', 'L', 'XL'],
    soldOut: ['S', 'XL'],
    colour: 'Chalk',
    description:
      'A plain crewneck, cut generous through the body with a long rib at hem and cuff.',
    details: ['100% cotton fleece, 480 gsm', 'Wide 1×1 rib', 'Pre-shrunk', 'Made in Canada'],
    images: [u('1620799140408-edc6dcb6d633'), u('1627225924765-552d49cf47ad')],
  },
  {
    slug: 'oxford-shirt',
    title: 'Oxford Shirt',
    price: 320,
    category: 'tops',
    sizes: ['S', 'M', 'L', 'XL'],
    soldOut: [],
    colour: 'White',
    description:
      'Heavy oxford cloth with a soft, unlined collar. Mother-of-pearl buttons. Worn tucked, untucked, or open over a tee.',
    details: ['100% cotton oxford, 160 gsm', 'Mother-of-pearl buttons', 'Single-needle stitching', 'Made in Portugal'],
    images: [u('1598033129183-c4f50c736f10'), u('1506794778202-cad84cf45f1d')],
  },

  // ── BOTTOMS ───────────────────────────────
  {
    slug: 'raw-denim-01',
    title: 'Raw Denim 01',
    price: 360,
    category: 'bottoms',
    sizes: ['28', '30', '32', '34', '36'],
    soldOut: ['28'],
    colour: 'Raw Indigo',
    description:
      'A straight, high-rise jean in unwashed selvedge. Stiff at first. Then yours.',
    details: ['15oz Japanese selvedge', 'Button fly', 'Leather patch', 'Made in Japan'],
    images: [u('1624378439575-d8705ad7ae80'), u('1604176354204-9268737828e4')],
    featured: true,
  },
  {
    slug: 'washed-denim-02',
    title: 'Washed Denim 02',
    price: 340,
    category: 'bottoms',
    sizes: ['28', '30', '32', '34', '36'],
    soldOut: [],
    colour: 'Faded Black',
    description:
      'Stone-washed by hand until the black turns to charcoal. Relaxed thigh, slight taper.',
    details: ['13.5oz cotton denim', 'Hand stone-washed', 'Zip fly', 'Made in Italy'],
    images: [u('1542272604-787c3835535d'), u('1541099649105-f69ad21f3246')],
  },
  {
    slug: 'pleated-trouser',
    title: 'Pleated Trouser',
    price: 480,
    category: 'bottoms',
    sizes: ['S', 'M', 'L', 'XL'],
    soldOut: [],
    colour: 'Khaki Stone',
    description:
      'Double-pleated cotton twill with a wide leg that breaks once over the shoe.',
    details: ['100% cotton twill', 'Double reverse pleats', 'Side adjusters', 'Made in Italy'],
    images: [u('1473966968600-fa801b869a1a'), u('1544441893-675973e31985')],
  },

  // ── ACCESSORIES ───────────────────────────
  {
    slug: 'signet-ring',
    title: 'Signet Ring',
    price: 520,
    category: 'accessories',
    sizes: ['7', '8', '9', '10', '11'],
    soldOut: ['7'],
    colour: 'Sterling',
    description:
      'Cast in solid .925 sterling and oxidised by hand, so every ring darkens differently.',
    details: ['Solid .925 sterling silver', 'Hand oxidised', 'Engraved inner band', 'Made in Los Angeles'],
    images: [u('1605100804763-247f67b3557e'), u('1611591437281-460bfbe1220a')],
    featured: true,
  },
  {
    slug: 'chain-pendant',
    title: 'Chain Pendant',
    price: 680,
    category: 'accessories',
    sizes: ['OS'],
    soldOut: ['OS'],
    colour: 'Sterling',
    description:
      'A fine sterling chain with a single hand-finished pendant. Worn close to the collarbone.',
    details: ['Solid .925 sterling silver', '55cm chain', 'Lobster clasp', 'Made in Los Angeles'],
    images: [u('1588444837495-c6cfeb53f32d'), u('1535632066927-ab7c9ab60908')],
  },
  {
    slug: 'washed-cap',
    title: 'Washed Cap',
    price: 120,
    category: 'accessories',
    sizes: ['OS'],
    soldOut: [],
    colour: 'Faded Black',
    description:
      'Six-panel cotton cap, garment-washed until it looks like you have owned it for a decade.',
    details: ['100% cotton canvas', 'Brass slide buckle', 'Garment washed', 'Made in USA'],
    images: [u('1521369909029-2afed882baee'), u('1593030761757-71fae45fa0e7')],
  },
]

// ── Helpers ─────────────────────────────────
export const getProduct = (slug) => products.find((p) => p.slug === slug)

export const isSoldOut = (product) => product.sizes.every((s) => product.soldOut?.includes(s))

export const getRelated = (product, count = 4) => {
  const same = products.filter((p) => p.slug !== product.slug && p.category === product.category)
  const rest = products.filter((p) => p.slug !== product.slug && p.category !== product.category)
  return [...same, ...rest].slice(0, count)
}

/* Size guide shown in the "Sizing" accordion. Measurements in cm. */
export const SIZE_GUIDES = {
  default: {
    note: 'Garment measurements in cm, laid flat. Cut relaxed — take your usual size.',
    headers: ['Size', 'Chest', 'Length', 'Sleeve'],
    rows: [
      ['S', '56', '70', '62'],
      ['M', '59', '72', '63'],
      ['L', '62', '74', '64'],
      ['XL', '65', '76', '65'],
    ],
  },
  bottoms: {
    note: 'Garment measurements in cm. Straight to relaxed fit — take your usual waist.',
    headers: ['Waist', 'Waist (cm)', 'Inseam', 'Leg opening'],
    rows: [
      ['28', '72', '81', '20'],
      ['30', '77', '81', '20.5'],
      ['32', '82', '82', '21'],
      ['34', '87', '82', '21.5'],
      ['36', '92', '83', '22'],
    ],
  },
  accessories: {
    note: 'Ring sizes are US. Pendant chain is 55cm. One-size items fit most.',
    headers: ['US', 'Diameter (mm)'],
    rows: [
      ['7', '17.3'],
      ['8', '18.1'],
      ['9', '18.9'],
      ['10', '19.8'],
      ['11', '20.6'],
    ],
  },
}

export const getSizeGuide = (product) =>
  product.category === 'bottoms' && !isNaN(Number(product.sizes[0]))
    ? SIZE_GUIDES.bottoms
    : product.category === 'accessories'
      ? SIZE_GUIDES.accessories
      : SIZE_GUIDES.default
