import { useLayoutEffect } from 'react'

/**
 * Adds `.is-visible` to every `[data-reveal]` element when it scrolls into view.
 * Re-runs on route change so freshly mounted pages animate too.
 * Respects prefers-reduced-motion.
 * Uses useLayoutEffect to apply before paint (no flash).
 */
export default function useReveal(key) {
  useLayoutEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]:not(.is-visible)')
    if (!nodes.length) return

    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced || !('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [key])
}
