import React from 'react'

/**
 * Thin marching line — an editorial accent, not a carnival.
 * One ink band, cream words, slash separators.
 */
function Marquee() {
  const words = [
    'CREATE',
    'INSPIRE',
    'COLLABORATE',
    'LEAD',
    'MAKE AN IMPACT',
  ]
  const track = words.map((w, i) => (
    <span key={i} className="mx-5 font-display text-[11px] font-bold uppercase tracking-[0.24em] text-cream">
      {w}
    </span>
  ))

  return (
    <div className="surface-ink overflow-hidden" aria-hidden="true">
      <div className="animate-marquee flex whitespace-nowrap">
        {track}
        {track}
      </div>
    </div>
  )
}

export default Marquee
