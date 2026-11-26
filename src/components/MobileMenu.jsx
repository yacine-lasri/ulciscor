import { Link } from 'react-router-dom'
import { useAnimatedDialog } from '../hooks/useAnimatedDialog'
import { SITE } from '../config/site'
import { pad } from '../lib/format'
import { NAV } from './Header'

export default function MobileMenu({ open, onClose }) {
  const { ref, visible } = useAnimatedDialog(open, onClose, 600)

  return (
    <dialog
      ref={ref}
      id="mobile-menu"
      aria-label="Menu"
      className="sheet sheet-full"
      data-open={visible || undefined}
    >
      <div className="sheet-panel flex flex-col bg-bone text-ink">
        <div className="grid h-14 grid-cols-[1fr_auto_1fr] items-center border-b border-hair px-5">
          <button type="button" className="label justify-self-start py-2" onClick={onClose} autoFocus>
            Close
          </button>
          <span className="font-gothic text-[1.65rem] leading-none">
            {SITE.brand.charAt(0) + SITE.brand.slice(1).toLowerCase()}
          </span>
          <span />
        </div>

        <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center px-6">
          <ul className="space-y-3">
            {[{ to: '/', label: 'Home' }, ...NAV].map((item, i) => (
              <li key={item.to} className="menu-item" style={{ transitionDelay: `${120 + i * 70}ms` }}>
                <Link to={item.to} onClick={onClose} className="flex items-baseline gap-4">
                  <span className="label text-stone">{pad(i + 1)}</span>
                  <span className="display text-6xl">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="menu-item flex justify-between border-t border-hair px-6 py-5" style={{ transitionDelay: '420ms' }}>
          <a href={`mailto:${SITE.email}`} className="label">
            Contact
          </a>
          <a href={SITE.instagram} target="_blank" rel="noreferrer" className="label">
            Instagram
          </a>
        </div>
      </div>
    </dialog>
  )
}
