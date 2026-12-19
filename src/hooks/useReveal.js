import { useLayoutEffect } from 'react'

/**
 * Adds `.is-visible` to every `[data-reveal]` element when it scrolls into view.
 * Re-runs on route change so freshly mounted pages animate too.
 * Also watches for dynamically added `[data-reveal]` elements (e.g. after filtering)
 * and observes them automatically.
 * Respects prefers-reduced-motion.
 * Uses useLayoutEffect to apply before paint (no flash).
 */
export default function useReveal(key) {
  useLayoutEffect(() => {
    const root = document.body
    const selector = '[data-reveal]:not(.is-visible)'

    const observeNodes = (nodes) => {
      const reduced =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (reduced || !('IntersectionObserver' in window)) {
        nodes.forEach((node) => node.classList.add('is-visible'))
        return null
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
      return observer
    }

    // Initial nodes
    let nodes = Array.from(root.querySelectorAll(selector))
    let observer = observeNodes(nodes)

    // MutationObserver to catch dynamically added reveal elements
    const mo = new MutationObserver((mutations) => {
      const newNodes = []
      for (const m of mutations) {
        for (const n of m.addedNodes) {
          if (n.nodeType !== 1) continue // only elements
          if (n.matches(selector)) newNodes.push(n)
          const desc = n.querySelectorAll(selector)
          if (desc.length) newNodes.push(...desc)
        }
      }
      if (newNodes.length) {
        // ensure they are observed by the same IntersectionObserver
        if (!observer) {
          // reduced motion case: observer is null, just reveal
          newNodes.forEach((node) => node.classList.add('is-visible'))
        } else {
          newNodes.forEach((node) => observer.observe(node))
        }
      }
    })

    mo.observe(root, { childList: true, subtree: true })

    return () => {
      mo.disconnect()
      observer?.disconnect()
    }
  }, [key])
}
