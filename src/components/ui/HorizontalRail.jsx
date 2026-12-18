import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

/**
 * Horizontal scrolling rail.
 *
 * - Native overflow-x + scroll-snap: touch swipe / trackpad work out of the box.
 * - Mouse wheel over the rail scrolls it horizontally, but only while the rail can
 *   still move in that direction — otherwise the page scrolls normally.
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
  const snapTimer = useRef(null)
  const [edges, setEdges] = useState({ left: false, right: false })

  // Smooth scroll + scroll-snap mandatory fight each other (Chrome snaps back),
  // and native smooth scrolling is skipped under reduced-motion/headless. So we
  // animate with rAF and pause snap for the duration of the travel.
  const scrollBy = useCallback((track, delta) => {
    if (snapTimer.current) cancelAnimationFrame(snapTimer.current)
    track.style.scrollSnapType = 'none'

    const start = track.scrollLeft
    const max = track.scrollWidth - track.clientWidth
    const target = Math.min(max, Math.max(0, start + delta))
    const distance = target - start
    if (Math.abs(distance) < 1) {
      track.style.scrollSnapType = ''
      return
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      track.scrollTo({ left: target, behavior: 'auto' })
      snapTimer.current = setTimeout(() => { track.style.scrollSnapType = '' }, 80)
      return
    }

    const duration = Math.min(420, Math.max(180, Math.abs(distance) * 0.45))
    const t0 = performance.now()
    const ease = (t) => 1 - Math.pow(1 - t, 3)

    const tick = (now) => {
      const p = Math.min(1, (now - t0) / duration)
      track.scrollLeft = start + distance * ease(p)
      if (p < 1) {
        snapTimer.current = requestAnimationFrame(tick)
      } else {
        track.scrollLeft = target
        track.style.scrollSnapType = ''
        snapTimer.current = null
      }
    }
    snapTimer.current = requestAnimationFrame(tick)
  }, [])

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
      if (event.ctrlKey) return
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return

      const max = track.scrollWidth - track.clientWidth
      if (max <= 0) return

      const delta = event.deltaY
      if (!delta) return

      const atStart = track.scrollLeft <= 0
      const atEnd = track.scrollLeft >= max - 1
      if ((delta < 0 && atStart) || (delta > 0 && atEnd)) return

      event.preventDefault()

      const now = Date.now()
      if (now - wheelLock.current < 140) return
      wheelLock.current = now

      const direction = delta < 0 ? -1 : 1
      scrollBy(track, direction * cardStep())
    }

    track.addEventListener('wheel', onWheel, { passive: false })

    return () => {
      track.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      track.removeEventListener('wheel', onWheel)
      clearTimeout(snapTimer.current)
      cancelAnimationFrame(snapTimer.current)
    }
  }, [update, scrollBy])

  const step = (direction) => {
    const track = trackRef.current
    if (!track) return
    const item = track.querySelector('[data-rail-item]')
    const distance = item
      ? item.getBoundingClientRect().width + 16
      : Math.round(track.clientWidth * 0.8)
    scrollBy(track, direction * distance)
  }

  const isDark = tone === 'dark'
  const buttonBase =
    'grid h-9 w-9 place-items-center border transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-30'
  const lightBtn = 'border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper'
  const darkBtn = 'border-cream/30 text-cream hover:border-cream hover:bg-cream hover:text-ink'

  return (
    <div className={className}>
      <div className="flex items-center justify-between gap-4">
        {hint ? (
          <p
            className={`font-sans text-[10px] font-medium uppercase tracking-[0.2em] ${
              isDark ? 'text-cream/45' : 'text-ink/45'
            }`}
          >
            {hint}
          </p>
        ) : (
          <span />
        )}

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={!edges.left}
            aria-label="Gulir ke kiri"
            className={`${buttonBase} ${isDark ? darkBtn : lightBtn}`}
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={!edges.right}
            aria-label="Gulir ke kanan"
            className={`${buttonBase} ${isDark ? darkBtn : lightBtn}`}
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
        className={`no-scrollbar mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 ${trackClassName}`}
      >
        {children}
      </div>
    </div>
  )
}

export default HorizontalRail
