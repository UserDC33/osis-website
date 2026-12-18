import React, { useState } from 'react'

/**
 * Editorial media frame.
 *
 * When a photo exists it is cropped to fill the frame. When it is missing, the
 * frame shows a printed-plate placeholder: hairline inner rule, diagonal hatch,
 * a small registration mark and an optional caption. No icons, no pastel fill,
 * so a page full of "photo pending" still reads as a designed layout.
 *
 * props:
 *  - src, alt            image source / description
 *  - caption             small caption printed at the bottom of the placeholder
 *  - plate               short label printed top-left (e.g. "01 / KEGIATAN")
 *  - ratio               tailwind aspect class, e.g. "aspect-[4/5]"
 *  - eager               load immediately
 *  - className, imgClassName
 */
function MediaFrame({
  src,
  alt = '',
  caption,
  plate,
  className = '',
  imgClassName = '',
  eager = false,
}) {
  const [broken, setBroken] = useState(false)
  const showImage = Boolean(src) && !broken

  return (
    <figure className={`relative overflow-hidden bg-cream ${className}`}>
      {!showImage ? (
        <div className="absolute inset-0" aria-hidden="true">
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(135deg, #1F1E1B 0 1px, transparent 1px 11px)',
            }}
          />
          <div className="absolute inset-[10px] border border-ink/15" />
          <svg
            viewBox="0 0 48 48"
            className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 text-ink/25"
            fill="none"
          >
            <rect x="0.5" y="0.5" width="47" height="47" stroke="currentColor" />
            <path d="M0 48L48 0" stroke="currentColor" strokeWidth="0.6" />
          </svg>

          {plate ? (
            <span className="absolute left-[18px] top-[16px] font-sans text-[9px] font-medium uppercase tracking-[0.2em] text-ink/45">
              {plate}
            </span>
          ) : null}

          {(caption || alt) && (
            <figcaption className="absolute inset-x-[18px] bottom-[16px] font-sans text-[9px] font-medium uppercase leading-snug tracking-[0.18em] text-ink/45">
              {caption || alt}
            </figcaption>
          )}
        </div>
      ) : null}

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
