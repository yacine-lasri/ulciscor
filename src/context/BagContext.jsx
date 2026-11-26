import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { getProduct } from '../data/products'

const STORAGE_KEY = 'ulciscor.bag.v1'
const MAX_QTY = 10

const BagContext = createContext(null)

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter((l) => l && l.slug && l.size && l.qty > 0) : []
  } catch {
    return []
  }
}

export function BagProvider({ children }) {
  const [lines, setLines] = useState(readStorage)
  const [isOpen, setIsOpen] = useState(false)

  // Persist on every change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      /* storage unavailable — bag lives in memory only */
    }
  }, [lines])

  // Keep multiple tabs in sync
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) setLines(readStorage())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const add = useCallback((slug, size, qty = 1) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.slug === slug && l.size === size)
      if (existing) {
        return prev.map((l) => (l === existing ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l))
      }
      return [...prev, { slug, size, qty }]
    })
  }, [])

  const setQty = useCallback((slug, size, qty) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => !(l.slug === slug && l.size === size))
        : prev.map((l) => (l.slug === slug && l.size === size ? { ...l, qty: Math.min(MAX_QTY, qty) } : l)),
    )
  }, [])

  const remove = useCallback((slug, size) => {
    setLines((prev) => prev.filter((l) => !(l.slug === slug && l.size === size)))
  }, [])

  const clear = useCallback(() => setLines([]), [])
  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])

  // Resolve lines against the catalogue so prices/titles always reflect data/products.js
  const items = useMemo(
    () =>
      lines
        .map((l) => ({ ...l, product: getProduct(l.slug) }))
        .filter((l) => l.product),
    [lines],
  )

  const count = items.reduce((n, l) => n + l.qty, 0)
  const subtotal = items.reduce((sum, l) => sum + l.qty * l.product.price, 0)

  const value = { items, count, subtotal, isOpen, open, close, add, setQty, remove, clear, MAX_QTY }
  return <BagContext.Provider value={value}>{children}</BagContext.Provider>
}

export function useBag() {
  const ctx = useContext(BagContext)
  if (!ctx) throw new Error('useBag must be used inside <BagProvider>')
  return ctx
}
