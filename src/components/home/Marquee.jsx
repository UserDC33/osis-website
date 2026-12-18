import React from 'react'
import { Sparkle } from 'lucide-react'

const WORDS = ['CREATE', 'INSPIRE', 'COLLABORATE', 'LEAD', 'MAKE AN IMPACT']

function Row() {
  return (
    <>
      {WORDS.map((word) => (
        <span key={word} className="flex items-center gap-5 px-5 sm:gap-8 sm:px-8">
          <span className="whitespace-nowrap font-display text-2xl tracking-tight text-cream sm:text-4xl">
            {word}
          </span>
          <Sparkle className="h-4 w-4 shrink-0 fill-osis text-osis sm:h-5 sm:w-5" aria-hidden="true" />
        </span>
      ))}
    </>
  )
}

function Marquee() {
  return (
    <div className="surface-ink overflow-hidden border-y-2 border-ink py-4 sm:py-5" aria-hidden="true">
      <div className="marquee-mask">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          <div className="flex items-center">
            <Row />
          </div>
          <div className="flex items-center">
            <Row />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Marquee
