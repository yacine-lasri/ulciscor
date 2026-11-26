import { Link } from 'react-router-dom'
import { formatPrice, imageProps } from '../lib/format'
import { isSoldOut } from '../data/products'

/**
 * Borderless gallery card. Primary image cross-fades to the second angle on hover/focus.
 */
export default function ProductCard({ product, sizes = '(min-width: 1024px) 33vw, 50vw', priority = false, index }) {
  const [primary, secondary] = product.images
  const soldOut = isSoldOut(product)

  return (
    <Link to={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden bg-paper">
        <img
          {...imageProps(primary)}
          sizes={sizes}
          alt={product.title}
          loading={priority ? undefined : 'lazy'}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-[scale,opacity] duration-[1400ms] ease-[var(--ease-weighted)] group-hover:scale-[1.03]"
        />
        {secondary && (
          <img
            {...imageProps(secondary)}
            sizes={sizes}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-[opacity,scale] duration-[1000ms] ease-[var(--ease-weighted)] group-hover:scale-[1.03] group-hover:opacity-100 group-focus-visible:opacity-100"
          />
        )}
        {index != null && (
          <span className="label absolute top-3 left-3 text-bone mix-blend-difference">{String(index).padStart(2, '0')}</span>
        )}
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="label text-ink">
          <span className="link-line group-hover:[background-position:0%_100%] group-hover:[background-size:100%_1px]">
            {product.title}
          </span>
        </h3>
        <p className="label shrink-0 text-stone tabular-nums">
          {soldOut ? <span>Sold out</span> : formatPrice(product.price)}
        </p>
      </div>
    </Link>
  )
}
