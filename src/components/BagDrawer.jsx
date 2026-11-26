import { Link, useNavigate } from 'react-router-dom'
import { useBag } from '../context/BagContext'
import { useAnimatedDialog } from '../hooks/useAnimatedDialog'
import { formatPrice, imageProps } from '../lib/format'

function QtyControl({ line }) {
  const { setQty, MAX_QTY } = useBag()
  const { slug, size, qty, product } = line
  return (
    <div className="flex h-9 items-stretch border border-hair" role="group" aria-label={`Quantity for ${product.title}, size ${size}`}>
      <button
        type="button"
        className="w-9 transition-colors hover:bg-paper"
        aria-label="Decrease quantity"
        onClick={() => setQty(slug, size, qty - 1)}
      >
        −
      </button>
      <output className="label flex w-8 items-center justify-center tabular-nums" aria-live="polite">
        {qty}
      </output>
      <button
        type="button"
        className="w-9 transition-colors hover:bg-paper disabled:text-hair disabled:hover:bg-transparent"
        aria-label="Increase quantity"
        disabled={qty >= MAX_QTY}
        onClick={() => setQty(slug, size, qty + 1)}
      >
        +
      </button>
    </div>
  )
}

export default function BagDrawer() {
  const { items, count, subtotal, isOpen, close, remove } = useBag()
  const { ref, visible } = useAnimatedDialog(isOpen, close)
  const navigate = useNavigate()

  const go = (to) => {
    close()
    navigate(to)
  }

  return (
    <dialog
      ref={ref}
      id="bag-drawer"
      aria-labelledby="bag-title"
      className="sheet"
      data-open={visible || undefined}
      onClick={(e) => {
        // light dismiss: click on the dimmed area outside the panel
        if (e.target === e.currentTarget) close()
      }}
    >
      <div className="sheet-panel flex flex-col border-l border-hair bg-bone text-ink">
        {/* Header */}
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-hair px-5 md:h-16 md:px-8">
          <h2 id="bag-title" className="label tabular-nums">
            Bag ({count})
          </h2>
          <button type="button" onClick={close} className="label link-line py-2" autoFocus>
            Close
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center px-5 md:px-8">
            <p className="display text-5xl">Your bag is empty.</p>
            <p className="mt-4 text-stone">Pieces you add will be kept here, even if you leave.</p>
            <button type="button" onClick={() => go('/shop')} className="label link-line mt-10">
              Continue to shop →
            </button>
          </div>
        ) : (
          <>
            {/* Lines */}
            <ul className="flex-1 overflow-y-auto overscroll-contain px-5 md:px-8">
              {items.map((line) => {
                const { product, size, qty } = line
                return (
                  <li key={`${line.slug}-${size}`} className="flex gap-5 border-b border-hair py-6 last:border-0">
                    <Link
                      to={`/product/${product.slug}`}
                      onClick={close}
                      className="block w-24 shrink-0 bg-paper"
                      tabIndex={-1}
                      aria-hidden="true"
                    >
                      <div className="relative aspect-[3/4] overflow-hidden">
                        <img
                          {...imageProps(product.images[0], [200, 400])}
                          sizes="96px"
                          alt=""
                          fetchPriority="low"
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      </div>
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-4">
                        <Link to={`/product/${product.slug}`} onClick={close} className="label link-line">
                          {product.title}
                        </Link>
                        <p className="label shrink-0 tabular-nums">{formatPrice(product.price * qty)}</p>
                      </div>
                      <p className="label mt-1.5 text-stone">
                        {product.colour} — Size {size}
                      </p>
                      <div className="mt-auto flex items-center justify-between pt-4">
                        <QtyControl line={line} />
                        <button
                          type="button"
                          onClick={() => remove(line.slug, size)}
                          className="label link-line text-stone hover:text-ink"
                          aria-label={`Remove ${product.title}, size ${size}`}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>

            {/* Summary */}
            <div className="shrink-0 border-t border-hair px-5 py-6 md:px-8">
              <div className="flex items-baseline justify-between">
                <span className="label">Subtotal</span>
                <span className="label tabular-nums" aria-live="polite">{formatPrice(subtotal)}</span>
              </div>
              <p className="label mt-2 text-stone">Complimentary shipping. Duties included.</p>
              <button
                type="button"
                onClick={() => go('/checkout')}
                className="label mt-6 flex h-14 w-full items-center justify-center border border-ink bg-ink text-bone transition-colors duration-500 hover:bg-transparent hover:text-ink"
              >
                Checkout
              </button>
              <button type="button" onClick={close} className="label link-line mx-auto mt-4 block text-stone hover:text-ink">
                Continue shopping
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  )
}
