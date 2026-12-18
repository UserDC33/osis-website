import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

/**
 * Horizontal scrolling rail.
 *
 * - Native overflow-x + scroll-snap: touch swipe / trackpad work out of the box.
 * - Mouse wheel over the rail scrolls it horizontally, but only while the rail can
 *   still move in that direction — otherwise the page scrolls normally, so vertical
 *   page scrolling never feels trapped.
 * - Arrow buttons live in the control row (always rendered) so showing/hiding them
 *   never shifts the layout.
 * - Each child must carry `data-rail-item` + `snap-start shrink-0`.
 */
function HorizontalRail({
  children,
  ariaLabel = 'Gulir horizontal',
  hint,
  className = '',
  trackClassName = '',
  tone = 'light',
}) {
  const trackRef = useRef(null)
  const wheelLock = useRef(0)
  const [edges, setEdges] = useState({ left: false, right: false })

  const update = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const max = track.scrollWidth - track.clientWidth
    setEdges({
      left: track.scrollLeft > 4,
      right: track.scrollLeft < max - 4,
    })
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined

    update()
    track.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    const cardStep = () => {
      const item = track.querySelector('[data-rail-item]')
      return item ? item.getBoundingClientRect().width + 16 : Math.round(track.clientWidth * 0.8)
    }

    const onWheel = (event) => {
      if (event.ctrlKey) return // let the browser zoom
      // Trackpad horizontal gestures scroll natively.
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return

      const max = track.scrollWidth - track.clientWidth
      if (max <= 0) return

      const delta = event.deltaY
      if (!delta) return

      const atStart = track.scrollLeft <= 0
      const atEnd = track.scrollLeft >= max - 1
      if ((delta < 0 && atStart) || (delta > 0 && atEnd)) return // let the page scroll at the ends

      event.preventDefault()

      // Scroll-snap always settles on a snap point, so a raw 100px wheel step would
      // snap straight back. Move one card per wheel burst instead.
      const now = Date.now()
      if (now - wheelLock.current < 140) return
      wheelLock.current = now

      const direction = delta < 0 ? -1 : 1
      track.scrollBy({ left: direction * cardStep(), behavior: 'smooth' })
    }

    track.addEventListener('wheel', onWheel, { passive: false })

    return () => {
      track.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      track.removeEventListener('wheel', onWheel)
    }
  }, [update])

  const step = (direction) => {
    const track = trackRef.current
    if (!track) return
    const item = track.querySelector('[data-rail-item]')
    const distance = item
      ? item.getBoundingClientRect().width + 16
      : Math.round(track.clientWidth * 0.8)
    track.scrollBy({ left: direction * distance, behavior: 'smooth' })
  }

  const isDark = tone === 'dark'
  const buttonBase =
    'grid h-10 w-10 place-items-center rounded-full border-2 transition disabled:cursor-not-allowed disabled:opacity-35'

  return (
    <div className={className}>
      <div className="flex items-center justify-between gap-4">
        {hint ? (
          <p
            className={`font-grotesk text-[10px] font-bold uppercase tracking-[0.2em] ${
              isDark ? 'text-cream/50' : 'text-ink/50'
            }`}
          >
            {hint}
          </p>
        ) : (
          <span />
        )}

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={!edges.left}
            aria-label="Gulir ke kiri"
            className={`${buttonBase} ${
              isDark
                ? 'border-cream/70 bg-cream/10 text-cream hover:bg-cream hover:text-ink disabled:hover:bg-cream/10 disabled:hover:text-cream'
                : 'border-ink bg-cream text-ink hover:bg-osis'
            }`}
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={!edges.right}
            aria-label="Gulir ke kanan"
            className={`${buttonBase} ${
              isDark
                ? 'border-cream bg-osis text-ink hover:bg-cream'
                : 'border-ink bg-osis text-ink hover:bg-cream'
            }`}
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        role="group"
        aria-label={ariaLabel}
        tabIndex={0}
        className={`no-scrollbar mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain scroll-smooth pb-2 sm:gap-4 ${trackClassName}`}
      >
        {children}
      </div>
    </div>
  )
}

export default HorizontalRail
