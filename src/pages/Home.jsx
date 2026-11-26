import { Link } from 'react-router-dom'
import Img from '../components/Img'
import Reveal from '../components/Reveal'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'
import { HERO, EDITORIAL } from '../data/lookbook'
import { SITE } from '../config/site'
import { useTitle } from '../hooks/useTitle'

// Asymmetric placements for the six featured pieces (12-col grid)
const PLACEMENTS = [
  'col-span-10 md:col-span-6 md:col-start-1',
  'col-span-8 col-start-5 mt-16 md:col-span-4 md:col-start-9 md:mt-56',
  'col-span-9 col-start-2 mt-16 md:col-span-4 md:col-start-2 md:mt-0',
  'col-span-10 col-start-3 mt-16 md:col-span-5 md:col-start-7 md:mt-40',
  'col-span-8 mt-16 md:col-span-5 md:col-start-1 md:mt-0',
  'col-span-9 col-start-4 mt-16 md:col-span-4 md:col-start-8 md:mt-64',
]

export default function Home() {
  useTitle()
  const featured = products.filter((p) => p.featured).slice(0, 6)

  return (
    <>
      {/* ── HERO ───────────────────────────── */}
      <section className="relative h-[100svh] min-h-[560px] overflow-hidden bg-obsidian text-bone" aria-labelledby="hero-title">
        <div className="absolute inset-0 grid md:grid-cols-2">
          <Img src={HERO.left} alt={HERO.alt} ratio={null} priority sizes="(min-width: 768px) 50vw, 100vw" className="h-full" imgClassName="opacity-90" />
          <Img src={HERO.right} alt="" ratio={null} sizes="50vw" className="hidden h-full md:block" imgClassName="opacity-90" />
        </div>
        <div className="absolute inset-0 bg-obsidian/30" aria-hidden="true" />
        {/* centre hairline */}
        <div className="absolute inset-y-0 left-1/2 hidden w-px bg-bone/25 md:block" aria-hidden="true" />

        <div className="relative flex h-full flex-col justify-end px-5 pb-8 md:px-10 md:pb-10">
          <p className="label mb-4 opacity-80">
            {SITE.season} — {SITE.collection}
          </p>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <h1 id="hero-title" className="display text-[22vw] md:text-[12vw]">
              {SITE.collectionName}
            </h1>
            <Link to="/shop" className="label link-line self-start md:mb-[1.6vw] md:self-auto">
              Enter collection →
            </Link>
          </div>
        </div>
      </section>

      {/* ── STATEMENT ──────────────────────── */}
      <section className="px-5 py-32 md:px-10 md:py-48">
        <div className="grid grid-cols-12 gap-y-10">
          <Reveal className="col-span-12 md:col-span-2">
            <p className="label text-stone">( {SITE.brand} )</p>
          </Reveal>
          <Reveal as="p" delay={120} className="display col-span-12 text-[2.4rem] leading-[1.05] md:col-span-8 md:text-[4.2rem]">
            Latin — <em>to avenge.</em> Garments made slowly, against the disposable. Heavy cloth, honest seams, objects
            that grow more themselves with every year worn.
          </Reveal>
        </div>
      </section>

      {/* ── EDITORIAL PREVIEW ──────────────── */}
      <section aria-labelledby="edit-title" className="px-5 md:px-10">
        <div className="mb-16 flex items-baseline justify-between border-t border-hair pt-5">
          <h2 id="edit-title" className="label">The Edit</h2>
          <Link to="/shop" className="label link-line text-stone hover:text-ink">
            View all {products.length} pieces
          </Link>
        </div>
        <div className="grid grid-cols-12 gap-x-5 md:gap-x-8">
          {featured.slice(0, 2).map((p, i) => (
            <Reveal key={p.slug} className={PLACEMENTS[i]} delay={i * 120}>
              <ProductCard product={p} index={i + 1} sizes="(min-width: 768px) 50vw, 85vw" />
            </Reveal>
          ))}
        </div>
      </section>

      {/* full-bleed break */}
      <section className="my-32 md:my-48" aria-label="Campaign">
        <Reveal>
          <Img src={EDITORIAL.feature} alt={EDITORIAL.featureAlt} ratio={null} className="aspect-[4/5] md:aspect-[21/9]" sizes="100vw" />
        </Reveal>
        <div className="mt-4 flex justify-between px-5 md:px-10">
          <p className="label text-stone">Fig. 01 — The rail</p>
          <Link to="/lookbook" className="label link-line">View lookbook</Link>
        </div>
      </section>

      <section className="px-5 md:px-10" aria-label="More pieces">
        <div className="grid grid-cols-12 gap-x-5 md:gap-x-8">
          {featured.slice(2, 4).map((p, i) => (
            <Reveal key={p.slug} className={PLACEMENTS[i + 2]} delay={i * 120}>
              <ProductCard product={p} index={i + 3} sizes="(min-width: 768px) 40vw, 85vw" />
            </Reveal>
          ))}
        </div>
      </section>

      {/* typographic statement */}
      <section className="px-5 py-32 text-center md:py-56" aria-label="Statement">
        <Reveal as="p" className="display mx-auto max-w-5xl text-[3.2rem] md:text-[7.5rem]">
          Objects, <em>not</em> products.
        </Reveal>
        <Reveal as="p" delay={150} className="label mt-8 text-stone">
          Sterling, leather, loopwheel cotton
        </Reveal>
      </section>

      <section className="px-5 md:px-10" aria-label="Final pieces">
        <div className="grid grid-cols-12 gap-x-5 md:gap-x-8">
          {featured.slice(4, 6).map((p, i) => (
            <Reveal key={p.slug} className={PLACEMENTS[i + 4]} delay={i * 120}>
              <ProductCard product={p} index={i + 5} sizes="(min-width: 768px) 40vw, 85vw" />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-32 flex flex-col items-center gap-6 border-t border-hair pt-16 md:mt-48">
          <p className="label text-stone">{SITE.collection} — {products.length} pieces</p>
          <Link
            to="/shop"
            className="label border border-ink px-10 py-4 transition-colors duration-500 hover:bg-ink hover:text-bone"
          >
            Shop the collection
          </Link>
        </Reveal>
      </section>
    </>
  )
}
