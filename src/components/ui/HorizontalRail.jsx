import React, { useRef, useEffect, useCallback, useState } from 'react'

/**
 * Horizontal scroll rail with proximity snap, smooth wheel, arrow buttons, swipe.
 * Used by ProgramCarousel (programs) and GalleryTeaser/Gallery (gallery).
 * - scroll-snap-type: x proximity (no fight with smooth scroll)
 * - Wheel: step per wheel gesture (card width + gap), 140ms lock, instant scroll
 * - Arrow/keyboard: native smooth scroll, disables snap during animation
 * - Edge pass-through: page keeps scrolling when rail hits end
 * - Keyboard arrows when focused
 */
function HorizontalRail({
  children,
  className = '',
  showArrows = true,
  itemSelector = '[data-rail-item]',
  onScroll,
  ariaLabel = 'Carousel horizontal',
  hint,
}) {
  const railRef = useRef(null)
  const [showLeft, setShowLeft] = useState(false)
  const [showRight, setShowRight] = useState(true)
  const cardStepRef = useRef(0)
  const arrowSmoothTimerRef = useRef(0)
  const wheelLockRef = useRef(false)

  const enableSnap = useCallback(() => {
    const rail = railRef.current
    if (rail) rail.style.scrollSnapType = 'x proximity'
  }, [])

  const disableSnap = useCallback(() => {
    const rail = railRef.current
    if (rail) rail.style.scrollSnapType = 'none'
  }, [])

  const updateArrows = useCallback(() => {
    const rail = railRef.current
    if (!rail) return
    const { scrollLeft, scrollWidth, clientWidth } = rail
    setShowLeft(scrollLeft > 4)
    setShowRight(scrollLeft + clientWidth < scrollWidth - 4)
    if (onScroll) onScroll(scrollLeft)
  }, [onScroll])

  const scrollByStep = useCallback(
    (direction) => {
      const rail = railRef.current
      if (!rail) return
      const step = cardStepRef.current || rail.clientWidth * 0.85
      const target = Math.round(rail.scrollLeft + direction * step)
      const clamped = Math.max(0, Math.min(target, rail.scrollWidth - rail.clientWidth))

      disableSnap()
      rail.scrollTo({ left: clamped, behavior: 'smooth' })

      clearTimeout(arrowSmoothTimerRef.current)
      arrowSmoothTimerRef.current = setTimeout(enableSnap, 500)
    },
    [enableSnap, disableSnap]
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

  // Update card step on mount/resize (gap lives on the flex container, not the item)
  useEffect(() => {
    const rail = railRef.current
    if (!rail) return

    const computeStep = () => {
      const firstItem = rail.querySelector(itemSelector)
      if (firstItem) {
        const railStyle = getComputedStyle(rail)
        const gap = parseFloat(railStyle.columnGap) || 16
        cardStepRef.current = firstItem.offsetWidth + gap
      }
      updateArrows()
    }

    computeStep()

    const handleResize = () => computeStep()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [itemSelector, updateArrows])

  // Native wheel listener with passive: false so preventDefault works
  useEffect(() => {
    const rail = railRef.current
    if (!rail) return

    const handler = (e) => {
      if (wheelLockRef.current) return
      const { deltaY, deltaX } = e
      const scrollDelta = deltaY !== 0 ? deltaY : deltaX
      if (scrollDelta === 0) return

      const { scrollLeft, scrollWidth, clientWidth } = rail
      const atLeftEdge = scrollLeft <= 1
      const atRightEdge = scrollLeft + clientWidth >= scrollWidth - 1

      // At edge: let the page scroll normally instead of trapping the wheel
      if ((scrollDelta < 0 && atLeftEdge) || (scrollDelta > 0 && atRightEdge)) return

      e.preventDefault()
      e.stopPropagation()

      wheelLockRef.current = true
      const direction = Math.sign(scrollDelta) || 1
      const step = cardStepRef.current || rail.clientWidth * 0.85
      const target = Math.max(0, Math.min(rail.scrollLeft + direction * step, rail.scrollWidth - rail.clientWidth))
      rail.scrollTo({ left: target, behavior: 'smooth' })

      setTimeout(() => { wheelLockRef.current = false }, 140)
    }

    rail.addEventListener('wheel', handler, { passive: false })
    return () => {
      rail.removeEventListener('wheel', handler)
      clearTimeout(arrowSmoothTimerRef.current)
    }
  }, [])

  return (
    <div className="relative marquee-mask">
      <div
        ref={railRef}
        className={`flex gap-4 overflow-x-auto no-scrollbar rail-snap ${className}`}
        role="region"
        aria-label={ariaLabel}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onScroll={updateArrows}
      >
        {React.Children.map(children, (child, index) =>
          React.isValidElement(child) ? React.cloneElement(child, {
            'data-rail-item': true,
            className: `${child.props.className || ''} flex-shrink-0`.trim(),
          }) : child
        )}
      </div>

      {hint && (
        <p className="absolute bottom-0 left-0 right-0 text-center font-grotesk text-micro text-charcoal/40 pb-2 pointer-events-none select-none">
          {hint}
        </p>
      )}

      {showArrows && (
        <>
          <button
            type="button"
            className={`absolute left-0 top-1/2 -translate-y-1/2 -ml-4 sm:-ml-8 z-10 w-12 h-12 flex items-center justify-center rounded-full border-2 bg-sky/90 text-charcoal transition-all duration-200 hover:bg-sky hover:scale-105 focus:outline-none focus:ring-2 focus:ring-charcoal focus:ring-offset-2 focus:ring-offset-sky disabled:opacity-30 disabled:pointer-events-none ${
              showLeft ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
            onClick={() => handleArrowClick(-1)}
            disabled={!showLeft}
            aria-label="Geser ke kiri"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            className={`absolute right-0 top-1/2 -translate-y-1/2 -mr-4 sm:-mr-8 z-10 w-12 h-12 flex items-center justify-center rounded-full border-2 bg-sky/90 text-charcoal transition-all duration-200 hover:bg-sky hover:scale-105 focus:outline-none focus:ring-2 focus:ring-charcoal focus:ring-offset-2 focus:ring-offset-sky disabled:opacity-30 disabled:pointer-events-none ${
              showRight ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
            onClick={() => handleArrowClick(1)}
            disabled={!showRight}
            aria-label="Geser ke kanan"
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
