import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useBag } from '../context/BagContext'
import { SITE } from '../config/site'
import { formatPrice, imageProps } from '../lib/format'
import { useTitle } from '../hooks/useTitle'

const COUNTRIES = [
  ['US', 'United States'],
  ['CA', 'Canada'],
  ['GB', 'United Kingdom'],
  ['FR', 'France'],
  ['DE', 'Germany'],
  ['IT', 'Italy'],
  ['JP', 'Japan'],
  ['KR', 'South Korea'],
  ['AU', 'Australia'],
]

function Field({ id, label, hint, className = '', children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="label block text-stone">
        {label}
      </label>
      {hint && (
        <span id={`${id}-hint`} className="label mt-1 block text-[0.6rem] text-stone/80">
          {hint}
        </span>
      )}
      {children}
    </div>
  )
}

function Step({ n, title, children }) {
  return (
    <fieldset className="border-t border-hair pt-6">
      <legend className="sr-only">{title}</legend>
      <div className="mb-8 flex items-baseline gap-4" aria-hidden="true">
        <span className="label text-stone">{n}</span>
        <span className="display text-3xl">{title}</span>
      </div>
      <div className="grid grid-cols-2 gap-x-6 gap-y-7">{children}</div>
    </fieldset>
  )
}

export default function Checkout() {
  useTitle('Checkout')
  const { items, subtotal, clear, open } = useBag()
  const navigate = useNavigate()
  const [shippingId, setShippingId] = useState(SITE.shippingOptions[0].id)
  const [submitting, setSubmitting] = useState(false)

  const shipping = SITE.shippingOptions.find((o) => o.id === shippingId)
  const total = subtotal + shipping.price

  if (items.length === 0) {
    return (
      <div className="flex min-h-[80dvh] flex-col items-center justify-center px-5 pt-28 text-center">
        <p className="label mb-6 text-stone">Checkout</p>
        <h1 className="display text-5xl md:text-7xl">Your bag is empty.</h1>
        <Link to="/shop" className="label link-line mt-10">Return to shop →</Link>
      </div>
    )
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }
    setSubmitting(true)
    const data = new FormData(form)
    const order = {
      id: `UL-${Math.floor(100000 + Math.random() * 900000)}`,
      email: data.get('email'),
      name: data.get('name'),
      shipping,
      subtotal,
      total,
      items: items.map(({ product, size, qty }) => ({
        slug: product.slug,
        title: product.title,
        image: product.images[0],
        colour: product.colour,
        price: product.price,
        size,
        qty,
      })),
      placedAt: new Date().toISOString(),
    }
    // Mock processing delay — replace with your payment provider (Stripe, Shopify…)
    setTimeout(() => {
      sessionStorage.setItem('ulciscor.lastOrder', JSON.stringify(order))
      clear()
      navigate(`/order/${order.id}`, { state: order, replace: true })
    }, 900)
  }

  return (
    <div className="px-5 pt-28 md:px-10 md:pt-36">
      <header className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="label mb-4 text-stone">Secure checkout</p>
          <h1 className="display text-6xl md:text-8xl">Checkout</h1>
        </div>
        <p className="label max-w-xs border border-hair px-4 py-3 text-stone">
          Demonstration store — no payment will be taken.
        </p>
      </header>

      <div className="grid grid-cols-12 gap-y-16 lg:gap-x-10">
        {/* ── Form ── */}
        <form id="checkout-form" onSubmit={onSubmit} className="col-span-12 space-y-14 lg:col-span-7" noValidate>
          <Step n="01" title="Contact">
            <Field id="email" label="Email" className="col-span-2">
              <input id="email" name="email" type="email" autoComplete="email" required className="field" enterKeyHint="next" />
            </Field>
            <Field id="tel" label="Phone (for delivery)" className="col-span-2">
              <input id="tel" name="tel" type="tel" autoComplete="shipping tel" className="field" enterKeyHint="next" />
            </Field>
          </Step>

          <Step n="02" title="Delivery">
            <Field id="name" label="Full name" className="col-span-2">
              <input id="name" name="name" type="text" autoComplete="shipping name" required className="field" />
            </Field>
            <Field id="address-line1" label="Address" className="col-span-2">
              <input id="address-line1" name="address-line1" type="text" autoComplete="shipping address-line1" required className="field" />
            </Field>
            <Field id="address-line2" label="Apartment, suite (optional)" className="col-span-2">
              <input id="address-line2" name="address-line2" type="text" autoComplete="shipping address-line2" className="field" />
            </Field>
            <Field id="city" label="City" className="col-span-2 sm:col-span-1">
              <input id="city" name="city" type="text" autoComplete="shipping address-level2" required className="field" />
            </Field>
            <Field id="region" label="State / Region" className="col-span-2 sm:col-span-1">
              <input id="region" name="region" type="text" autoComplete="shipping address-level1" className="field" />
            </Field>
            <Field id="postal" label="Postal code" className="col-span-1">
              <input id="postal" name="postal" type="text" autoComplete="shipping postal-code" required className="field" />
            </Field>
            <Field id="country" label="Country" className="col-span-1">
              <select id="country" name="country" autoComplete="shipping country" required className="field" defaultValue="US">
                {COUNTRIES.map(([code, label]) => (
                  <option key={code} value={code}>{label}</option>
                ))}
              </select>
            </Field>
          </Step>

          <Step n="03" title="Shipping">
            <div className="col-span-2 space-y-2" role="radiogroup" aria-label="Shipping method">
              {SITE.shippingOptions.map((o) => (
                <label
                  key={o.id}
                  className={`flex cursor-pointer items-center justify-between border px-5 py-4 transition-colors duration-300 ${
                    shippingId === o.id ? 'border-ink' : 'border-hair hover:border-stone'
                  }`}
                >
                  <span className="flex items-center gap-4">
                    <input
                      type="radio"
                      name="shipping"
                      value={o.id}
                      checked={shippingId === o.id}
                      onChange={() => setShippingId(o.id)}
                      className="size-3 appearance-none border border-ink checked:bg-ink"
                    />
                    <span className="label">{o.label}</span>
                    <span className="label text-stone">{o.detail}</span>
                  </span>
                  <span className="label tabular-nums">{o.price === 0 ? 'Complimentary' : formatPrice(o.price)}</span>
                </label>
              ))}
            </div>
          </Step>

          <Step n="04" title="Payment">
            <Field id="cc-number" label="Card number" className="col-span-2">
              <input
                id="cc-number"
                name="cc-number"
                type="text"
                inputMode="numeric"
                autoComplete="cc-number"
                maxLength={23}
                pattern="[\d ]{13,23}"
                required
                className="field tabular-nums"
                placeholder="4242 4242 4242 4242"
              />
            </Field>
            <Field id="cc-name" label="Name on card" className="col-span-2">
              <input id="cc-name" name="cc-name" type="text" autoComplete="cc-name" required className="field" />
            </Field>
            <Field id="cc-exp" label="Expiry" hint="Format: MM/YY" className="col-span-1">
              <input
                id="cc-exp"
                name="cc-exp"
                type="text"
                inputMode="numeric"
                autoComplete="cc-exp"
                aria-describedby="cc-exp-hint"
                maxLength={5}
                pattern="(0[1-9]|1[0-2])\/\d{2}"
                required
                className="field tabular-nums"
              />
            </Field>
            <Field id="cc-csc" label="Security code" hint="3–4 digits" className="col-span-1">
              <input
                id="cc-csc"
                name="cc-csc"
                type="text"
                inputMode="numeric"
                autoComplete="cc-csc"
                aria-describedby="cc-csc-hint"
                maxLength={4}
                pattern="\d{3,4}"
                required
                className="field tabular-nums"
                enterKeyHint="done"
              />
            </Field>
          </Step>

          <button
            type="submit"
            disabled={submitting}
            className="label flex h-14 w-full items-center justify-center border border-ink bg-ink text-bone transition-colors duration-500 hover:bg-transparent hover:text-ink disabled:opacity-60"
          >
            {submitting ? 'Placing order…' : `Place order — ${formatPrice(total)}`}
          </button>
          <p className="label -mt-8 text-center text-stone">Billing address same as delivery</p>
        </form>

        {/* ── Summary ── */}
        <aside className="col-span-12 lg:col-span-4 lg:col-start-9" aria-labelledby="summary-title">
          <div className="lg:sticky lg:top-24">
            <div className="flex items-baseline justify-between border-t border-ink pt-6">
              <h2 id="summary-title" className="label">Order summary</h2>
              <button type="button" onClick={open} className="label link-line text-stone hover:text-ink">Edit bag</button>
            </div>
            <ul className="mt-6">
              {items.map(({ product, size, qty }) => (
                <li key={`${product.slug}-${size}`} className="flex gap-4 border-b border-hair py-4">
                  <div className="relative aspect-[3/4] w-16 shrink-0 overflow-hidden bg-paper">
                    <img {...imageProps(product.images[0], [200, 400])} sizes="64px" alt="" className="absolute inset-0 h-full w-full object-cover" />
                  </div>
                  <div className="flex flex-1 justify-between gap-4">
                    <div>
                      <p className="label">{product.title}</p>
                      <p className="label mt-1 text-stone">
                        Size {size} × {qty}
                      </p>
                    </div>
                    <p className="label tabular-nums">{formatPrice(product.price * qty)}</p>
                  </div>
                </li>
              ))}
            </ul>
            <dl className="label mt-6 space-y-3 tabular-nums">
              <div className="flex justify-between">
                <dt className="text-stone">Subtotal</dt>
                <dd>{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-stone">Shipping — {shipping.label}</dt>
                <dd>{shipping.price === 0 ? 'Complimentary' : formatPrice(shipping.price)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-stone">Duties &amp; taxes</dt>
                <dd>Included</dd>
              </div>
              <div className="flex justify-between border-t border-hair pt-4 text-ink">
                <dt>Total</dt>
                <dd aria-live="polite">{formatPrice(total)}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  )
}
