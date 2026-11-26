import { Link, useLocation, useParams } from 'react-router-dom'
import { formatPrice, imageProps } from '../lib/format'
import { useTitle } from '../hooks/useTitle'

function loadOrder(id, state) {
  if (state?.id === id) return state
  try {
    const saved = JSON.parse(sessionStorage.getItem('ulciscor.lastOrder'))
    return saved?.id === id ? saved : null
  } catch {
    return null
  }
}

export default function OrderConfirmed() {
  useTitle('Order confirmed')
  const { orderId } = useParams()
  const { state } = useLocation()
  const order = loadOrder(orderId, state)

  return (
    <div className="grid grid-cols-12 gap-y-16 px-5 pt-28 md:px-10 md:pt-40">
      <div className="col-span-12 lg:col-span-6">
        <p className="label mb-6 text-stone">Order {orderId}</p>
        <h1 className="display text-7xl md:text-[8rem]">Thank you.</h1>
        <p className="display mt-8 max-w-md text-2xl leading-snug text-charcoal">
          {order
            ? `Your order is confirmed${order.name ? `, ${order.name.split(' ')[0]}` : ''}. A receipt has been sent to ${order.email}.`
            : 'Your order is confirmed. A receipt has been sent to your inbox.'}
        </p>
        <p className="label mt-6 text-stone">
          {order ? `${order.shipping.label} shipping — ${order.shipping.detail}` : 'Ships within 1–2 business days.'}
        </p>
        <Link
          to="/shop"
          className="label mt-12 inline-flex border border-ink px-10 py-4 transition-colors duration-500 hover:bg-ink hover:text-bone"
        >
          Continue shopping
        </Link>
      </div>

      {order && (
        <aside className="col-span-12 lg:col-span-4 lg:col-start-9" aria-labelledby="receipt-title">
          <h2 id="receipt-title" className="label border-t border-ink pt-6">Receipt</h2>
          <ul className="mt-6">
            {order.items.map((it) => (
              <li key={`${it.slug}-${it.size}`} className="flex gap-4 border-b border-hair py-4">
                <div className="relative aspect-[3/4] w-16 shrink-0 overflow-hidden bg-paper">
                  <img {...imageProps(it.image, [200, 400])} sizes="64px" alt="" className="absolute inset-0 h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 justify-between gap-4">
                  <div>
                    <p className="label">{it.title}</p>
                    <p className="label mt-1 text-stone">Size {it.size} × {it.qty}</p>
                  </div>
                  <p className="label tabular-nums">{formatPrice(it.price * it.qty)}</p>
                </div>
              </li>
            ))}
          </ul>
          <dl className="label mt-6 space-y-3 tabular-nums">
            <div className="flex justify-between"><dt className="text-stone">Subtotal</dt><dd>{formatPrice(order.subtotal)}</dd></div>
            <div className="flex justify-between">
              <dt className="text-stone">Shipping</dt>
              <dd>{order.shipping.price === 0 ? 'Complimentary' : formatPrice(order.shipping.price)}</dd>
            </div>
            <div className="flex justify-between border-t border-hair pt-4"><dt>Total</dt><dd>{formatPrice(order.total)}</dd></div>
          </dl>
        </aside>
      )}
    </div>
  )
}
