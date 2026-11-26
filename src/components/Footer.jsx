import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SITE } from '../config/site'

export default function Footer() {
  const [status, setStatus] = useState('idle')

  const onSubmit = (e) => {
    e.preventDefault()
    // Mock subscribe — wire to your ESP (Klaviyo, Mailchimp…) here.
    setStatus('done')
    e.currentTarget.reset()
  }

  return (
    <footer className="mt-32 border-t border-hair">
      <div className="grid grid-cols-2 md:grid-cols-12">
        {/* Newsletter */}
        <div className="col-span-2 border-b border-hair px-5 py-10 md:col-span-6 md:border-r md:border-b-0 md:px-10">
          <p className="label mb-6 text-stone">Correspondence</p>
          {status === 'done' ? (
            <p className="display text-3xl" role="status">
              Thank you. Letters arrive rarely.
            </p>
          ) : (
            <form onSubmit={onSubmit} className="flex max-w-md items-end gap-4">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                name="email"
                autoComplete="email"
                required
                placeholder="Email address"
                className="field flex-1"
              />
              <button type="submit" className="label border-b border-ink pb-[0.7rem] pt-3">
                Subscribe
              </button>
            </form>
          )}
        </div>

        {/* Links */}
        <nav aria-label="Footer" className="col-span-1 px-5 py-10 md:col-span-3 md:border-r md:border-hair md:px-10">
          <ul className="space-y-3">
            <li><Link to="/info#contact" className="label link-line">Contact</Link></li>
            <li><Link to="/info#shipping" className="label link-line">Shipping &amp; Returns</Link></li>
            <li><Link to="/info#care" className="label link-line">Care</Link></li>
            <li>
              <a href={SITE.instagram} target="_blank" rel="noreferrer" className="label link-line">
                Instagram
              </a>
            </li>
          </ul>
        </nav>
        <div className="col-span-1 px-5 py-10 md:col-span-3 md:px-10">
          <ul className="label space-y-3 text-stone">
            <li>{SITE.city}</li>
            <li>{SITE.season} — {SITE.collection}</li>
            <li>© {new Date().getFullYear()} {SITE.brand}</li>
          </ul>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div className="overflow-hidden border-t border-hair px-3 pt-6 md:px-6" aria-hidden="true">
        <p className="font-gothic -mb-[0.22em] text-center text-[25vw] leading-none select-none">
          {SITE.brand.charAt(0) + SITE.brand.slice(1).toLowerCase()}
        </p>
      </div>
    </footer>
  )
}
