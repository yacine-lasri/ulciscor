import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import { CATEGORIES, products } from '../data/products'
import { SITE } from '../config/site'
import { useTitle } from '../hooks/useTitle'

/*
 * Editorial rhythm on desktop (6-col grid): two large pieces, then three smaller ones, repeating.
 * Tablet/mobile fall back to an even 2-column grid.
 */
const rhythm = (i) => (i % 5 < 2 ? 'lg:col-span-3' : 'lg:col-span-2')

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const active = CATEGORIES.some((c) => c.id === params.get('category')) ? params.get('category') : 'all'
  const list = active === 'all' ? products : products.filter((p) => p.category === active)
  const activeLabel = CATEGORIES.find((c) => c.id === active)?.label

  useTitle(active === 'all' ? 'Shop' : activeLabel)

  const select = (id) => {
    if (id === 'all') setParams({}, { replace: true })
    else setParams({ category: id }, { replace: true })
  }

  return (
    <div className="pt-28 md:pt-40">
      {/* Title */}
      <header className="grid grid-cols-12 items-end gap-y-6 px-5 pb-12 md:px-10 md:pb-20">
        <div className="col-span-12 md:col-span-8">
          <p className="label mb-5 text-stone">
            {SITE.season} — {SITE.collection}
          </p>
          <h1 className="display text-[18vw] md:text-[8.5rem]">{active === 'all' ? 'Shop' : activeLabel}</h1>
        </div>
        <p className="col-span-12 max-w-xs text-stone md:col-span-4 md:justify-self-end md:text-right">
          {SITE.tagline} Complimentary shipping and returns on every order.
        </p>
      </header>

      {/* Filter bar */}
      <nav
        aria-label="Categories"
        className="sticky top-14 z-30 border-y border-hair bg-bone/95 backdrop-blur-sm md:top-16"
      >
        <div className="no-scrollbar flex items-center justify-between gap-8 overflow-x-auto px-5 md:px-10">
          <ul className="flex shrink-0 gap-7 md:gap-10">
            {CATEGORIES.map((c) => {
              const n = c.id === 'all' ? products.length : products.filter((p) => p.category === c.id).length
              const isActive = c.id === active
              return (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => select(c.id)}
                    aria-pressed={isActive}
                    className={`label link-line py-4 transition-colors duration-500 ${isActive ? 'text-ink' : 'text-stone hover:text-ink'}`}
                  >
                    {c.label}
                    <sup className="ml-1 text-[0.6rem] tabular-nums">{n}</sup>
                  </button>
                </li>
              )
            })}
          </ul>
          <p className="label hidden shrink-0 text-stone tabular-nums md:block" aria-live="polite">
            {list.length} {list.length === 1 ? 'piece' : 'pieces'}
          </p>
        </div>
      </nav>

      {/* Grid */}
      {list.length === 0 ? (
        <div className="px-5 py-40 text-center md:px-10">
          <p className="display text-5xl">Nothing here, yet.</p>
          <button type="button" onClick={() => select('all')} className="label link-line mt-6">
            View all pieces
          </button>
        </div>
      ) : (
        <ul key={active} className="grid animate-fade-in grid-cols-2 gap-x-4 gap-y-16 px-5 pt-12 md:gap-x-8 md:gap-y-24 md:px-10 md:pt-16 lg:grid-cols-6">
          {list.map((p, i) => (
            <li key={p.slug} className={rhythm(i)}>
              <Reveal delay={(i % 3) * 90}>
                <ProductCard
                  product={p}
                  priority={i < 2}
                  sizes={i % 5 < 2 ? '(min-width: 1024px) 50vw, 50vw' : '(min-width: 1024px) 33vw, 50vw'}
                />
              </Reveal>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
