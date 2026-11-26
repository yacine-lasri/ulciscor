import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import Img from '../components/Img'
import Reveal from '../components/Reveal'
import { looks } from '../data/lookbook'
import { getProduct } from '../data/products'
import { formatPrice, pad } from '../lib/format'
import { SITE } from '../config/site'
import { useTitle } from '../hooks/useTitle'

function Look({ look, className = '', ratio = '3/4', sizes = '(min-width: 768px) 55vw, 100vw' }) {
  const tagged = look.products.map(getProduct).filter(Boolean)
  return (
    <Reveal as="figure" className={className}>
      <Img src={look.image} alt={`Look ${pad(look.id)} — ${look.caption}`} ratio={ratio} sizes={sizes} />
      <figcaption className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 px-5 md:px-0">
        <span className="label tabular-nums">Look {pad(look.id)}</span>
        <span className="display text-xl leading-none italic text-charcoal">{look.caption}</span>
        {tagged.length > 0 && (
          <ul className="col-start-2 mt-2 space-y-1.5">
            {tagged.map((p) => (
              <li key={p.slug}>
                <Link to={`/product/${p.slug}`} className="label group inline-flex gap-3 text-stone hover:text-ink">
                  <span className="link-line group-hover:[background-position:0%_100%] group-hover:[background-size:100%_1px]">
                    {p.title}
                  </span>
                  <span className="tabular-nums">{formatPrice(p.price)}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </figcaption>
    </Reveal>
  )
}

/* Group consecutive "pair" looks into rows of two */
function groupLooks(items) {
  const out = []
  for (let i = 0; i < items.length; i++) {
    const l = items[i]
    if (l.layout === 'pair' && items[i + 1]?.layout === 'pair') {
      out.push({ type: 'pair', items: [l, items[i + 1]] })
      i++
    } else out.push({ type: l.layout, items: [l] })
  }
  return out
}

export default function Lookbook() {
  useTitle('Lookbook')
  const groups = groupLooks(looks)

  return (
    <div className="pt-28 md:pt-40">
      <header className="grid grid-cols-12 items-end gap-y-6 px-5 pb-20 md:px-10 md:pb-32">
        <div className="col-span-12 md:col-span-8">
          <p className="label mb-5 text-stone">
            {SITE.season} — {SITE.collection}
          </p>
          <h1 className="display text-[18vw] md:text-[8.5rem]">Lookbook</h1>
        </div>
        <p className="col-span-12 max-w-sm text-stone md:col-span-4 md:justify-self-end md:text-right">
          “{SITE.collectionName}” — {looks.length} studies in weight, wear and patience. Select a piece to view it.
        </p>
      </header>

      <div className="space-y-28 md:space-y-48">
        {groups.map((g, gi) => (
          <Fragment key={gi}>
            {g.type === 'full' && <Look look={g.items[0]} ratio={null} className="[&>div:first-child]:aspect-[4/5] md:[&>div:first-child]:aspect-[21/9] md:[&>figcaption]:px-10" sizes="100vw" />}
            {g.type === 'left' && (
              <div className="md:px-10">
                <Look look={g.items[0]} className="md:w-7/12" />
              </div>
            )}
            {g.type === 'right' && (
              <div className="md:px-10">
                <Look look={g.items[0]} className="md:ml-auto md:w-5/12" sizes="(min-width: 768px) 42vw, 100vw" />
              </div>
            )}
            {(g.type === 'pair' || (g.type !== 'full' && g.type !== 'left' && g.type !== 'right')) && (
              <div className="grid gap-y-28 md:grid-cols-12 md:gap-x-8 md:px-10">
                <Look look={g.items[0]} className="md:col-span-5" sizes="(min-width: 768px) 42vw, 100vw" />
                {g.items[1] && (
                  <Look look={g.items[1]} className="md:col-span-5 md:col-start-8 md:mt-48" sizes="(min-width: 768px) 42vw, 100vw" />
                )}
              </div>
            )}
          </Fragment>
        ))}
      </div>

      <div className="mt-40 flex flex-col items-center gap-6 border-t border-hair px-5 pt-16">
        <p className="display text-5xl md:text-7xl">Wear it for years.</p>
        <Link to="/shop" className="label border border-ink px-10 py-4 transition-colors duration-500 hover:bg-ink hover:text-bone">
          Shop the collection
        </Link>
      </div>
    </div>
  )
}
