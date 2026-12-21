'use client'

import { useLayoutEffect } from 'react'
import { usePathname } from 'next/navigation'

// Keep each history entry's position separate, even for repeated group visits.
const origins = new Map<string, { parent: string; y: number }>()
let pending: { path: string; y: number } | undefined

export default function DirectoryScroll() {
  const pathname = usePathname()

  useLayoutEffect(() => {
    const path = location.pathname
    const saved = pending
    pending = undefined
    let frame = 0
    if (saved?.path === path) {
      frame = requestAnimationFrame(() => window.scrollTo(0, saved.y))
    }

    function remember(event: MouseEvent) {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = event.target instanceof Element ? event.target.closest('a') : null
      if (!link || link.target || link.origin !== location.origin || link.pathname === path) return
      const y = window.scrollY
      history.replaceState({ ...history.state, directoryY: y }, '')
      const origin = origins.get(path)
      if (link.classList.contains('editorial-back')) {
        pending = origin?.parent === link.pathname ? { path: link.pathname, y: origin.y } : undefined
      } else {
        pending = undefined
        origins.set(link.pathname, { parent: path, y })
      }
    }

    function restore(event: PopStateEvent) {
      if (location.pathname === path) return
      pending = typeof event.state?.directoryY === 'number'
        ? { path: location.pathname, y: event.state.directoryY }
        : undefined
    }

    document.addEventListener('click', remember, true)
    window.addEventListener('popstate', restore)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('click', remember, true)
      window.removeEventListener('popstate', restore)
    }
  }, [pathname])

  return null
}
