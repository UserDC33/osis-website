import React, { useEffect } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import MediaFrame from './MediaFrame'

function Lightbox({ items, index, onClose, onPrev, onNext }) {
  const open = index !== null && Boolean(items[index])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose, onPrev, onNext])

  if (!open) return null
  const item = items[index]

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Foto: ${item.title}`}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border-2 border-cream bg-cream text-ink transition hover:bg-osis"
        aria-label="Tutup galeri"
      >
        <X className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onPrev()
        }}
        className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border-2 border-cream bg-cream text-ink transition hover:bg-osis sm:left-6"
        aria-label="Foto sebelumnya"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onNext()
        }}
        className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border-2 border-cream bg-cream text-ink transition hover:bg-osis sm:right-6"
        aria-label="Foto berikutnya"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div
        className="w-full max-w-4xl animate-page-in"
        onClick={(e) => e.stopPropagation()}
      >
        <MediaFrame
          src={item.image || item.thumbnail}
          alt={item.title}
          label={item.title}
          tone={index}
          eager
          className="aspect-[4/3] w-full rounded-3xl border-2 border-cream"
        />
        <div className="mt-4 text-center text-cream">
          <h3 className="font-display text-xl">{item.title}</h3>
          {item.description ? (
            <p className="mt-1 font-sans text-sm text-cream/80">{item.description}</p>
          ) : null}
          <p className="mt-2 font-grotesk text-[10px] uppercase tracking-[0.24em] text-cream/60">
            {item.category} · {index + 1}/{items.length}
          </p>
        </div>
      </div>
    </div>
  )
}

export default Lightbox
