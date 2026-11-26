import { useEffect } from 'react'
import { SITE } from '../config/site'

export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — ${SITE.brand}` : `${SITE.brand} — ${SITE.collection}`
  }, [title])
}
