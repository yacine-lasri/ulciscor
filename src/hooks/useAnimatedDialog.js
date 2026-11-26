import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../lib/format'

/**
 * Drives a modal <dialog> with enter/exit transitions.
 * - showModal() first, then sets data-open on the next frame so CSS can transition in.
 * - on close, removes data-open and waits for the exit transition before dialog.close().
 * - Escape (cancel) and native close events are routed through onRequestClose.
 */
export function useAnimatedDialog(open, onRequestClose, duration = 750) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const openRef = useRef(open)
  openRef.current = open
  const closeRef = useRef(onRequestClose)
  closeRef.current = onRequestClose

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open) {
      if (!dialog.open) dialog.showModal()
      let id2
      const id1 = requestAnimationFrame(() => {
        id2 = requestAnimationFrame(() => setVisible(true))
      })
      return () => {
        cancelAnimationFrame(id1)
        cancelAnimationFrame(id2)
      }
    }
    setVisible(false)
    if (!dialog.open) return
    const t = setTimeout(() => dialog.close(), prefersReducedMotion() ? 0 : duration)
    return () => clearTimeout(t)
  }, [open, duration])

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    const onCancel = (e) => {
      // Escape: animate out instead of closing instantly
      if (e.cancelable) e.preventDefault()
      closeRef.current()
    }
    const onClose = () => {
      // Closed natively (e.g. repeated Escape) while state still says open
      if (openRef.current) closeRef.current()
      setVisible(false)
    }
    dialog.addEventListener('cancel', onCancel)
    dialog.addEventListener('close', onClose)
    return () => {
      dialog.removeEventListener('cancel', onCancel)
      dialog.removeEventListener('close', onClose)
    }
  }, [])

  return { ref, visible }
}
