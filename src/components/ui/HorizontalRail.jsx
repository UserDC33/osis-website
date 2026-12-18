import React, { useRef, useEffect, useCallback, useState } from 'react'

/**
 * Horizontal scroll rail with scroll-snap, wheel step, arrow buttons, swipe.
 * Used by ProgramCarousel (programs) and GalleryTeaser/Gallery (gallery).
 * - No smooth behavior for programmatic scroll (avoids snap conflict)
 * - 140ms wheel debounce
 * - Keyboard arrows when focused
 */
function HorizontalRail({
  children,
  className = '',
  showArrows = true,
  itemSelector = '[data-rail-item]',
  onScroll,
}) {
  const railRef = useRef(null)
  const [showLeft, setShowLeft] = useState(false)
  const [showRight, setShowRight] = useState(true)
  const wheelLockRef = useRef(false)
  const cardStepRef = useRef(0)

  const updateArrows = useCallback(() => {
    const rail = railRef.current
    if (!rail) return
    const { scrollLeft, scrollWidth, clientWidth } = rail
    setShowLeft(scrollLeft > 4)
    setShowRight(scrollLeft + clientWidth < scrollWidth - 4)
  }, [])

  const scrollTo = useCallback((target, instant = true) => {
    const rail = railRef.current
    if (!rail) return
    const behavior = instant ? 'auto' : 'smooth'
    rail.scrollTo({ left: target, behavior })
    if (onScroll) onScroll(target)
  }, [onScroll])

  const scrollByStep = useCallback((direction) => {
    const rail = railRef.current
    if (!rail) return
    const step = cardStepRef.current || rail.clientWidth * 0.85
    const target = Math.round(rail.scrollLeft + direction * step)
    scrollTo(Math.max(0, Math.min(target, rail.scrollWidth - rail.clientWidth)))
  }, [scrollTo])

  const handleWheel = useCallback(
    (e) => {
      const rail = railRef.current
      if (!rail || wheelLockRef.current) return

      const { deltaY, deltaX } = e
      const scrollDelta = deltaY !== 0 ? deltaY : deltaX
      if (scrollDelta === 0) return

      e.preventDefault()
      e.stopPropagation()

      wheelLockRef.current = true
      setTimeout(() => { wheelLockRef.current = false }, 140)

      const step = cardStepRef.current || rail.clientWidth * 0.85
      const target = Math.round(rail.scrollLeft + Math.sign(scrollDelta) * step)
      scrollTo(Math.max(0, Math.min(target, rail.scrollWidth - rail.clientWidth)))
    },
    [scrollTo]
  )

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        scrollByStep(-1)
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        scrollByStep(1)
      }
    },
    [scrollByStep]
  )

  const handleArrowClick = useCallback(
    (direction) => {
      scrollByStep(direction)
    },
    [scrollByStep]
  )

  // Update card step on mount/resize
  useEffect(() => {
    const rail = railRef.current
    if (!rail) return

    const firstItem = rail.querySelector(itemSelector)
    if (firstItem) {
      const style = getComputedStyle(firstItem)
      const gap = parseFloat(style.marginRight) || 0
      cardStepRef.current = firstItem.offsetWidth + gap
    }
    updateArrows()

    const handleResize = () => {
      const firstItem = rail.querySelector(itemSelector)
      if (firstItem) {
        const style = getComputedStyle(firstItem)
        const gap = parseFloat(style.marginRight) || 0
        cardStepRef.current = firstItem.offsetWidth + gap
      }
      updateArrows()
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [itemSelector, updateArrows])

  // Sync arrows on scroll (native scroll event)
  useEffect(() => {
    const rail = railRef.current
    if (!rail) return
    rail.addEventListener('scroll', updateArrows, { passive: true })
    return () => rail.removeEventListener('scroll', updateArrows)
  }, [updateArrows])

  return (
    <div className="relative">
      <div
        ref={railRef}
        className={`flex gap-4 overflow-x-auto scroll-snap-x no-scrollbar marquee-mask ${className}`}
        role="region"
        aria-label="Horizontal carousel"
        tabIndex={0}
        onWheel={handleWheel}
        onKeyDown={handleKeyDown}
        onScroll={updateArrows}
      >
        {React.Children.map(children, (child, index) =>
          React.isValidElement(child) ? React.cloneElement(child, {
            'data-rail-item': true,
            className: `${child.props.className || ''} shrink-0 scroll-snap-start flex-shrink-0`
              .replace('shrink-0', 'flex-shrink-0 shrink-0')
              .trim(),
          }) : child
        )}
      </div>

      {showArrows && (
        <>
          <button
            type="button"
            className={`absolute left-0 top-1/2 -translate-y-1/2 -ml-4 sm:-ml-8 z-10 w-12 h-12 flex items-center justify-center rounded-full border-2 bg-sky/90 backdrop-blur-sm text-charcoal transition-all duration-200 hover:bg-sky hover:scale-105 focus:outline-none focus:ring-2 focus:ring-charcoal focus:ring-offset-2 focus:ring-offset-sky disabled:opacity-30 disabled:pointer-events-none ${
              showLeft ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
            onClick={() => handleArrowClick(-1)}
            disabled={!showLeft}
            aria-label="Scroll left"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            className={`absolute right-0 top-1/2 -translate-y-1/2 -mr-4 sm:-mr-8 z-10 w-12 h-12 flex items-center justify-center rounded-full border-2 bg-sky/90 backdrop-blur-sm text-charcoal transition-all duration-200 hover:bg-sky hover:scale-105 focus:outline-none focus:ring-2 focus:ring-charcoal focus:ring-offset-2 focus:ring-offset-sky disabled:opacity-30 disabled:pointer-events-none ${
              showRight ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
            onClick={() => handleArrowClick(1)}
            disabled={!showRight}
            aria-label="Scroll right"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </>
      )}
    </div>
  )
}

export default HorizontalRail
