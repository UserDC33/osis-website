import React, { useState } from 'react'

/**
 * Playful Editorial media frame.
 * When a photo exists it fills the frame. When missing, shows a designed
 * placeholder: hatch pattern, inner rule, registration mark, plate + caption.
 * Colours come from theme tokens so both light and dark stay legible.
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
    <figure className={`frame relative overflow-hidden ${className}`}>
      {!showImage ? (
        <div className="absolute inset-0" aria-hidden="true">
          <div
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(135deg, rgba(var(--hair-rgb),0.12) 0 1px, transparent 1px 11px)',
            }}
          />
          <div className="absolute inset-0 border-2 border-[var(--hair-strong)]" />
          <svg
            viewBox="0 0 48 48"
            className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 text-[rgba(var(--hair-rgb),0.2)]"
            fill="none"
          >
            <rect x="0.5" y="0.5" width="47" height="47" stroke="currentColor" />
            <path d="M0 48L48 0" stroke="currentColor" strokeWidth="0.6" />
          </svg>
          {plate ? (
            <span className="absolute left-[18px] top-[16px] plate">
              {plate}
            </span>
          ) : null}
          {(caption || alt) && (
            <figcaption className="absolute inset-x-[18px] bottom-[16px] font-grotesk text-micro font-medium uppercase leading-snug text-[rgba(var(--hair-rgb),0.4)]">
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
