import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useBag } from '../context/BagContext'
import { SITE } from '../config/site'
import MobileMenu from './MobileMenu'

export const NAV = [
  { to: '/shop', label: 'Shop' },
  { to: '/lookbook', label: 'Lookbook' },
  { to: '/info', label: 'Info' },
]

export default function Header() {
  const { count, open } = useBag()
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const isHome = pathname === '/'

  // On the home hero the header floats transparently; elsewhere / after scroll it is solid.
  useEffect(() => {
    if (!isHome) return
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.85)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isHome])

  // Close menu on route change
  useEffect(() => setMenuOpen(false), [pathname])

  const overHero = isHome && !scrolled

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,color,border-color] duration-700 ease-[var(--ease-weighted)] ${
          overHero
            ? 'border-b border-transparent bg-transparent text-bone'
            : 'border-b border-hair bg-bone/95 text-ink backdrop-blur-sm'
        }`}
      >
        <div className="grid h-14 grid-cols-[1fr_auto_1fr] items-center px-5 md:h-16 md:px-10">
          {/* Left — nav (desktop) / menu (mobile) */}
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex gap-8">
              {NAV.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} className="label link-line">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            className="label justify-self-start py-2 md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            Menu
          </button>

          {/* Center — wordmark */}
          <Link
            to="/"
            className="font-gothic text-[1.65rem] leading-none tracking-[0.02em] md:text-[2rem]"
            aria-label={`${SITE.brand} — home`}
          >
            {SITE.brand.charAt(0) + SITE.brand.slice(1).toLowerCase()}
          </Link>

          {/* Right — bag */}
          <button
            type="button"
            onClick={open}
            className="label link-line justify-self-end py-2 tabular-nums"
            aria-haspopup="dialog"
            aria-controls="bag-drawer"
          >
            Bag ({count})
            <span className="sr-only">, {count === 1 ? '1 item' : `${count} items`}</span>
          </button>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
