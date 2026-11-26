import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import BagDrawer from './BagDrawer'
import { SITE } from '../config/site'

/** Scroll to top on navigation, or to #hash targets when present. */
function ScrollManager() {
  const { pathname, hash, search } = useLocation()
  useEffect(() => {
    if (hash) {
      // wait for the new page to paint
      const id = requestAnimationFrame(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' })
      })
      return () => cancelAnimationFrame(id)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  // filter changes on /shop keep scroll position (search intentionally excluded)
  void search
  return null
}

export default function Layout() {
  const { pathname } = useLocation()
  return (
    <div className={`flex min-h-dvh flex-col ${SITE.monochromeImages ? 'mono-img' : ''}`}>
      <a
        href="#main"
        className="label sr-only bg-ink px-4 py-3 text-bone focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60]"
      >
        Skip to content
      </a>
      <ScrollManager />
      <Header />
      <main id="main" key={pathname} className="flex-1 animate-fade-in">
        <Outlet />
      </main>
      <Footer />
      <BagDrawer />
    </div>
  )
}
