import React, { useState } from 'react'
import { Sparkles } from 'lucide-react'

const TONES = ['bg-blush', 'bg-butter', 'bg-aqua', 'bg-osis', 'bg-cream']

/**
 * Image frame with an automatic graphic fallback.
 * Any missing/broken photo renders a pastel typographic placeholder instead
 * of a broken image or an invented stock photo.
 */
function MediaFrame({
  src,
  alt = '',
  label,
  tone,
  className = '',
  imgClassName = '',
  eager = false,
}) {
  const [broken, setBroken] = useState(false)
  const toneClass = TONES[(tone ?? 0) % TONES.length]
  const words = (label || alt || 'OSIS').trim()
  const initials = words
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

  const showImage = Boolean(src) && !broken

  return (
    <figure className={`relative overflow-hidden bg-cream ${className}`}>
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center gap-1.5 ${toneClass} paper-dots`}
        aria-hidden="true"
      >
        <Sparkles className="h-5 w-5 text-ink/50" />
        <span className="font-display text-4xl leading-none text-ink/70 sm:text-5xl">{initials}</span>
        <span className="font-grotesk text-[9px] font-bold uppercase tracking-[0.24em] text-ink/50">
          Dokumentasi menyusul
        </span>
      </div>

      {showImage ? (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          onError={() => setBroken(true)}
          className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        />
      ) : null}
    </figure>
  )
}

export default MediaFrame
