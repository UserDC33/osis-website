import React from 'react'

/**
 * Marquee — continuous horizontal ticker.
 * Charcoal bg, cream text, sparkle icons between items.
 * Pauses on hover, respects prefers-reduced-motion.
 */

// Marquee items — repeat to fill viewport
const items = [
  'CREATE',
  'INSPIRE',
  'COLLABORATE',
  'LEAD',
  'MAKE AN IMPACT',
]
// Repeat items enough times so each group is wider than the viewport.
const repeatedItems = [...items, ...items, ...items]

function Marquee() {
  return (
    <section className="surface-charcoal overflow-hidden" aria-label="Marquee informasi OSIS">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((group) => (
          <div
            key={group}
            className="flex shrink-0"
            aria-hidden={group === 1 ? 'true' : undefined}
          >
            {repeatedItems.map((item, i) => (
              <React.Fragment key={`${group}-${i}`}>
                <span className="px-6 font-grotesk text-lg font-medium uppercase tracking-[0.12em] text-cream">
                  {item}
                </span>
                <span className="flex items-center justify-center px-4 text-osis">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93l-14.14 14.14" />
                  </svg>
                </span>
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Marquee
