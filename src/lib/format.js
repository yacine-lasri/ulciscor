import { SITE } from '../config/site'

const formatter = new Intl.NumberFormat(SITE.locale, {
  style: 'currency',
  currency: SITE.currency,
  maximumFractionDigits: 0,
})

export const formatPrice = (value) => formatter.format(value)

/** Build a responsive srcset for Unsplash URLs; plain src for anything else. */
export function imageProps(src, widths = [480, 800, 1200, 1800]) {
  if (!src?.includes('images.unsplash.com')) return { src }
  const withW = (w) => `${src}${src.includes('?') ? '&' : '?'}w=${w}`
  return {
    src: withW(widths[Math.min(1, widths.length - 1)]),
    srcSet: widths.map((w) => `${withW(w)} ${w}w`).join(', '),
  }
}

export const pad = (n, len = 2) => String(n).padStart(len, '0')

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
