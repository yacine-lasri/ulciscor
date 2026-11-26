import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Img from '../components/Img'
import ProductCard from '../components/ProductCard'
import SizeSelector from '../components/SizeSelector'
import { Accordion, AccordionItem } from '../components/Accordion'
import { CATEGORIES, getProduct, getRelated, getSizeGuide, isSoldOut } from '../data/products'
import { useBag } from '../context/BagContext'
import { formatPrice, pad } from '../lib/format'
import { useTitle } from '../hooks/useTitle'
import NotFound from './NotFound'

export default function Product() {
  const { slug } = useParams()
  const product = getProduct(slug)
  if (!product) return <NotFound message="This piece is no longer in the archive." />
  // key resets selection state when navigating between products
  return <ProductView key={product.slug} product={product} />
}

function ProductView({ product }) {
  useTitle(product.title)
  const { add, open } = useBag()
  const available = product.sizes.filter((s) => !product.soldOut?.includes(s))
  const soldOut = isSoldOut(product)
  const [size, setSize] = useState(product.sizes.length === 1 && available.length === 1 ? available[0] : null)
  const [error, setError] = useState(null)
  const [added, setAdded] = useState(false)
  const [slide, setSlide] = useState(0)
  const galleryRef = useRef(null)
  const sizesRef = useRef(null)
  const category = CATEGORIES.find((c) => c.id === product.category)
  const guide = getSizeGuide(product)

  // Mobile gallery counter
  useEffect(() => {
    const el = galleryRef.current
    if (!el) return
    const onScroll = () => setSlide(Math.round(el.scrollLeft / el.clientWidth))
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!added) return
    const t = setTimeout(() => setAdded(false), 2200)
    return () => clearTimeout(t)
  }, [added])

  const onAdd = (e) => {
    e.preventDefault()
    if (soldOut) return
    if (!size) {
      setError('Please select a size')
      sizesRef.current?.querySelector('input:not(:disabled)')?.focus()
      return
    }
    add(product.slug, size)
    setAdded(true)
    open()
  }

  return (
    <>
      <article className="grid lg:grid-cols-2">
        {/* ── Gallery ── */}
        <div className="relative">
          <div
            ref={galleryRef}
            className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto lg:flex-col lg:gap-px lg:overflow-visible"
            aria-label={`${product.title} images`}
            tabIndex={0}
          >
            {product.images.map((src, i) => (
              <div key={src} className="w-full shrink-0 snap-start">
                <Img
                  src={src}
                  alt={`${product.title} — view ${i + 1}`}
                  ratio="4/5"
                  priority={i === 0}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </div>
            ))}
          </div>
          {product.images.length > 1 && (
            <p className="label pointer-events-none absolute right-4 bottom-4 text-bone tabular-nums mix-blend-difference lg:hidden">
              {pad(slide + 1)} / {pad(product.images.length)}
            </p>
          )}
        </div>

        {/* ── Purchase panel ── */}
        <div className="lg:sticky lg:top-16 lg:h-[calc(100dvh-4rem)] lg:self-start lg:overflow-y-auto">
          <div className="flex min-h-full flex-col justify-center px-5 py-12 md:px-10 lg:px-[min(8vw,8rem)]">
            <nav aria-label="Breadcrumb" className="label mb-10 text-stone">
              <Link to="/shop" className="link-line hover:text-ink">Shop</Link>
              <span className="mx-2">/</span>
              <Link to={`/shop?category=${product.category}`} className="link-line hover:text-ink">{category?.label}</Link>
            </nav>

            <h1 className="display text-5xl md:text-6xl">{product.title}</h1>
            <div className="label mt-5 flex gap-6 tabular-nums">
              <span>{formatPrice(product.price)}</span>
              <span className="text-stone">{product.colour}</span>
            </div>

            <p className="display mt-8 max-w-md text-[1.4rem] leading-snug text-charcoal">{product.description}</p>

            <form onSubmit={onAdd} className="mt-10 max-w-md" noValidate>
              <div ref={sizesRef}>
                <SizeSelector
                  sizes={product.sizes}
                  soldOut={product.soldOut}
                  value={size}
                  onChange={(s) => {
                    setSize(s)
                    setError(null)
                  }}
                  error={error}
                  name={`size-${product.slug}`}
                />
              </div>

              <button
                type="submit"
                disabled={soldOut}
                className={`label mt-8 flex h-14 w-full items-center justify-center border transition-colors duration-500 ${
                  soldOut
                    ? 'border-hair text-stone'
                    : 'border-ink bg-ink text-bone hover:bg-transparent hover:text-ink'
                }`}
              >
                {soldOut ? 'Sold out' : added ? 'Added to bag' : 'Add to bag'}
              </button>
              <p className="label mt-4 text-stone">Complimentary shipping &amp; returns</p>
            </form>

            <div className="mt-12 max-w-md">
              <Accordion label="Product information">
                <AccordionItem title="Details & Fabric">
                  <ul className="space-y-1">
                    {product.details.map((d) => (
                      <li key={d}>— {d}</li>
                    ))}
                  </ul>
                </AccordionItem>
                <AccordionItem title="Sizing">
                  <p className="mb-4 text-stone">{guide.note}</p>
                  <table className="w-full text-left tabular-nums">
                    <thead>
                      <tr className="border-b border-hair">
                        {guide.headers.map((h) => (
                          <th key={h} scope="col" className="label py-2 font-normal text-stone">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {guide.rows.map((row) => (
                        <tr key={row[0]} className="border-b border-hair last:border-0">
                          {row.map((cell, i) =>
                            i === 0 ? (
                              <th key={i} scope="row" className="py-2 font-normal">{cell}</th>
                            ) : (
                              <td key={i} className="py-2">{cell}</td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </AccordionItem>
                <AccordionItem title="Shipping">
                  <p>
                    Complimentary standard shipping worldwide (4–6 business days). Express available at checkout.
                    Returns accepted within 30 days, unworn and with tags.{' '}
                    <Link to="/info#shipping" className="underline underline-offset-4">Full policy</Link>
                  </p>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>
      </article>

      {/* ── Related ── */}
      <section className="mt-32 px-5 md:px-10" aria-labelledby="related-title">
        <div className="mb-12 flex items-baseline justify-between border-t border-hair pt-5">
          <h2 id="related-title" className="label">Consider also</h2>
          <Link to="/shop" className="label link-line text-stone hover:text-ink">All pieces</Link>
        </div>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-8 lg:grid-cols-4">
          {getRelated(product).map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} sizes="(min-width: 1024px) 25vw, 50vw" />
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
